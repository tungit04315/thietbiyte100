"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useShop } from "./shop-data";

export function HeroSlides() {
  const { slides, site } = useShop();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((n) => n + 1), 5000);
    return () => clearInterval(t);
  }, [slides.length]);
  const s = slides[i % slides.length] ?? { image: site.banner.image, alt: "Bộ thiết bị y tế", link: "" };
  const image = <img src={s.image} alt={s.alt} width={960} height={720} fetchPriority="high" className="w-full" />;
  return (
    <figure className="hero-art">
      {s.link ? <Link href={s.link}>{image}</Link> : image}
      <figcaption className="text-right text-xs text-ink/60">Ảnh minh họa</figcaption>
    </figure>
  );
}
