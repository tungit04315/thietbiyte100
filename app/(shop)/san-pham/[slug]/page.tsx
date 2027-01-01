import { notFound } from "next/navigation";
import { meta, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { BuyBox, ProductCard } from "@/components/product";
import { Crumbs, JsonLd } from "@/components/ui";
import { Gallery } from "@/components/gallery";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = (await getShopData()).products.find((x) => x.slug === slug);
  // Sản phẩm DEMO không cho Google lập chỉ mục.
  return p ? meta(`${p.name} (${p.code})`, `${p.name}: thông tin, thông số, cách dùng. Đặt mua hoặc gửi yêu cầu báo giá sỉ.`, `/san-pham/${p.slug}/`, p.images[0], !p.demo) : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const { products, categories } = await getShopData();
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = categories.find((x) => x.slug === p.category)!;
  const related = [...products.filter((x) => x.slug !== p.slug && x.category === p.category), ...products.filter((x) => x.category !== p.category && x.needs.some((n) => p.needs.includes(n)))].slice(0, 4);
  return (
    <>
      <Crumbs base={siteUrl} items={[["Sản phẩm", "/san-pham/"], [c.name, `/danh-muc/${c.slug}/`], [p.name]]} />
      <div className="wrap grid gap-8 lg:grid-cols-2">
        <Gallery images={p.images} name={p.name} />
        <div>
          <h1 className="h1">{p.name}</h1>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 text-sm"><dt>Mã sản phẩm</dt><dd className="font-semibold">{p.code}</dd><dt>Thương hiệu</dt><dd className="font-semibold">{p.brand}</dd>{p.inStock !== null && (<><dt>Tình trạng</dt><dd>{p.inStock ? "Còn hàng" : "Tạm hết hàng"}</dd></>)}</dl>
          <BuyBox p={p} />
        </div>
      </div>
      <div className="wrap mt-12 grid max-w-4xl gap-10">
        <section><h2 className="h2">Mô tả chi tiết</h2><div className="mt-3 [&_img]:max-w-full [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: p.descriptionHtml }} /></section>
        <section><h2 className="h2">Thông số kỹ thuật</h2><table className="mt-3 w-full text-sm"><tbody>{p.specs.map(([k, v]) => <tr key={k} className="border-b border-line odd:bg-mist"><th scope="row" className="w-1/2 p-3 text-left font-semibold">{k}</th><td className="p-3">{v}</td></tr>)}</tbody></table></section>
        <section><h2 className="h2">Hướng dẫn sử dụng</h2><p className="mt-3">{p.usage}</p></section>
        <section><h2 className="h2">Chính sách bảo hành</h2><p className="mt-3">{p.warranty}</p></section>
      </div>
      <section className="wrap py-14"><h2 className="h2 mb-6">Sản phẩm liên quan</h2><div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-4 md:gap-5">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div></section>
      {!p.demo && <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.code, brand: { "@type": "Brand", name: p.brand }, image: p.images.map((i) => siteUrl + i), description: p.description, offers: { "@type": "Offer", price: p.price, priceCurrency: "VND", url: `${siteUrl}/san-pham/${p.slug}/`, ...(p.inStock === null ? {} : { availability: `https://schema.org/${p.inStock ? "InStock" : "OutOfStock"}` }) } }} />}
    </>
  );
}
