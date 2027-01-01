"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

// Chuyển trang trong Next không tải lại layout, nên dữ liệu CMS ở đó bị cũ. Lấy lại sau mỗi lần đổi trang.
export function RefreshData() {
  const path = usePathname();
  const router = useRouter();
  const last = useRef(path);
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    router.refresh();
  }, [path, router]);
  return null;
}
