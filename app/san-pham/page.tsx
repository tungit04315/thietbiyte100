import { Suspense } from "react";
import { meta } from "@/lib/data";
import { Catalog } from "@/components/catalog";
import { ContactCta, PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";
import { siteUrl } from "@/lib/data";

export const metadata = meta("Sản phẩm: thiết bị, dụng cụ và vật tư y tế", "Danh sách thiết bị y tế, dụng cụ y khoa và vật tư y tế. Lọc theo giá, thương hiệu, loại và nhu cầu sử dụng.", "/san-pham/");

export default function Page() {
  return (<><Crumbs base={siteUrl} items={[["Sản phẩm"]]} /><PageHead title="Thiết bị, dụng cụ và vật tư y tế" text="Chọn danh mục hoặc dùng bộ lọc để tìm sản phẩm phù hợp." /><Suspense><Catalog /></Suspense><ContactCta /></>);
}
