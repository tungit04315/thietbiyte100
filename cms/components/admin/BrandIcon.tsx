import { Mark } from "@/components/ui";

/** Logo đã tải lên (nền trắng để nhìn rõ trên mọi giao diện); chưa có thì dùng biểu tượng khiên như website. */
export function BrandIcon({ logo, className }: { logo: string; className: string }) {
  if (!logo) return <Mark className={`${className} shrink-0`} />;
  return <img src={logo} alt="" className={`${className} shrink-0 rounded-lg bg-white object-contain p-0.5`} />;
}
