"use client";
import type { ReactNode } from "react";
import { useShop } from "./shop-data";
import { useStore } from "./store";

// Có zaloUrl chính thức thì mở Zalo; chưa có thì sao chép số, không tự đoán đường dẫn.
export function Zalo({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  const { site } = useShop();
  const { notify } = useStore();
  if (site.zaloUrl) return <a className={className} href={site.zaloUrl} target="_blank" rel="noopener" aria-label={label}>{children}</a>;
  return (
    <button type="button" className={className} aria-label={label} onClick={async () => {
      try { await navigator.clipboard.writeText(site.zalo.replace(/\D/g, "")); notify("Đã sao chép số Zalo", `Mở Zalo và dán số ${site.zalo} vào ô tìm kiếm.`); }
      catch { notify("Số Zalo", site.zalo); }
    }}>{children}</button>
  );
}
