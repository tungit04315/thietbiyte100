import type { MetadataRoute } from "next";
import { categories, policies, posts, products, siteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/gioi-thieu/", "/san-pham/", "/khach-mua-si/", "/tin-tuc/", "/lien-he/",
    ...categories.map((c) => `/danh-muc/${c.slug}/`),
    ...products.filter((p) => !p.demo).map((p) => `/san-pham/${p.slug}/`),
    ...posts.map((p) => `/tin-tuc/${p.slug}/`),
    ...Object.entries(policies).filter(([, p]) => p.body.length).map(([s]) => `/chinh-sach/${s}/`)];
  return paths.map((p) => ({ url: siteUrl + p }));
}
