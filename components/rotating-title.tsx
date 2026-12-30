"use client";
import { useEffect, useState } from "react";

// Cụm từ đổi luân phiên, từng chữ cái trồi lên từ dưới và rõ dần.
export function RotatingTitle({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % phrases.length), 3500);
    return () => clearInterval(t);
  }, [phrases.length]);

  let k = 0;
  return (
    <>
      {/* Google và trình đọc màn hình luôn thấy cụm đầu tiên */}
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true" className="grid">
      {/* Giữ sẵn chiều cao của cụm dài nhất để trang không bị giật. */}
      {phrases.map((p) => <span key={p} className="invisible col-start-1 row-start-1">{p}</span>)}
      <span key={i} className="col-start-1 row-start-1 block overflow-hidden">
        {phrases[i].split(" ").map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word.normalize("NFC")].map((c, j) => (
                <span key={j} className="letter" style={{ animationDelay: `${k++ * 40}ms` }}>{c}</span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
      </span>
    </>
  );
}
