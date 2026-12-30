// Lớp truy cập dữ liệu: khi nối CMS/database, chỉ cần thay phần thân các hàm ở đây.
import type { Metadata } from "next";
import siteJson from "@/content/site.json";
import categoriesJson from "@/content/categories.json";
import productsJson from "@/content/products.json";
import postsJson from "@/content/posts.json";
import policiesJson from "@/content/policies.json";

export const site = { ...siteJson, displayName: siteJson.name || siteJson.namePlaceholder };
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export type Category = (typeof categoriesJson)[number];
export type Product = (typeof productsJson)[number];
export type Post = (typeof postsJson)[number];
export const categories: Category[] = categoriesJson.filter((c) => c.visible).sort((a, b) => a.order - b.order);
export const products: Product[] = productsJson.filter((p) => categories.some((c) => c.slug === p.category));
export const posts: Post[] = [...postsJson].sort((a, b) => b.date.localeCompare(a.date));
export const policies = policiesJson as Record<string, { title: string; body: string[] }>;
export const hasDemo = products.some((p) => p.demo);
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
