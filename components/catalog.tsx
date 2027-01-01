"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./shop-data";
import { fold } from "@/lib/format";
import { ProductCard } from "./product";

const prices: [string, string, number, number][] = [["", "Tất cả mức giá", 0, Infinity], ["a", "Dưới 200.000₫", 0, 199999], ["b", "200.000₫ – 500.000₫", 200000, 500000], ["c", "Trên 500.000₫", 500001, Infinity]];
const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y, "vi"));

export function Catalog({ category }: { category?: string }) {
  const { categories, products } = useShop();
  const base = category ? products.filter((p) => p.category === category) : products;
  const sp = useSearchParams();
  const [q, setQ] = useState("");
  const [price, setPrice] = useState("");
  const [brand, setBrand] = useState<string[]>([]);
  const [type, setType] = useState<string[]>([]);
  const [need, setNeed] = useState<string[]>([]);
  const [sort, setSort] = useState("new");
  const [open, setOpen] = useState(false);
  const tab = sp.get("tab");
  useEffect(() => setQ(sp.get("q") || ""), [sp]);

  const [, , lo, hi] = prices.find((x) => x[0] === price)!;
  const words = fold(q).split(/\s+/).filter(Boolean);
  const list = base
    .filter((p) => (!tab || p.flags.includes(tab)) && p.price >= lo && p.price <= hi && (!brand.length || brand.includes(p.brand)) && (!type.length || type.includes(p.type)) && (!need.length || p.needs.some((n) => need.includes(n))))
    .filter((p) => { const s = fold(`${p.name} ${p.code} ${p.brand} ${p.type}`); return words.every((w) => s.includes(w)); })
    .sort((a, b) => sort === "asc" ? a.price - b.price : sort === "desc" ? b.price - a.price : b.addedAt.localeCompare(a.addedAt));
  const reset = () => { setQ(""); setPrice(""); setBrand([]); setType([]); setNeed([]); };

  const checks = (legend: string, items: string[], val: string[], set: (v: string[]) => void) => (
    <fieldset className="mt-5"><legend className="mb-1 font-bold text-navy">{legend}</legend>
      {items.map((i) => <label key={i} className="flex min-h-9 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-blue" checked={val.includes(i)} onChange={() => set(val.includes(i) ? val.filter((x) => x !== i) : [...val, i])} />{i}</label>)}
    </fieldset>
  );

  return (
    <div className="wrap grid gap-6 pb-16 lg:grid-cols-[260px_1fr]">
      <aside>
        <button type="button" className="btn btn-ghost w-full lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Ẩn bộ lọc" : "Danh mục và bộ lọc"}</button>
        <div className={`${open ? "block" : "hidden"} card mt-3 p-4 lg:mt-0 lg:block`}>
          <p className="mb-1 font-bold text-navy">Danh mục</p>
          <Link href="/san-pham/" className={`block py-1.5 text-sm ${!category ? "font-bold text-blue" : "hover:text-blue"}`}>Tất cả sản phẩm</Link>
          {categories.map((c) => <Link key={c.slug} href={`/danh-muc/${c.slug}/`} className={`block py-1.5 text-sm ${category === c.slug ? "font-bold text-blue" : "hover:text-blue"}`}>{c.name}</Link>)}
          <fieldset className="mt-5"><legend className="mb-1 font-bold text-navy">Giá bán</legend>
            {prices.map(([k, l]) => <label key={k} className="flex min-h-9 items-center gap-2 text-sm"><input type="radio" name="price" className="size-4 accent-blue" checked={price === k} onChange={() => setPrice(k)} />{l}</label>)}
          </fieldset>
          {checks("Thương hiệu", uniq(base.map((p) => p.brand)), brand, setBrand)}
          {checks("Loại sản phẩm", uniq(base.map((p) => p.type)), type, setType)}
          {checks("Nhu cầu", uniq(base.flatMap((p) => p.needs)), need, setNeed)}
          <button type="button" className="btn btn-ghost btn-sm mt-5 w-full" onClick={reset}>Xóa bộ lọc</button>
        </div>
      </aside>
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <label className="min-w-48 flex-1"><span className="sr-only">Tìm trong danh sách</span><input className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm trong danh sách" /></label>
          <label className="flex items-center gap-2 text-sm">Sắp xếp<select className="field !w-auto" value={sort} onChange={(e) => setSort(e.target.value)}><option value="new">Mới nhất</option><option value="asc">Giá thấp đến cao</option><option value="desc">Giá cao đến thấp</option></select></label>
        </div>
        <p className="mb-3 text-sm" role="status">{list.length} sản phẩm</p>
        {list.length ? (
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 md:gap-5">{list.map((p) => <ProductCard key={p.slug} p={p} h="h2" />)}</div>
        ) : (
          <div className="card p-8 text-center"><p>Không có sản phẩm khớp bộ lọc.</p><button type="button" className="btn btn-primary mt-4" onClick={reset}>Xóa bộ lọc</button></div>
        )}
      </div>
    </div>
  );
}
