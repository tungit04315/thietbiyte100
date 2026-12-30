"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Hiệu ứng khi cuộn: khối nội dung trượt lên khi vào màn hình.
export function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | undefined;
    let waiting: HTMLElement[] = [];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const sel = "main .card, main h2, main .reveal > *";
      // Chỉ ẩn phần nằm dưới màn hình, tránh nhấp nháy lúc mở trang.
      waiting = [...document.querySelectorAll<HTMLElement>(sel)].filter(
        (el) => !el.parentElement?.closest(sel) && el.getBoundingClientRect().top > innerHeight,
      );
      io = new IntersectionObserver((entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          const el = e.target as HTMLElement;
          io?.unobserve(el);
          el.style.opacity = "";
          el.animate(
            [{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }],
            { duration: 600, delay: (i % 4) * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      waiting.forEach((el) => { el.style.opacity = "0"; io?.observe(el); });
    }
    return () => {
      io?.disconnect();
      waiting.forEach((el) => { el.style.opacity = ""; });
    };
  }, [path]);

  return null;
}
