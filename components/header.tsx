"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./shop-data";
import { fold, tel, vnd } from "@/lib/format";
import { Icon, Logo } from "./ui";
import { Zalo } from "./zalo";
import { useStore } from "./store";

function Search({ id }: { id: string }) {
  const { products } = useShop();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hits = words.length ? products.filter((p) => { const s = fold(`${p.name} ${p.code} ${p.brand} ${p.type}`); return words.every((w) => s.includes(w)); }).slice(0, 5) : [];
  return (
    <form role="search" className="relative w-full" onSubmit={(e) => { e.preventDefault(); setOpen(false); router.push(`/san-pham/?q=${encodeURIComponent(q.trim())}`); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <label htmlFor={id} className="sr-only">Tìm sản phẩm</label>
      <input id={id} value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="Tìm máy đo huyết áp, găng tay…" autoComplete="off" className="h-12 w-full rounded-full border border-line bg-mist pr-14 pl-5 outline-none focus:border-blue focus:bg-white" />
      <button className="absolute top-1 right-1 grid size-10 place-items-center rounded-full bg-blue text-white" aria-label="Tìm kiếm"><Icon n="search" /></button>
      {open && words.length > 0 && (
        <div className="absolute inset-x-0 top-14 z-50 rounded-2xl border border-line bg-white p-2 shadow-xl">
          {hits.length === 0 && <p className="p-3 text-sm">Chưa thấy sản phẩm phù hợp. Thử từ khóa ngắn hơn.</p>}
          {hits.map((p) => (
            <Link key={p.slug} href={`/san-pham/${p.slug}/`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-pale">
              <img src={p.images[0]} alt="" width={48} height={48} className="size-12 rounded-lg" />
              <span className="min-w-0 flex-1 text-sm"><span className="block truncate font-semibold text-navy">{p.name}</span>{vnd(p.price)}{p.demo && " (giá DEMO)"}</span>
            </Link>
          ))}
        </div>
      )}
    </form>
  );
}

export function Header() {
  const { site, categories, brand } = useShop();
  const groups = [...new Set(categories.map((c) => c.group))];
  const { count } = useStore();
  const path = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState("");
  useEffect(() => { setDrawer(false); setMenu(""); }, [path]);
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; }, [drawer]);

  const link = (href: string, label: string) => (
    <Link href={href} aria-current={path === href ? "page" : undefined} className="navlink">{label}</Link>
  );
  const drop = (key: string, label: string, panel: React.ReactNode, wide = false) => (
    <div className={wide ? "" : "relative"} onMouseEnter={() => setMenu(key)} onMouseLeave={() => setMenu("")} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(""); }}>
      <button type="button" className="navlink flex items-center gap-1" aria-expanded={menu === key} onClick={() => setMenu(menu === key ? "" : key)}>{label}<Icon n="down" className="size-4" /></button>
      {menu === key && <div className={`drop-in absolute top-full z-50 rounded-b-2xl border border-line bg-white shadow-xl ${wide ? "inset-x-0 mx-auto max-w-[1180px] p-5" : "left-0 w-72 p-2"}`}>{panel}</div>}
    </div>
  );

  return (
    <>
      <div className="bg-navy text-sm text-white">
        <div className="wrap flex h-9 items-center justify-between gap-4">
          <p className="truncate">{site.topMessage}</p>
          <div className="hidden shrink-0 gap-5 md:flex">
            <a href={tel(site.hotline)} className="hover:text-sky">Hotline: {site.hotline}</a>
            <Zalo className="hover:text-sky">Zalo: {site.zalo}</Zalo>
            <a href={`mailto:${site.email}`} className="hidden hover:text-sky xl:block">{site.email}</a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div aria-hidden="true" className="runbar h-1" />
        <div className="wrap flex h-16 items-center gap-3 lg:h-20 lg:gap-8">
          <button type="button" className="iconbtn lg:hidden" onClick={() => setDrawer(true)} aria-label="Mở menu"><Icon n="menu" className="size-6" /></button>
          <div className="min-w-0 flex-1 lg:w-72 lg:flex-none"><Logo name={site.displayName} tagline={site.tagline} image={brand.logo} /></div>
          <div className="hidden flex-1 lg:block"><Search id="q-desk" /></div>
          <a href={tel(site.hotline)} className="hidden shrink-0 text-sm leading-tight xl:block">Tư vấn<span className="block text-lg font-bold text-blue">{site.hotline}</span></a>
          <Link href="/lien-he/" className="btn btn-accent hidden !min-h-11 shrink-0 lg:inline-flex">Nhận tư vấn</Link>
          <Link href="/tai-khoan/" className="iconbtn hidden sm:grid" aria-label="Tài khoản"><Icon n="user" className="size-6" /></Link>
          <Link href="/gio-hang/" className="iconbtn relative" aria-label={`Giỏ hàng, ${count} sản phẩm`}><Icon n="cart" className="size-6" />{count > 0 && <span key={count} className="pop absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-navy">{count}</span>}</Link>
        </div>
        <div className="wrap pb-3 lg:hidden"><Search id="q-mobile" /></div>
        <nav aria-label="Menu chính" className="relative hidden border-t border-line lg:block">
          <div className="wrap flex items-center justify-between">
            {link("/", "Trang chủ")}
            {link("/gioi-thieu/", "Giới thiệu")}
            {drop("sp", "Sản phẩm", <ul>{[["/san-pham/", "Tất cả sản phẩm"], ["/san-pham/?tab=noibat", "Sản phẩm nổi bật"], ["/san-pham/?tab=banchay", "Sản phẩm bán chạy"], ["/san-pham/?tab=moi", "Sản phẩm mới"], ["/san-pham/?tab=khuyenmai", "Sản phẩm khuyến mãi"]].map(([h, l]) => <li key={h}><a href={h} className="block rounded-lg px-3 py-2 hover:bg-pale">{l}</a></li>)}</ul>)}
            {drop("dm", "Danh mục thiết bị y tế", <div className="grid grid-cols-4 gap-6">{groups.map((g) => <div key={g}><p className="mb-2 font-bold text-navy">{g}</p>{categories.filter((c) => c.group === g).map((c) => <Link key={c.slug} href={`/danh-muc/${c.slug}/`} className="flex items-center gap-2 rounded-lg p-1.5 text-sm hover:bg-pale"><img src={c.image} alt="" width={40} height={40} loading="lazy" className="size-10 rounded-md" />{c.name}</Link>)}</div>)}</div>, true)}
            {link("/khach-mua-si/", "Khách hàng mua sỉ")}
            {link("/tin-tuc/", "Tin tức – Kiến thức y tế")}
            {link("/lien-he/", "Liên hệ")}
          </div>
        </nav>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-[60] bg-navy/50 lg:hidden" onClick={() => setDrawer(false)} onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}>
          <nav role="dialog" aria-modal="true" aria-label="Menu" className="slide-in h-full w-[86%] max-w-sm overflow-y-auto bg-white p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between"><p className="font-bold text-navy">Menu</p><button autoFocus type="button" className="iconbtn" onClick={() => setDrawer(false)} aria-label="Đóng menu"><Icon n="close" /></button></div>
            {[["/", "Trang chủ"], ["/gioi-thieu/", "Giới thiệu"], ["/san-pham/", "Sản phẩm"], ["/khach-mua-si/", "Khách hàng mua sỉ"], ["/tin-tuc/", "Tin tức – Kiến thức y tế"], ["/lien-he/", "Liên hệ"], ["/tai-khoan/", "Tài khoản"]].map(([h, l]) => <Link key={h} href={h} onClick={() => setDrawer(false)} className="block border-b border-line py-3 font-semibold">{l}</Link>)}
            <details className="py-3"><summary className="cursor-pointer font-semibold">Danh mục thiết bị y tế</summary>{categories.map((c) => <Link key={c.slug} href={`/danh-muc/${c.slug}/`} onClick={() => setDrawer(false)} className="block py-2 pl-3">{c.name}</Link>)}</details>
          </nav>
        </div>
      )}
    </>
  );
}
