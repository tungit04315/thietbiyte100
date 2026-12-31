import { notFound } from "next/navigation";
import { meta, policies, site, siteUrl } from "@/lib/data";
import { PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(policies).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = policies[slug];
  return p ? meta(p.title, `${p.title} khi mua thiết bị và vật tư y tế.`, `/chinh-sach/${slug}/`, undefined, p.body.length > 0) : {};
}
export default async function Page({ params }: P) {
  const p = policies[(await params).slug];
  if (!p) notFound();
  return (<><Crumbs base={siteUrl} items={[[p.title]]} /><PageHead title={p.title} /><div className="wrap !max-w-3xl pb-16">{p.body.length ? p.body.map((t) => <p key={t} className="mb-3">{t}</p>) : <p>Nội dung đang được doanh nghiệp cập nhật. Vui lòng gọi {site.hotline} để hỏi điều kiện cụ thể trước khi đặt hàng.</p>}</div></>);
}
