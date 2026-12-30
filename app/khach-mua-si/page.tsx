import { Suspense } from "react";
import { meta, siteUrl } from "@/lib/data";
import { QuoteForm } from "@/components/forms";
import { ContactCta, PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

export const metadata = meta("Vật tư y tế giá sỉ cho nhà thuốc, phòng khám, đại lý", "Gửi danh sách thiết bị và vật tư y tế cần mua số lượng lớn để nhận báo giá sỉ.", "/khach-mua-si/");

const groups = [["Nhà thuốc", "Máy đo gia đình, nhiệt kế, vật tư bán lẻ."], ["Phòng khám", "Dụng cụ thăm khám và vật tư dùng hằng ngày."], ["Cửa hàng thiết bị y tế", "Bổ sung nhiều nhóm hàng trong một lần hỏi giá."], ["Đại lý phân phối", "Đơn số lượng lớn, đặt định kỳ."], ["Doanh nghiệp", "Túi sơ cứu và vật tư cho nơi làm việc."], ["Cơ sở chăm sóc sức khỏe", "Thiết bị hỗ trợ và vật tư chăm sóc."]];

export default function Page() {
  return (
    <>
      <Crumbs base={siteUrl} items={[["Khách hàng mua sỉ"]]} />
      <PageHead title="Giải pháp cung ứng thiết bị y tế cho đối tác" text="Gửi một lần danh sách nhiều sản phẩm. Giá sỉ, điều kiện giao và thanh toán được xác nhận trong báo giá." />
      <div className="wrap grid gap-10 pb-6 lg:grid-cols-[1fr_1.25fr]">
        <div><h2 className="h2 mb-3">Đối tượng đối tác</h2><dl>{groups.map(([t, d]) => <div key={t} className="border-b border-line py-4"><dt className="font-bold text-navy">{t}</dt><dd className="text-sm">{d}</dd></div>)}</dl></div>
        <div id="bao-gia"><h2 className="h2 mb-4">Yêu cầu báo giá sỉ</h2><Suspense><QuoteForm /></Suspense></div>
      </div>
      <ContactCta />
    </>
  );
}
