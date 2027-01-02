// Nút gọi nổi theo cấu hình "Nút hotline" trong trang quản trị.
import type { Hotline, Social } from "@/lib/data";
import { Icon } from "./ui";
import { HOTLINE_FX_CSS } from "@cms/lib/hotline-fx";

export function HotlineWidget({ h, social }: { h: Hotline; social: Social | null }) {
  // Cùng góc với nút mạng xã hội và sát nhau thì đẩy nút gọi lên trên để không đè.
  const clear = (d: "desktop" | "mobile") =>
    social && (social[d].left > 0) === (h[d].left > 0) && Math.abs(social[d].bottom - h[d].bottom) < 80 ? social[d].bottom + 80 : 0;
  const at = (p: Hotline["desktop"], min: number) =>
    `display:${p.on ? "flex" : "none"};bottom:${Math.max(p.bottom, min)}px;${p.left > 0 ? `left:${p.left}px;right:auto;align-items:flex-start` : `right:${p.right}px;left:auto;align-items:flex-end`}`;
  // Dưới 1024px có thanh menu dưới đáy nên nút phải nằm cao hơn thanh đó.
  const css = `.hl{position:fixed;z-index:35;flex-direction:column;gap:8px}@media (min-width:768px){.hl{${at(h.desktop, clear("desktop"))}}}@media (max-width:767px){.hl{${at(h.mobile, clear("mobile"))}}}@media (max-width:1023px){.hl{margin-bottom:64px}}`;
  const icon = (
    <span className="hl-ico grid size-12 shrink-0 place-items-center rounded-full" style={{ background: h.bgIcon, color: h.textColor }}>
      {h.image ? <img src={h.image} alt="" className="size-[35px] object-contain" /> : <Icon n="phone" />}
    </span>
  );
  const list = h.template === 3 ? h.phones : h.phones.slice(0, 1);
  return (
    <div className={`hl fx-${h.effect}`}>
      <style>{css + HOTLINE_FX_CSS}</style>
      {list.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`} aria-label={`${h.title || "Gọi"} ${p.display}`} title={h.title || undefined}
          className={`hl-btn flex items-center rounded-full shadow-lg ${h.template === 1 ? "" : "gap-3 pl-5 font-bold"}`}
          style={{ "--hl": h.template === 1 ? h.bgIcon : h.bgHotline, ...(h.template === 1 ? {} : { background: h.bgHotline, color: h.textColor }) } as React.CSSProperties}>
          {h.template !== 1 && <span>{p.display}</span>}
          {icon}
        </a>
      ))}
    </div>
  );
}
