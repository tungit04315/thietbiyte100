/** Hiệu ứng nút hotline, dùng chung cho website và phần xem thử trong quản trị (an toàn cho client). */
export const HOTLINE_FX = [
  ["none", "Tắt"], ["pulse", "Sóng lan"], ["shake", "Rung chuông"], ["bounce", "Nhún nhảy"],
  ["glow", "Phát sáng"], ["shine", "Vệt sáng lướt"], ["ring", "Rung chuông + Sóng lan"], ["roll", "Rung chuông + Sóng lan + Cuộn ra vào"],
] as const;
export type HotlineFx = (typeof HOTLINE_FX)[number][0];
export const isHotlineFx = (v: unknown): v is HotlineFx => HOTLINE_FX.some(([k]) => k === v);

// .hl-btn là cả nút, .hl-ico là vòng tròn biểu tượng. --hl là màu nút.
export const HOTLINE_FX_CSS = `
.hl-btn,.hl-ico{position:relative}
.hl-num{display:block;overflow:hidden;white-space:nowrap;max-width:240px;padding:0 12px 0 20px}
@media (prefers-reduced-motion:no-preference){
.fx-pulse .hl-ico::after,.fx-ring .hl-ico::after,.fx-roll .hl-ico::after{content:"";position:absolute;inset:0;border-radius:99px;border:3px solid var(--hl);animation:hl-pulse 1.8s ease-out infinite;pointer-events:none}
.fx-shake .hl-ico>*,.fx-ring .hl-ico>*,.fx-roll .hl-ico>*{animation:hl-shake 2.8s ease-in-out infinite}
.fx-roll .hl-num{animation:hl-roll 7s ease-in-out infinite}
.fx-bounce .hl-btn{animation:hl-bounce 1.8s ease-in-out infinite}
.fx-glow .hl-btn{animation:hl-glow 2s ease-in-out infinite}
.fx-shine .hl-btn{overflow:hidden}
.fx-shine .hl-btn::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgb(255 255 255/.6) 50%,transparent 65%);animation:hl-shine 2.6s linear infinite;pointer-events:none}
}
@keyframes hl-roll{0%,12%,88%,100%{max-width:0;padding-left:0;padding-right:0;opacity:0}28%,72%{max-width:240px;padding-left:20px;padding-right:12px;opacity:1}}
@keyframes hl-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.8);opacity:0}}
@keyframes hl-shake{0%,40%,100%{transform:rotate(0)}5%,15%,25%{transform:rotate(-20deg)}10%,20%,30%{transform:rotate(20deg)}}
@keyframes hl-bounce{0%,100%{translate:0 0}50%{translate:0 -8px}}
@keyframes hl-glow{0%,100%{box-shadow:0 0 4px var(--hl)}50%{box-shadow:0 0 22px 5px var(--hl)}}
@keyframes hl-shine{0%{transform:translateX(-100%)}55%,100%{transform:translateX(100%)}}
`;
