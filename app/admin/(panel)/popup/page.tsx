import type { Metadata } from "next";
import { requireAdmin } from "@cms/lib/auth";
import { getPopup } from "@cms/lib/settings";
import { PopupForm } from "@cms/components/admin/SettingsForms";
import { PageTitle } from "@cms/components/admin/PageTitle";

export const metadata: Metadata = { title: "Cấu hình popup" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-5">
      <PageTitle title="Cấu hình popup quảng cáo" desc="Popup hiển thị khi khách vào website bán hàng." />
      <PopupForm p={getPopup()} />
    </div>
  );
}
