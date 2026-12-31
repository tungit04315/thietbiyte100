import Link from "next/link";
import { img, posts, type Post } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { tel, viDate } from "@/lib/format";
import { Icon } from "./ui";
import { Zalo } from "./zalo";

export async function Categories() {
  const { categories } = await getShopData();
  return (
    <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
      {categories.map((c) => (
        <Link key={c.slug} href={`/danh-muc/${c.slug}/`} className="card group overflow-hidden">
          <img src={c.image} alt={`${c.name}, ảnh minh họa`} width={600} height={600} loading="lazy" className="aspect-[5/4] w-full bg-[#f3f8fd] object-contain transition-transform duration-300 group-hover:scale-105" />
          <span className="relative block border-t border-line bg-white p-3 sm:p-4"><h3 className="text-sm font-bold text-navy sm:text-base">{c.name}</h3><span className="mt-1 block text-xs text-ink/70 sm:text-sm">{c.short}</span></span>
        </Link>
      ))}
    </div>
  );
}

export function PostCard({ p, h = "h3" }: { p: Post; h?: "h2" | "h3" }) {
  const H = h;
  return (
    <article className="card overflow-hidden">
      <img src={img(p.image)} alt={`Minh họa bài viết: ${p.title}`} width={600} height={600} loading="lazy" className="aspect-[16/10] w-full bg-[#f3f8fd] object-contain" />
      <div className="p-5">
        <p className="text-xs text-ink/70"><time dateTime={p.date}>{viDate(p.date)}</time>, {p.category}</p>
        <H className="mt-2 text-lg font-bold text-navy">{p.title}</H>
        <p className="mt-2 text-sm">{p.excerpt}</p>
        <Link href={`/tin-tuc/${p.slug}/`} className="mt-3 inline-block py-2 font-bold text-blue underline underline-offset-4" aria-label={`Đọc tiếp: ${p.title}`}>Đọc tiếp</Link>
      </div>
    </article>
  );
}
export const LatestPosts = () => <div className="reveal grid gap-5 md:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}</div>;

const reasons = [["grid", "Danh mục đa dạng", "Thiết bị đo, dụng cụ y khoa và vật tư tiêu hao trên cùng một nơi."], ["help", "Hỗ trợ chọn sản phẩm", "Nêu nhu cầu, đối tượng sử dụng và ngân sách để được gợi ý."], ["people", "Mua sỉ và mua lẻ", "Đặt từng món cho gia đình hoặc gửi danh sách cần báo giá."], ["chat", "Liên hệ thuận tiện", "Gọi điện, nhắn Zalo, gửi email hoặc điền biểu mẫu."]];
export function Why() {
  return (
    <div className="reveal grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {reasons.map(([i, t, d]) => <div key={t}><Icon n={i} className="size-10 text-blue" /><h3 className="mt-3 text-lg font-bold text-navy">{t}</h3><p className="mt-1 text-sm">{d}</p></div>)}
    </div>
  );
}

export async function ContactCta() {
  const { site } = await getShopData();
  return (
    <section className="wrap py-14">
      <div className="rounded-3xl bg-gradient-to-br from-blue to-[#0f4a96] px-6 py-12 text-center text-white">
        <h2 className="mx-auto max-w-2xl text-2xl font-extrabold sm:text-3xl">Bạn đang cần tìm thiết bị y tế phù hợp?</h2>
        <p className="mt-3">Liên hệ với chúng tôi để được hỗ trợ thông tin sản phẩm và nhu cầu đặt hàng.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={tel(site.hotline)} className="btn btn-accent gap-2"><Icon n="phone" />Gọi ngay {site.hotline}</a>
          <Zalo className="btn border-white/60 text-white hover:bg-white/10">Nhắn Zalo</Zalo>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ title, text }: { title: string; text?: string }) {
  return <div className="wrap pb-6"><h1 className="h1">{title}</h1>{text && <p className="mt-2 max-w-3xl">{text}</p>}</div>;
}
