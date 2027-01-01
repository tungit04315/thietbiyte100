import siteJson from "../../content/site.json";
import { companyDefaults, getBranding, getCompany } from "./settings";

// Tên và logo dùng chung cho website bán hàng và trang quản trị.
// Thứ tự lấy tên: "Tên cạnh logo" → Cấu hình chung (khác giá trị mặc định) → content/site.json.
export function siteName(): string {
  const saved = getCompany().name;
  return getBranding().siteName || (saved !== companyDefaults().name ? saved.trim() : "") || siteJson.name;
}

export function siteIdentity(): { name: string; logo: string } {
  return { name: siteName() || siteJson.namePlaceholder, logo: getBranding().logo };
}
