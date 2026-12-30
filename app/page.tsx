import { RotatingTitle } from "@/components/rotating-title";
import Link from "next/link";
import { Suspense } from "react";
import { hasDemo, meta, site } from "@/lib/data";
import { ProductTabs } from "@/components/product";
import { QuoteForm } from "@/components/forms";
import { Categories, ContactCta, LatestPosts, Why } from "@/components/sections";
import { Icon } from "@/components/ui";

export const metadata = meta("Thiết bị y tế, dụng cụ và vật tư y tế | Bán lẻ, giá sỉ", "Mua thiết bị y tế, dụng cụ y khoa và vật tư y tế cho gia đình, phòng khám, nhà thuốc. Đặt lẻ hoặc gửi yêu cầu báo giá sỉ.", "/");

const benefits = [["grid", "Đa dạng thiết bị y tế"], ["help", "Tư vấn lựa chọn sản phẩm"], ["people", "Hỗ trợ khách mua sỉ và lẻ"], ["shield", "Hỗ trợ khách hàng sau mua"]];
const partners = ["Nhà thuốc", "Phòng khám", "Cửa hàng thiết bị y tế", "Đại lý phân phối", "Doanh nghiệp", "Cơ sở chăm sóc sức khỏe"];

export default function Home() {
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_60%_80%_at_85%_40%,#ffe3ad,transparent_70%),linear-gradient(135deg,var(--color-pale),#fff)]">
        <div className="wrap grid items-center gap-4 py-8 lg:grid-cols-[1fr_1.1fr] lg:py-12">
          <div>
            <h1 className="text-[clamp(1.9rem,3.55vw,3rem)] leading-[1.32] font-extrabold text-navy uppercase">
              <span className="block text-[#d97706]">{site.banner.title.split("&")[0]}&amp;</span>
              <RotatingTitle phrases={[site.banner.title.split("&")[1]?.trim(), ...site.banner.rotate]} />
            </h1>
            <svg viewBox="0 0 320 40" className="ecg mt-4 h-8 w-64 text-accent" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength={1} d="M2 22h90l10-14 16 28 12-22 8 8h180" /></svg>
            <p className="mt-3 max-w-xl text-base sm:text-lg">{site.banner.text}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/san-pham/" className="btn btn-accent uppercase">Khám phá sản phẩm</Link>
              <Link href="/khach-mua-si/" className="btn btn-ghost uppercase">Hợp tác mua sỉ</Link>
            </div>
          </div>
          <figure className="hero-art">
            <img src={site.banner.image} alt="Bộ thiết bị y tế: máy đo huyết áp, ống nghe, máy đo đường huyết, máy đo SpO2, nhiệt kế và túi sơ cứu" width={960} height={720} fetchPriority="high" className="w-full" />
            <figcaption className="text-right text-xs text-ink/60">Ảnh minh họa</figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Lợi ích" className="border-b border-line">
        <ul className="wrap grid grid-cols-2 gap-4 py-5 lg:grid-cols-4">
          {benefits.map(([i, t]) => <li key={t} className="flex items-center gap-3 text-sm font-semibold text-navy sm:text-base"><Icon n={i} className="size-8 shrink-0 text-blue" />{t}</li>)}
        </ul>
      </section>

      <section className="wrap py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><h2 className="h2">Danh mục sản phẩm</h2><Link href="/san-pham/" className="py-2 font-bold text-blue underline underline-offset-4">Xem tất cả sản phẩm</Link></div>
        <Categories />
      </section>

      <section className="bg-mist py-14">
        <div className="wrap">
          <h2 className="h2">Sản phẩm của cửa hàng</h2>
          {hasDemo && <p className="mt-1 mb-5 text-sm">Sản phẩm, mã, thương hiệu và giá gắn nhãn DEMO chỉ để minh họa giao diện.</p>}
          <ProductTabs />
        </div>
      </section>

      <section className="bg-pale py-14">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="h2">Giải pháp cung ứng thiết bị y tế cho đối tác</h2>
            <p className="mt-4">Chúng tôi hướng tới phục vụ khách hàng cá nhân và đối tác kinh doanh, với nhu cầu mua lẻ và đặt hàng số lượng lớn.</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-4">{partners.map((p) => <li key={p} className="border-b border-blue/20 py-3 font-semibold text-navy">{p}</li>)}</ul>
            <a href="#bao-gia" className="btn btn-accent mt-7 uppercase">Đăng ký nhận báo giá sỉ</a>
          </div>
          <div id="bao-gia"><Suspense><QuoteForm /></Suspense></div>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
        <img src="/images/ong-nghe-minh-hoa.webp" alt="Ống nghe y tế, ảnh minh họa" width={600} height={600} loading="lazy" className="mx-auto w-full max-w-md rounded-3xl" />
        <div>
          <h2 className="h2">Đồng hành cùng nhu cầu chăm sóc sức khỏe</h2>
          <p className="mt-4">{site.displayName} hoạt động trong lĩnh vực kinh doanh dụng cụ y tế, thiết bị y tế và vật tư chăm sóc sức khỏe. Website được xây dựng nhằm giúp khách hàng dễ dàng tìm kiếm, tham khảo thông tin và lựa chọn sản phẩm phù hợp.</p>
          <ul className="mt-4 list-disc pl-5"><li>Danh mục sản phẩm đa dạng</li><li>Hỗ trợ mua hàng cá nhân và đối tác</li><li>Thông tin sản phẩm rõ ràng</li><li>Hỗ trợ tư vấn và giải đáp</li></ul>
          <Link href="/gioi-thieu/" className="btn btn-ghost mt-6 uppercase">Tìm hiểu về chúng tôi</Link>
        </div>
      </section>

      {site.brandsDistributed.length > 0 && (
        <section className="wrap py-10"><h2 className="h2 mb-5">Thương hiệu đang phân phối</h2>
          <ul className="flex flex-wrap items-center gap-8">{(site.brandsDistributed as { name: string; logo: string }[]).map((b) => <li key={b.name}><img src={b.logo} alt={b.name} width={160} height={64} loading="lazy" /></li>)}</ul></section>
      )}

      <section className="border-y border-line bg-mist py-14"><div className="wrap"><h2 className="h2 mb-8">Tại sao chọn chúng tôi?</h2><Why /></div></section>

      <section className="wrap pt-14"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><h2 className="h2">Tin tức và kiến thức y tế</h2><Link href="/tin-tuc/" className="py-2 font-bold text-blue underline underline-offset-4">Xem tất cả bài viết</Link></div><LatestPosts /></section>
      <ContactCta />
    </>
  );
}
