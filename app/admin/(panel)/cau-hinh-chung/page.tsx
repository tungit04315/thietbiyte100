import type { Metadata } from "next";
import { requireAdmin } from "@cms/lib/auth";
import { getCompany } from "@cms/lib/settings";
import { CompanyForm } from "@cms/components/admin/SettingsForms";
import { PageTitle } from "@cms/components/admin/PageTitle";

export const metadata: Metadata = { title: "Cấu hình chung" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-5">
      <PageTitle title="Cấu hình chung" desc="Thông tin công ty, liên hệ, bản đồ, mã theo dõi và tường lửa của website." />
      <CompanyForm c={getCompany()} />
    </div>
  );
}
