import Link from "next/link";
import { meta, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { ContactCta, PageHead, Why } from "@/components/sections";
import { Crumbs } from "@/components/ui";

export const metadata = meta("Giới thiệu doanh nghiệp dụng cụ, thiết bị y tế", "Tìm hiểu lĩnh vực hoạt động, đối tượng phục vụ và cách làm việc của cửa hàng dụng cụ y tế.", "/gioi-thieu/");

const steps = [["Nêu nhu cầu", "Cho biết người dùng, nơi sử dụng, số lượng và ngân sách dự kiến."], ["Nhận thông tin", "Được gợi ý sản phẩm kèm thông số và giá để so sánh."], ["Xác nhận đơn", "Nhân viên xác nhận giá, tình trạng hàng và cách giao trước khi chốt."], ["Hỗ trợ sau mua", "Liên hệ lại khi cần hỏi cách dùng hoặc gặp vấn đề với sản phẩm."]];

export default async function Page() {
  const { site } = await getShopData();
  return (
    <>
      <Crumbs base={siteUrl} items={[["Giới thiệu"]]} />
      <PageHead title="Đồng hành cùng nhu cầu chăm sóc sức khỏe" />
      <div className="wrap grid items-center gap-8 lg:grid-cols-2">
        <div className="text-lg">
          <p>{site.displayName} hoạt động trong lĩnh vực kinh doanh dụng cụ y tế, thiết bị y tế và vật tư chăm sóc sức khỏe.</p>
          <p className="mt-4">Website giúp khách hàng tìm kiếm, tham khảo thông tin và lựa chọn sản phẩm phù hợp, cho cả gia đình, phòng khám, nhà thuốc và đại lý.</p>
          <Link href="/san-pham/" className="btn btn-primary mt-6">Xem sản phẩm</Link>
        </div>
        <img src={site.banner.image} alt="Nhóm thiết bị y tế, ảnh minh họa" width={960} height={720} className="w-full rounded-3xl bg-pale" />
      </div>
      <section className="wrap py-14"><h2 className="h2 mb-6">Quy trình mua hàng</h2><ol className="grid max-w-3xl list-decimal gap-4 pl-5">{steps.map(([t, d]) => <li key={t}><h3 className="font-bold text-navy">{t}</h3><p>{d}</p></li>)}</ol></section>
      <section className="bg-mist py-14"><div className="wrap"><h2 className="h2 mb-8">Điểm nổi bật</h2><Why /></div></section>
      <ContactCta />
    </>
  );
}
