import { notFound } from "next/navigation";
import { meta, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = (await getShopData()).policies[slug];
  return p ? meta(p.title, `${p.title} khi mua thiết bị và vật tư y tế.`, `/chinh-sach/${slug}/`, undefined, !!p.html) : {};
}
export default async function Page({ params }: P) {
  const { policies, site } = await getShopData();
  const p = policies[(await params).slug];
  if (!p) notFound();
  return (<><Crumbs base={siteUrl} items={[[p.title]]} /><PageHead title={p.title} /><div className="wrap !max-w-3xl pb-16 [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:font-bold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">{p.html ? <div dangerouslySetInnerHTML={{ __html: p.html }} /> : <p>Nội dung đang được doanh nghiệp cập nhật. Vui lòng gọi {site.hotline} để hỏi điều kiện cụ thể trước khi đặt hàng.</p>}</div></>);
}
