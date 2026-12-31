import { notFound } from "next/navigation";
import { Suspense } from "react";
import { meta, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { Catalog } from "@/components/catalog";
import { ContactCta, PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const c = (await getShopData()).categories.find((x) => x.slug === slug);
  return c ? meta(`${c.name}: xem sản phẩm và báo giá`, `${c.name}. ${c.short} Đặt mua lẻ hoặc gửi yêu cầu báo giá sỉ.`, `/danh-muc/${c.slug}/`, c.image) : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const c = (await getShopData()).categories.find((x) => x.slug === slug);
  if (!c) notFound();
  return (<><Crumbs base={siteUrl} items={[["Sản phẩm", "/san-pham/"], [c.name]]} /><PageHead title={c.name} text={`${c.short} Bạn có thể đặt lẻ hoặc gửi yêu cầu báo giá khi cần số lượng.`} /><Suspense><Catalog category={c.slug} /></Suspense><ContactCta /></>);
}
