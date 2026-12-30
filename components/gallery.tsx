"use client";
import { useState } from "react";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-line bg-mist">
        <img src={images[i]} alt={`${name}, ảnh ${i + 1} (minh họa)`} width={600} height={600} fetchPriority="high" className="aspect-square w-full" />
      </div>
      {images.length > 1 && (
        <div className="rail mt-3 gap-2">{images.map((s, k) => <button key={s} type="button" aria-label={`Xem ảnh ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} className={`shrink-0 overflow-hidden rounded-xl border-2 ${k === i ? "border-blue" : "border-line"}`}><img src={s} alt="" width={80} height={80} className="size-20" /></button>)}</div>
      )}
      <p className="mt-2 text-xs text-ink/60">Ảnh minh họa, chưa phải ảnh chụp sản phẩm thật.</p>
    </div>
  );
}
