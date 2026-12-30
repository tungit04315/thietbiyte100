import { meta, posts, siteUrl } from "@/lib/data";
import { ContactCta, PageHead, PostCard } from "@/components/sections";
import { Crumbs } from "@/components/ui";

export const metadata = meta("Tin tức và kiến thức thiết bị y tế", "Hướng dẫn sử dụng thiết bị y tế tại nhà, kinh nghiệm chọn mua dụng cụ và vật tư y tế.", "/tin-tuc/");
const cats = ["Kiến thức thiết bị y tế", "Hướng dẫn sử dụng sản phẩm", "Kinh nghiệm chọn mua dụng cụ y tế", "Vật tư y tế và chăm sóc sức khỏe", "Tin tức doanh nghiệp"];

export default function Page() {
  return (
    <>
      <Crumbs base={siteUrl} items={[["Tin tức – Kiến thức y tế"]]} />
      <PageHead title="Tin tức và kiến thức y tế" text="Nội dung tham khảo, không thay thế chẩn đoán hay chỉ định của bác sĩ." />
      <div className="wrap grid gap-5 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} p={p} h="h2" />)}</div>
      <div className="wrap pt-10"><h2 className="text-lg font-bold text-navy">Chuyên mục</h2><ul className="mt-2 grid gap-1 text-sm">{cats.map((c) => <li key={c}>{c}: {posts.filter((p) => p.category === c).length} bài</li>)}</ul></div>
      <ContactCta />
    </>
  );
}
