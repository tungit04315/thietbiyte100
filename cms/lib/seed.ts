import categoriesJson from "../../content/categories.json";
import productsJson from "../../content/products.json";
import policiesJson from "../../content/policies.json";
import type Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

/**
 * DỮ LIỆU MẪU: danh mục, sản phẩm và giá dưới đây chỉ để cửa hàng chạy được ngay.
 * Chủ cửa hàng cần cập nhật giá, tồn kho, ảnh thật trong trang quản trị (/admin) trước khi bán thật.
 */

type Spec = [string, string];
interface SeedVariant { storage?: string; color?: string; price: number; sale?: number; stock: number }
interface SeedProduct {
  name: string; cat: string; brand: string; short: string; desc: string; specs: Spec[];
  warranty?: string; condition?: "new" | "used";
  featured?: boolean; isNew?: boolean; best?: boolean; saleDays?: number;
  variants: SeedVariant[];
}

export function slugify(input: string): string {
  return input
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}


// Dữ liệu mẫu lấy từ nội dung website thiết bị y tế.
const CATEGORIES = categoriesJson.map((c) => ({ slug: c.slug, name: c.name, kind: "accessory", description: c.short }));
const BRANDS = [...new Set(productsJson.map((p) => p.brand))];
const PRODUCTS = productsJson.map((p) => ({
  name: p.name, cat: p.category, brand: p.brand, short: p.type, desc: p.description, specs: [] as string[][],
  condition: "new", warranty: "Theo nhà sản xuất", featured: p.flags.includes("noibat"), isNew: false, best: p.flags.includes("banchay"), saleDays: 0,
  variants: [{ storage: "", color: "", price: p.price ?? 0, sale: null as number | null, stock: 0, sku: p.code }],
}));
const PAGES = Object.fromEntries(Object.entries(policiesJson).map(([slug, p]) => [slug, { title: p.title, content: p.body.map((t: string) => `<p>${t}</p>`).join("") }]));

export function seedIfEmpty(db: Database.Database): void {
  const hasCategories = db.prepare("SELECT COUNT(*) AS n FROM categories").get() as { n: number };
  if (hasCategories.n === 0) seedCatalog(db);
  seedAdmin(db);
}

function seedCatalog(db: Database.Database): void {
  const insertCategory = db.prepare("INSERT INTO categories (slug, name, kind, description, sort) VALUES (?, ?, ?, ?, ?)");
  const insertBrand = db.prepare("INSERT INTO brands (slug, name) VALUES (?, ?)");
  const insertProduct = db.prepare(
    `INSERT INTO products (slug, name, category_id, brand_id, short_desc, description, specs, images, condition, warranty, featured, is_new, bestseller, sale_ends_at)
     VALUES (@slug, @name, @category_id, @brand_id, @short_desc, @description, @specs, '[]', @condition, @warranty, @featured, @is_new, @bestseller, @sale_ends_at)`,
  );
  const insertVariant = db.prepare(
    "INSERT INTO variants (product_id, storage, color, price, sale_price, stock, sku) VALUES (?, ?, ?, ?, ?, ?, ?)",
  );
  const insertPage = db.prepare("INSERT OR IGNORE INTO pages (slug, title, content) VALUES (?, ?, ?)");
  const insertBanner = db.prepare("INSERT INTO banners (title, subtitle, cta_label, link, theme, sort) VALUES (?, ?, ?, ?, ?, ?)");
  const insertCoupon = db.prepare("INSERT INTO coupons (code, type, value, min_order, max_discount, max_uses) VALUES (?, ?, ?, ?, ?, ?)");

  const tx = db.transaction(() => {
    insertBanner.run("Thiết bị y tế & chăm sóc sức khỏe", "Cung ứng cho gia đình, phòng khám và đối tác", "Xem sản phẩm", "/san-pham", "navy", 0);
    const catId = new Map<string, number>();
    CATEGORIES.forEach((c, i) => {
      const r = insertCategory.run(c.slug, c.name, c.kind, c.description, i);
      catId.set(c.slug, Number(r.lastInsertRowid));
    });
    const brandId = new Map<string, number>();
    BRANDS.forEach((b) => {
      const r = insertBrand.run(slugify(b), b);
      brandId.set(b, Number(r.lastInsertRowid));
    });

    for (const p of PRODUCTS) {
      const ends = p.saleDays ? new Date(Date.now() + p.saleDays * 86400_000).toISOString() : null;
      const r = insertProduct.run({
        slug: slugify(p.name),
        name: p.name,
        category_id: catId.get(p.cat)!,
        brand_id: brandId.get(p.brand)!,
        short_desc: p.short,
        description: p.desc,
        specs: JSON.stringify(p.specs),
        condition: p.condition ?? "new",
        warranty: p.warranty ?? "12 tháng",
        featured: p.featured ? 1 : 0,
        is_new: p.isNew ? 1 : 0,
        bestseller: p.best ? 1 : 0,
        sale_ends_at: ends,
      });
      const pid = Number(r.lastInsertRowid);
      p.variants.forEach((v, i) => {
        insertVariant.run(pid, v.storage ?? "", v.color ?? "", v.price, v.sale ?? null, v.stock, `${slugify(p.name).toUpperCase().slice(0, 12)}-${i + 1}`);
      });
    }

    for (const [slug, page] of Object.entries(PAGES)) insertPage.run(slug, page.title, page.content);
  });
  tx();
}

function seedAdmin(db: Database.Database): void {
  const admin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
  if (admin) return;
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  let password = process.env.ADMIN_PASSWORD || "";
  const generated = !password;
  if (generated) password = crypto.randomBytes(9).toString("base64url");
  db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')").run(
    "Quản trị viên",
    email,
    bcrypt.hashSync(password, 12),
  );
  if (generated) {
    console.log("\n[Thiết Bị Y Tế] Đã tạo tài khoản quản trị. Hãy lưu lại, mật khẩu chỉ hiển thị MỘT LẦN:");
    console.log(`  Email: ${email}\n  Mật khẩu: ${password}\n`);
  }
}
