import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/products`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/wholesale`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SITE.url}/products/${product.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
