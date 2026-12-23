import type { MetadataRoute } from "next";
import { articles, projects, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = [
    "/", "/chinh-sach-bao-mat",
    ...projects.filter((item) => !item.sample).map((item) => `/du-an/${item.slug}`),
    ...services.map((item) => `/dich-vu/${item.slug}`),
    ...articles.map((item) => `/tin-tuc/${item.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
