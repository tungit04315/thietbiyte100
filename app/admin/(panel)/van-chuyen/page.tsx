import type { Metadata } from "next";
import { requireAdmin } from "@cms/lib/auth";
import { getShipping } from "@cms/lib/checkout-settings";
import { ShippingForm } from "@cms/components/admin/ShippingForm";
import { PageTitle } from "@cms/components/admin/PageTitle";
import { CrumbLabel } from "@cms/components/admin/CrumbLabel";

export const metadata: Metadata = { title: "Giao hàng & phí ship" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-5">
      <CrumbLabel label="Giao hàng & phí ship" />
      <PageTitle title="Giao hàng & phí ship" desc="Cấu hình phương thức giao hàng và phí giao theo tỉnh/thành phố, quận/huyện. Áp dụng ngay cho trang đặt hàng." />
      <ShippingForm cfg={getShipping()} />
    </div>
  );
}
