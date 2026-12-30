"use client";
import { useEffect, useRef } from "react";

export type Notice = { title: string; text?: string; id: number };
const SECONDS = 5;

// Popup giữa màn hình, tự đóng sau vài giây. Dùng <dialog> để có sẵn phím Esc và giữ tiêu điểm.
export function Popup({ notice, onClose }: { notice: Notice | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!notice) { d.close(); return; }
    if (!d.open) d.showModal();
    const t = setTimeout(onClose, SECONDS * 1000);
    return () => clearTimeout(t);
  }, [notice, onClose]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-labelledby="popup-title"
      className="drop-in m-auto w-[min(400px,calc(100%-2rem))] rounded-[26px] bg-transparent p-0 shadow-2xl backdrop:bg-[rgb(13_43_77/.5)]">
      {notice && (
        <div className="rounded-[26px] bg-gradient-to-br from-accent to-blue p-1">
          <div className="relative flex flex-col items-center gap-2.5 rounded-[22px] bg-white px-7 pt-8 pb-6 text-center text-navy">
            <button type="button" className="iconbtn absolute top-2 right-2 text-3xl leading-none" aria-label="Đóng thông báo" onClick={onClose}>×</button>
            <div className="grid size-[76px] place-items-center rounded-full bg-gradient-to-br from-accent to-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" className="size-10" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
            </div>
            <p id="popup-title" className="text-[22px] leading-tight font-extrabold">{notice.title}</p>
            {notice.text && <p className="text-[15px]">{notice.text}</p>}
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-pale" aria-hidden="true">
              {/* key đổi theo từng thông báo để thanh đếm ngược chạy lại từ đầu */}
              <div key={notice.id} className="countdown h-full origin-left rounded-full bg-gradient-to-r from-blue to-accent" style={{ animationDuration: `${SECONDS}s` }} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
