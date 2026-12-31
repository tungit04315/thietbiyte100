import type { Metadata } from "next";
import { requireAdmin } from "@cms/lib/auth";
import { getBranding } from "@cms/lib/settings";
import { BrandingForm } from "@cms/components/admin/BrandingForm";
import { PageTitle } from "@cms/components/admin/PageTitle";

export const metadata: Metadata = { title: "Logo, Favicon & Footer" };

export default async function BrandingPage() {
  await requireAdmin();
  return (
    <div className="space-y-5">
      <PageTitle title="Logo, Favicon & Footer" desc="Nhận diện thương hiệu và nội dung chân trang của website bán hàng." />
      <BrandingForm cfg={getBranding()} />
    </div>
  );
}
