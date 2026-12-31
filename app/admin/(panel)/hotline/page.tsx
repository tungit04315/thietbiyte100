import type { Metadata } from "next";
import { requireAdmin } from "@cms/lib/auth";
import { getHotline } from "@cms/lib/settings";
import { HotlineForm } from "@cms/components/admin/SettingsForms";
import { PageTitle } from "@cms/components/admin/PageTitle";

export const metadata: Metadata = { title: "Cấu hình nút hotline" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-5">
      <PageTitle title="Cấu hình điện thoại (nút hotline)" desc="Nút gọi nổi trên website; cấu hình riêng cho desktop và mobile." />
      <HotlineForm h={getHotline()} />
    </div>
  );
}
