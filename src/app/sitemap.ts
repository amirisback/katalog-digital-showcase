import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import { CATALOG_PRODUCTS } from "@/lib/catalog-data";

const staticRoutes = ["", "/katalog", "/estimasi", "/cara-order"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/katalog" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/katalog" ? 0.9 : 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map(
    (product) => ({
      url: `${seoConfig.siteUrl}/katalog/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  return [...staticEntries, ...productEntries];
}
