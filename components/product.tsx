"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { useShop } from "./shop-data";
import { tel, vnd } from "@/lib/format";
import { useStore } from "./store";
import { Zalo } from "./zalo";

export function ProductCard({ p, h = "h3" }: { p: Product; h?: "h2" | "h3" }) {
  const { add } = useStore();
  const H = h;
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link href={`/san-pham/${p.slug}/`} className="relative block overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
        <img src={p.images[0]} alt={`${p.name} (ảnh minh họa)`} width={600} height={600} loading="lazy" className="aspect-square w-full transition-transform duration-300 group-hover:scale-105" />
        {p.demo && <span className="absolute top-2 left-2 rounded-md bg-white/90 px-2 py-0.5 text-xs font-bold text-navy">DEMO</span>}
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <H className="text-sm font-bold text-navy sm:text-base"><Link href={`/san-pham/${p.slug}/`} className="hover:text-blue">{p.name}</Link></H>
        <p className="mt-1 text-xs text-ink/70">{p.brand}<br />Mã: {p.code}</p>
        <p className="mt-2 text-lg font-extrabold text-blue">{vnd(p.price)}{p.demo && <span className="ml-1 text-xs font-semibold text-ink/60">giá DEMO</span>}</p>
        {p.inStock !== null && <p className="text-xs">{p.inStock ? "Còn hàng" : "Tạm hết hàng"}</p>}
        <div className="mt-auto grid gap-2 pt-3">
          <button type="button" onClick={() => add(p.slug)} className="btn btn-primary btn-cart btn-sm">Thêm vào giỏ</button>
          <div className="grid grid-cols-2 gap-2">
            <Link href={`/san-pham/${p.slug}/`} className="btn btn-ghost btn-sm">Chi tiết</Link>
            <Link href={`/khach-mua-si/?sp=${p.slug}#bao-gia`} className="btn btn-ghost btn-sm">Giá sỉ</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

const tabs = [["noibat", "Nổi bật"], ["banchay", "Bán chạy"], ["moi", "Mới"], ["khuyenmai", "Khuyến mãi"]];
export function ProductTabs() {
  const { products } = useShop();
  const [tab, setTab] = useState("noibat");
  const list = products.filter((p) => p.flags.includes(tab)).slice(0, 8);
  return (
    <>
      <div role="group" aria-label="Nhóm sản phẩm" className="rail mb-6 gap-2">
        {tabs.map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`btn btn-sm shrink-0 ${tab === k ? "btn-primary" : "btn-ghost"}`}>Sản phẩm {l.toLowerCase()}</button>)}
      </div>
      <div className="rail snap-x gap-3 pb-3 md:grid md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {list.map((p) => <div key={p.slug} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-auto"><ProductCard p={p} /></div>)}
      </div>
    </>
  );
}

export function BuyBox({ p }: { p: Product }) {
  const { site } = useShop();
  const { add } = useStore();
  const [qty, setQty] = useState(1);
  const router = useRouter();
  const buy = () => { add(p.slug, qty, true); router.push("/gio-hang/"); };
  return (
    <>
      <p className="mt-4 text-3xl font-extrabold text-blue">{vnd(p.price)}{p.demo && <span className="ml-2 text-sm font-semibold text-ink/60">giá DEMO, không phải giá bán</span>}</p>
      <div className="mt-5 flex items-center gap-3">
        <label htmlFor="qty" className="font-semibold">Số lượng</label>
        <div className="flex items-center rounded-full border border-line">
          <button type="button" className="iconbtn" aria-label="Giảm" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <input id="qty" inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(9999, Number(e.target.value.replace(/\D/g, "")) || 1)))} className="w-14 text-center" />
          <button type="button" className="iconbtn" aria-label="Tăng" onClick={() => setQty(qty + 1)}>+</button>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button type="button" className="btn btn-ghost btn-cart" onClick={() => add(p.slug, qty)}>Thêm vào giỏ hàng</button>
        <button type="button" className="btn btn-accent" onClick={buy}>Mua ngay</button>
        <Zalo className="btn btn-ghost">Zalo tư vấn</Zalo>
        <Link className="btn btn-ghost" href={`/khach-mua-si/?sp=${p.slug}#bao-gia`}>Liên hệ báo giá sỉ</Link>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-white p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <a href={tel(site.hotline)} className="btn btn-ghost btn-sm shrink-0">Gọi</a>
        <button type="button" className="btn btn-ghost btn-sm flex-1" onClick={() => add(p.slug, qty)}>Thêm giỏ</button>
        <button type="button" className="btn btn-accent btn-sm flex-1" onClick={buy}>Mua ngay</button>
      </div>
    </>
  );
}
