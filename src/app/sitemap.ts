import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: brand.seo.siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
