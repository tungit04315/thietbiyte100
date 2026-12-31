import type { MetadataRoute } from "next";
import { posts, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, policies, products } = await getShopData();
  const paths = ["/", "/gioi-thieu/", "/san-pham/", "/khach-mua-si/", "/tin-tuc/", "/lien-he/",
    ...categories.map((c) => `/danh-muc/${c.slug}/`),
    ...products.filter((p) => !p.demo).map((p) => `/san-pham/${p.slug}/`),
    ...posts.map((p) => `/tin-tuc/${p.slug}/`),
    ...Object.entries(policies).filter(([, p]) => p.html).map(([s]) => `/chinh-sach/${s}/`)];
  return paths.map((p) => ({ url: siteUrl + p }));
}
