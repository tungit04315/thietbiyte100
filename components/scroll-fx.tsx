"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Hiệu ứng khi cuộn: khối nội dung trượt lên khi vào màn hình.
export function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sel = "main .card, main h2, main .reveal > *";
    const anims = new Map<Element, Animation>();
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const anim = anims.get(e.target);
        io.unobserve(e.target);
        if (!anim) return;
        anim.effect?.updateTiming({ delay: (i % 4) * 90 });
        anim.play();
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    // Dùng Web Animations, không sửa thuộc tính style, để React không báo lỗi hydration.
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      // Chỉ ẩn phần nằm dưới màn hình, tránh nhấp nháy lúc mở trang.
      if (el.parentElement?.closest(sel) || el.getBoundingClientRect().top <= innerHeight) return;
      const anim = el.animate(
        [{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }],
        { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
      );
      anim.pause();
      anims.set(el, anim);
      io.observe(el);
    });
    return () => {
      io.disconnect();
      anims.forEach((anim) => anim.cancel());
    };
  }, [path]);

  return null;
}
