import { meta, siteUrl } from "@/lib/data";
import { CartView } from "@/components/forms";
import { PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

export const metadata = meta("Giỏ hàng", "Kiểm tra sản phẩm và gửi yêu cầu đặt hàng.", "/gio-hang/", undefined, false);
export default function Page() {
  return (<><Crumbs base={siteUrl} items={[["Giỏ hàng"]]} /><PageHead title="Giỏ hàng" /><CartView /></>);
}
