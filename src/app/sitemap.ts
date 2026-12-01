import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["", "/catalog", "/solutions", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  return [
    ...pages,
    ...categories.map((c) => ({ url: `${base}/catalog/${c.slug}` })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}` })),
  ];
}
