import { ScrollFx } from "@/components/scroll-fx";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import "../fonts.css";
import "../globals.css";
import { siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { getBranding } from "@cms/lib/settings";
import { ShopProvider } from "@/components/shop-data";
import { RefreshData } from "@/components/refresh-data";
import { HotlineWidget } from "@/components/hotline-widget";
import { SocialWidget } from "@/components/social-widget";
import { tel } from "@/lib/format";
import { StoreProvider } from "@/components/store";
import { Header } from "@/components/header";
import { Floating } from "@/components/floating";
import { JsonLd, Logo } from "@/components/ui";

// Nội dung lấy từ CMS nên luôn render theo từng lượt truy cập.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  await getShopData(); // nạp dữ liệu CMS trước khi đọc favicon
  const icon = getBranding().favicon || "/icon.svg";
  return {
    metadataBase: new URL(siteUrl),
    verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
    icons: { icon, shortcut: icon, apple: icon },
  };
}
export const viewport: Viewport = { themeColor: "#1769D2" };

const cols: [string, [string, string][]][] = [
  ["Danh mục sản phẩm", [["Thiết bị y tế", "/danh-muc/may-do-huyet-ap/"], ["Dụng cụ y khoa", "/danh-muc/dung-cu-y-khoa/"], ["Vật tư y tế", "/danh-muc/vat-tu-y-te/"], ["Thiết bị chăm sóc sức khỏe", "/danh-muc/cham-soc-suc-khoe-tai-nha/"]]],
  ["Hỗ trợ khách hàng", [["Hướng dẫn mua hàng", "huong-dan-mua-hang"], ["Chính sách giao hàng", "giao-hang"], ["Chính sách thanh toán", "thanh-toan"], ["Chính sách đổi trả", "doi-tra"], ["Chính sách bảo hành", "bao-hanh"], ["Chính sách bảo mật", "bao-mat"]].map(([l, s]) => [l, `/chinh-sach/${s}/`])],
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const data = await getShopData();
  const { site, categories, brand } = data;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const footerCols = cols.map(([t, links]) => [t, links.filter(([, h]) => !h.startsWith("/danh-muc/") || categories.some((c) => h.includes(c.slug)))] as const);
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body className="pb-16 lg:pb-0">
        <a href="#noi-dung" className="sr-only focus:not-sr-only focus:absolute focus:z-[80] focus:bg-white focus:p-3">Bỏ qua menu</a>
        <ShopProvider data={data}>
        <StoreProvider>
          <RefreshData />
          {data.social && <SocialWidget s={data.social} />}
          {data.hotline?.enabled && data.hotline.phones.length > 0 && <HotlineWidget h={data.hotline} social={data.social} />}
          <ScrollFx />
          <Header />
          <main id="noi-dung">{children}</main>
          <footer className="bg-navy text-sm text-white/85">
            <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
              <div><Logo name={site.displayName} tagline={site.tagline} image={brand.logo} light />{brand.footerHtml ? <div className="mt-4 [&_a]:underline [&_img]:max-w-full [&_p]:mb-2" dangerouslySetInnerHTML={{ __html: brand.footerHtml }} /> : <p className="mt-4">Kinh doanh dụng cụ, thiết bị và vật tư y tế. Phục vụ khách mua lẻ và đối tác mua số lượng.</p>}</div>
              {footerCols.map(([t, links]) => <div key={t}><h2 className="mb-3 text-base font-bold text-white">{t}</h2><ul>{links.map(([l, h]) => <li key={h}><Link className="block py-1 hover:text-sky" href={h}>{l}</Link></li>)}</ul></div>)}
              <address className="not-italic"><h2 className="mb-3 text-base font-bold text-white">Liên hệ</h2>
                <p>Hotline: <a className="hover:text-sky" href={tel(site.hotline)}>{site.hotline}</a></p><p>Zalo: {site.zalo}</p>
                <p className="break-all">Email: <a className="hover:text-sky" href={`mailto:${site.email}`}>{site.email}</a></p><p className="mt-2">{site.address}</p></address>
            </div>
            <p className="wrap border-t border-white/15 py-5">{brand.copyright}</p>
          </footer>
          <Floating />
        </StoreProvider>
        </ShopProvider>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.displayName, url: siteUrl, inLanguage: "vi", potentialAction: { "@type": "SearchAction", target: `${siteUrl}/san-pham/?q={q}`, "query-input": "required name=q" } }} />
        {site.name && <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: siteUrl, email: site.email, telephone: site.hotline.replace(/\./g, ""), address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "VN" } }} />}
        {ga && /^G-[A-Z0-9]+$/.test(ga) && (<><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script></>)}
      </body>
    </html>
  );
}
