"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./shop-data";
import { tel } from "@/lib/format";
import { Icon } from "./ui";
import { Zalo } from "./zalo";
import { useStore } from "./store";

export function Floating() {
  const { site, social, hotline } = useShop();
  const phone = hotline?.phones[0]?.display || site.hotline;
  // Có nút mạng xã hội từ CMS: bỏ nút Liên hệ, Zalo có sẵn và đưa các nút còn lại để không đè lên nhau.
  const socialRight = (!!social && social.desktop.left === 0) || (!!hotline?.enabled && hotline.desktop.on && hotline.desktop.left === 0);
  const [top, setTop] = useState(false);
  const { count } = useStore();
  const path = usePathname();
  const isProduct = /^\/san-pham\/[^/]+/.test(path); // trang sản phẩm có thanh mua riêng
  useEffect(() => { const f = () => setTop(window.scrollY > 600); window.addEventListener("scroll", f, { passive: true }); f(); return () => window.removeEventListener("scroll", f); }, []);
  const round = "grid size-12 place-items-center rounded-full shadow-lg";
  // Cùng góc với nút hotline hoặc nút chat thì nằm phía trên, không để bị che.
  const lift = (d: "desktop" | "mobile", base: number) => {
    const onLeft = socialRight;
    const same = (w: { left: number; on: boolean }) => w.on && (w.left > 0) === onLeft;
    const chat = social && same(social[d]) ? social[d].bottom + 72 : 0;
    const calls = hotline?.enabled && same(hotline[d]) ? Math.max(hotline[d].bottom, chat && chat + 8) + (hotline.template === 3 ? hotline.phones.length : 1) * 56 + 8 : 0;
    // Trên điện thoại còn thanh menu dưới đáy cao khoảng 64px.
    const top = Math.max(chat, calls);
    return Math.max(base, top && top + (d === "mobile" ? 64 : 0));
  };
  return (
    <>
      <div style={{ "--m": `${lift("mobile", 96)}px`, "--d": `${lift("desktop", 24)}px` } as React.CSSProperties} className={`fixed bottom-(--m) z-40 flex flex-col gap-3 lg:bottom-(--d) ${socialRight ? "left-3 lg:left-5" : "right-3 lg:right-5"}`}>
        {top && <button type="button" className={`${round} border border-line bg-white text-navy`} aria-label="Về đầu trang" onClick={() => window.scrollTo({ top: 0 })}><Icon n="up" /></button>}
        {!social && (
          <>
            <Link href="/lien-he/" className={`${round} hidden bg-navy text-white lg:grid`} aria-label="Liên hệ nhanh" title="Liên hệ nhanh"><Icon n="mail" /></Link>
            <Zalo className={`${round} hidden bg-cyan font-bold text-navy lg:grid`} label="Nhắn Zalo">Zalo</Zalo>
          </>
        )}
        {!hotline && <a href={tel(site.hotline)} className={`${round} hidden bg-blue text-white lg:grid`} aria-label={`Gọi ${site.hotline}`}><Icon n="phone" /></a>}
      </div>
      {!isProduct && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] text-xs font-semibold lg:hidden">
          <a href={tel(phone)} className="tab text-blue"><Icon n="phone" />Gọi ngay</a>
          <Zalo className="tab"><Icon n="chat" />Zalo</Zalo>
          <Link href="/khach-mua-si/#bao-gia" className="tab"><Icon n="people" />Báo giá sỉ</Link>
          <Link href="/gio-hang/" className="tab"><Icon n="cart" />Giỏ hàng{count > 0 && ` (${count})`}</Link>
        </div>
      )}
    </>
  );
}
