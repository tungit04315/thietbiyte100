// Kiểu dữ liệu và phần nội dung tĩnh. Sản phẩm, danh mục, banner… lấy từ CMS: xem lib/shop.ts.
import type { Metadata } from "next";
import type { SocialCfg } from "@cms/lib/settings";
import type { FxItem } from "@cms/lib/social-shared";
import siteJson from "@/content/site.json";
import postsJson from "@/content/posts.json";

export const site = { ...siteJson, displayName: siteJson.name || siteJson.namePlaceholder };
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export type Site = typeof site;
export type Category = { slug: string; name: string; short: string; group: string; image: string };
export type Product = {
  slug: string; name: string; code: string; brand: string; category: string; type: string; needs: string[];
  price: number; demo: boolean; inStock: boolean | null; flags: string[]; addedAt: string; images: string[];
  description: string; descriptionHtml: string; specs: [string, string][]; usage: string; warranty: string;
};
export type Slide = { image: string; alt: string; link: string };
export type Social = Pick<SocialCfg, "template" | "bg" | "textColor" | "desktop" | "mobile" | "effect" | "defaultOpen" | "showBadge" | "itemMode" | "itemBg" | "itemText" | "title" | "subtitle" | "message" | "ctaLabel" | "avatar"> & { ctaHref: string; items: FxItem[] };
export type Brand = { logo: string; footerHtml: string; copyright: string };
export type ShopData = { brand: Brand; social: Social | null; hotline: Hotline | null; site: Site; categories: Category[]; products: Product[]; slides: Slide[]; policies: Record<string, { title: string; html: string }> };
export type Post = (typeof postsJson)[number];
export const posts: Post[] = [...postsJson].sort((a, b) => b.date.localeCompare(a.date));
export const img = (n: string) => `/images/${n}-minh-hoa.webp`;

export function meta(title: string, description: string, path: string, image = "/images/og-thiet-bi-y-te.jpg", index = true): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image], locale: "vi_VN", type: "website", siteName: site.displayName },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export type Hotline = {
  effect: "none" | "pulse" | "shake" | "bounce" | "glow" | "shine" | "ring" | "roll"; enabled: boolean; template: 1 | 2 | 3; bgIcon: string; bgHotline: string; textColor: string; image: string; title: string;
  desktop: Social["desktop"]; mobile: Social["desktop"]; phones: { display: string; tel: string }[];
};
