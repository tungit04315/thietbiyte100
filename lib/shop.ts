// Dữ liệu trang bán hàng: đọc từ CMS (Firestore), phần CMS chưa quản lý thì lấy từ content/*.json.
import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getDb } from "@cms/lib/db";
import { pullDb } from "@cms/lib/sync";
import { siteName } from "@cms/lib/identity";
import { companyDefaults, getBranding, getCompany, getHotline, getSocial, DEFAULT_COPYRIGHT, phoneList, safeUrl } from "@cms/lib/settings";
import { SOCIAL_DESC, socialLabel, type FxItem } from "@cms/lib/social-shared";
import { getHomeBanners } from "@cms/lib/banners";
import { getCategories, listProducts } from "@cms/lib/queries";
import { listActivePages, pageBodyHtml } from "@cms/lib/pages";
import categoriesJson from "@/content/categories.json";
import productsJson from "@/content/products.json";
import { site, type Category, type Brand, type Product, type ShopData, type Slide, type Social, type Hotline } from "./data";

// Số hiển thị lấy từ chính liên kết Zalo để chữ và nơi mở ra luôn khớp nhau.
// Liên kết không chứa số điện thoại (nhóm, OA…) thì không hiện số nào.
function zaloLabel(url: string) {
  const m = /^https?:\/\/(?:www\.)?zalo\.me\/(?:0|\+?84)(\d{9})\/?(?:[?#]|$)/i.exec(url);
  return m ? `0${m[1]}`.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3") : "Nhắn tin";
}

function contact() {
  // Chỉ dùng giá trị quản trị đã lưu và khác giá trị giữ chỗ (0900.000.000, admin@example.com…).
  const saved = getCompany(), blank = companyDefaults();
  const pick = (k: "name" | "email" | "address" | "hotline" | "zalo") => (saved[k] && saved[k] !== blank[k] ? saved[k].trim() : "");
  const zalo = pick("zalo");
  const zaloUrl = /^https?:/i.test(zalo) ? safeUrl(zalo) : "";
  const branding = getBranding();
  const link = zaloUrl || site.zaloUrl;
  const name = siteName();
  return {
    ...site,
    name,
    tagline: branding.tagline || site.tagline,
    displayName: name || site.namePlaceholder,
    email: pick("email") || site.email,
    address: pick("address") || site.address,
    hotline: phoneList(pick("hotline"))[0]?.display || site.hotline,
    zalo: link ? zaloLabel(link) : zalo || site.zalo,
    zaloUrl: link,
  };
}

function brand(name: string): Brand {
  const b = getBranding();
  // Dòng bản quyền mặc định của CMS khác câu đang dùng trên website nên chỉ thay khi quản trị đã sửa.
  const custom = b.copyright && b.copyright !== DEFAULT_COPYRIGHT ? b.copyright : "© {year} {name}. Thông tin trên website chỉ để tham khảo, không thay thế tư vấn y tế.";
  const year = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  return { logo: b.logo, footerHtml: pageBodyHtml(b.footerHtml), copyright: custom.replaceAll("{year}", year).replaceAll("{name}", name) };
}

// Chỉ thay các nút có sẵn của website khi quản trị đã lưu cấu hình và đang bật hiển thị.
function social(): Social | null {
  if (!getDb().prepare("SELECT 1 FROM site_settings WHERE key = 'social'").get()) return null;
  const s = getSocial();
  const items: FxItem[] = s.items.flatMap((i) => {
    const href = i.type === "email" ? `mailto:${i.url}` : i.type === "phone" ? `tel:${i.url.replace(/[^\d+]/g, "")}` : safeUrl(i.url);
    return href ? [{ type: i.type, href, label: socialLabel(i.type, i.label), desc: SOCIAL_DESC[i.type] ?? "", external: /^https?:/i.test(href), image: i.image, fa: i.fa }] : [];
  });
  if (!s.enabled || !items.length) return null;
  const { template, bg, textColor, desktop, mobile, effect, defaultOpen, showBadge, itemMode, itemBg, itemText, title, subtitle, message, ctaLabel, avatar } = s;
  return { template, bg, textColor, desktop, mobile, effect, defaultOpen, showBadge, itemMode, itemBg, itemText, title, subtitle, message, ctaLabel, avatar, ctaHref: safeUrl(s.ctaUrl) || items[0].href, items };
}

// null = quản trị chưa lưu, website giữ nút gọi có sẵn.
function hotline(fallback: string): Hotline | null {
  if (!getDb().prepare("SELECT 1 FROM site_settings WHERE key = 'hotline'").get()) return null;
  const { enabled, effect, template, bgIcon, bgHotline, textColor, desktop, mobile, image, title, phones } = getHotline();
  return { enabled, effect, template, bgIcon, bgHotline, textColor, desktop, mobile, image, title, phones: phoneList(phones === companyDefaults().hotline ? fallback : phones) };
}

export const getShopData = cache(async (): Promise<ShopData> => {
  await connection(); // luôn đọc mới theo từng lượt truy cập, không đóng băng lúc build
  try { await pullDb(); } catch (e) { console.error("[CMS] Không tải được dữ liệu từ Firestore.", e); }

  const all = getCategories();
  const byId = new Map(all.map((c) => [c.id, c]));
  // Trang bán hàng hiển thị một cấp: danh mục con được gộp vào danh mục gốc.
  const rootOf = (id: number) => { let c = byId.get(id); for (let i = 0; c?.parent_id != null && i < 5; i++) c = byId.get(c.parent_id); return c; };
  const roots = all.filter((c) => c.parent_id == null && c.active);
  const visible = new Set(roots.map((c) => c.slug));

  const products: Product[] = listProducts({ perPage: 10000 }).items.flatMap((p) => {
    const category = rootOf(p.category_id)?.slug;
    if (!category || !visible.has(category)) return [];
    const base = productsJson.find((x) => x.slug === p.slug);
    const flags = [p.featured && "noibat", p.bestseller && "banchay", p.is_new && "moi", p.discountPercent > 0 && "khuyenmai"].filter(Boolean) as string[];
    const description = p.description || base?.description || "";
    return [{
      slug: p.slug,
      name: p.name,
      code: p.code || base?.code || p.variants[0]?.sku || "",
      brand: p.brand_name,
      category,
      type: p.short_desc || base?.type || p.category_name,
      needs: base?.needs ?? [],
      price: p.price,
      demo: !!base?.demo && base.price === p.price,
      inStock: p.inStock ? true : base ? base.inStock : null,
      flags,
      addedAt: base?.addedAt ?? p.created_at,
      images: p.images.length ? p.images : base?.images ?? ["/images/og-thiet-bi-y-te.jpg"],
      description,
      descriptionHtml: pageBodyHtml(description),
      specs: p.specs.length ? p.specs : (base?.specs as [string, string][] | undefined) ?? [],
      usage: base?.usage ?? "",
      warranty: base && p.warranty === "Theo nhà sản xuất" ? base.warranty : p.warranty,
    }];
  });

  const categories: Category[] = roots.map((c) => {
    const base = categoriesJson.find((x) => x.slug === c.slug);
    // Ưu tiên ảnh thật đã tải lên của một sản phẩm trong danh mục; chưa có thì dùng hình minh họa.
    const inCategory = products.filter((p) => p.category === c.slug);
    const uploaded = inCategory.find((p) => p.images[0].startsWith("/uploads/"))?.images[0];
    const image = uploaded ?? (base ? `/images/${base.image}-minh-hoa.webp` : inCategory[0]?.images[0] ?? "/images/og-thiet-bi-y-te.jpg");
    return { slug: c.slug, name: c.name, short: c.description, group: base?.group ?? "Sản phẩm khác", image };
  });

  const slides: Slide[] = getHomeBanners().slides.map((b) => ({ image: b.image || site.banner.image, alt: b.title, link: safeUrl(b.link) }));

  const policies = Object.fromEntries(listActivePages().map((p) => [p.slug, { title: p.title, html: pageBodyHtml(p.content) }]));

  getDb();
  const info = contact();
  return { brand: brand(info.displayName), site: info, categories, products, slides, policies, social: social(), hotline: hotline(info.hotline) };
});
