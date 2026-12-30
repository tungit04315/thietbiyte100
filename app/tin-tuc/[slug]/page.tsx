import { notFound } from "next/navigation";
import { img, meta, posts, products, site, siteUrl } from "@/lib/data";
import { ProductCard } from "@/components/product";
import { ContactCta, PostCard } from "@/components/sections";
import { Crumbs, JsonLd } from "@/components/ui";
import { viDate } from "@/lib/format";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? meta(p.title, p.excerpt, `/tin-tuc/${p.slug}/`, img(p.image)) : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const product = products.find((p) => p.slug === post.product);
  const others = [...posts].filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 2);
  return (
    <>
      <Crumbs base={siteUrl} items={[["Tin tức – Kiến thức y tế", "/tin-tuc/"], [post.title]]} />
      <article className="wrap !max-w-3xl">
        <h1 className="h1">{post.title}</h1>
        <p className="mt-2 text-sm text-ink/70"><time dateTime={post.date}>{viDate(post.date)}</time>, {post.category}</p>
        <img src={img(post.image)} alt={`Minh họa: ${post.title}`} width={600} height={600} className="mt-5 aspect-[16/9] w-full rounded-2xl bg-[#f3f8fd] object-contain" />
        <nav aria-label="Mục lục" className="mt-6 rounded-2xl bg-pale p-5"><p className="font-bold text-navy">Mục lục</p><ol className="mt-1 list-decimal pl-5">{post.sections.map((s, i) => <li key={s.h}><a className="inline-block py-1 hover:text-blue" href={`#muc-${i + 1}`}>{s.h}</a></li>)}</ol></nav>
        {post.sections.map((s, i) => <section key={s.h} id={`muc-${i + 1}`} className="mt-8"><h2 className="text-2xl font-bold text-navy">{s.h}</h2>{s.p.map((t) => <p key={t} className="mt-3">{t}</p>)}</section>)}
        {post.sources.length > 0 && <section className="mt-8 text-sm"><h2 className="font-bold text-navy">Nguồn tham khảo</h2><ul>{post.sources.map(([t, u]) => <li key={u}><a className="text-blue underline" href={u} target="_blank" rel="noopener">{t}</a></li>)}</ul></section>}
        <p className="mt-6 rounded-xl border border-line p-4 text-sm">Bài viết chỉ để tham khảo, không thay thế tư vấn của bác sĩ hoặc nhân viên y tế.</p>
      </article>
      {product && <section className="wrap !max-w-3xl pt-10"><h2 className="h2 mb-4">Sản phẩm liên quan</h2><div className="max-w-xs"><ProductCard p={product} /></div></section>}
      <section className="wrap !max-w-3xl pt-10"><h2 className="h2 mb-4">Bài viết cùng chủ đề</h2><div className="grid gap-5 sm:grid-cols-2">{others.map((p) => <PostCard key={p.slug} p={p} />)}</div></section>
      <ContactCta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, datePublished: post.date, image: siteUrl + img(post.image), mainEntityOfPage: `${siteUrl}/tin-tuc/${post.slug}/`, ...(site.name ? { publisher: { "@type": "Organization", name: site.name } } : {}) }} />
    </>
  );
}
