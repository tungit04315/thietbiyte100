import { SocialFloat } from "@cms/components/shop/SocialFloat";
import { SocialGlyph } from "@cms/components/shop/SocialIcons";
import { fxCss, isFxTemplate } from "@cms/lib/social-shared";
import type { Social } from "@/lib/data";

const ext = (external: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});

// Mẫu 1-2: dãy nút cố định, ẩn/hiện và khoảng cách riêng cho máy tính và điện thoại.
function plainCss({ desktop, mobile }: Social) {
  const at = (p: Social["desktop"]) => `display:${p.on ? "flex" : "none"};bottom:${p.bottom}px;${p.left > 0 ? `left:${p.left}px;right:auto;align-items:flex-start` : `right:${p.right}px;left:auto;align-items:flex-end`}`;
  return `.soc{position:fixed;z-index:30;flex-direction:column;gap:8px}@media (min-width:768px){.soc{${at(desktop)}}}@media (max-width:767px){.soc{${at(mobile)}}}`;
}

/** Nút mạng xã hội theo cấu hình "Nút mạng xã hội" trong trang quản trị. */
export function SocialWidget({ s }: { s: Social }) {
  const fontAwesome = s.items.some((i) => i.fa) && (
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
  );
  if (isFxTemplate(s.template)) {
    return (
      <>
        {fontAwesome}
        <style dangerouslySetInnerHTML={{ __html: fxCss({ d: s.desktop, m: s.mobile, accent: s.bg, text: s.textColor }) }} />
        <SocialFloat
          tpl={s.template} effect={s.effect} defaultOpen={s.defaultOpen} showBadge={s.showBadge}
          title={s.title} subtitle={s.subtitle} message={s.message} ctaLabel={s.ctaLabel} ctaHref={s.ctaHref} avatar={s.avatar} items={s.items}
          itemBg={s.itemMode === "main" ? s.bg : s.itemMode === "custom" ? s.itemBg : undefined}
          itemText={s.itemMode === "main" ? s.textColor : s.itemMode === "custom" ? s.itemText : undefined}
        />
      </>
    );
  }
  return (
    <>
      {fontAwesome}
      <style dangerouslySetInnerHTML={{ __html: plainCss(s) }} />
      <div className="soc">
        {s.items.map((i, n) => (
          <a key={n} href={i.href} {...ext(i.external)} aria-label={i.label} style={{ background: s.bg, color: s.textColor }}
            className={s.template === 1 ? "relative grid size-[46px] place-items-center rounded-full shadow-lg" : "flex h-10 min-w-[120px] items-center justify-center rounded-[10px] px-3.5 text-sm font-bold shadow-lg"}>
            {s.template === 1 ? <SocialGlyph type={i.type} image={i.image} fa={i.fa} size={20} /> : i.label}
          </a>
        ))}
      </div>
    </>
  );
}
