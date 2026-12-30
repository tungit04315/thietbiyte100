import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, img, meta, siteUrl } from "@/lib/data";
import { Catalog } from "@/components/catalog";
import { ContactCta, PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  return c ? meta(`${c.name}: xem sản phẩm và báo giá`, `${c.name}. ${c.short} Đặt mua lẻ hoặc gửi yêu cầu báo giá sỉ.`, `/danh-muc/${c.slug}/`, img(c.image)) : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  return (<><Crumbs base={siteUrl} items={[["Sản phẩm", "/san-pham/"], [c.name]]} /><PageHead title={c.name} text={`${c.short} Bạn có thể đặt lẻ hoặc gửi yêu cầu báo giá khi cần số lượng.`} /><Suspense><Catalog category={c.slug} /></Suspense><ContactCta /></>);
}
