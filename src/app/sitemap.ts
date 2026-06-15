import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/insights";

const SITE = "https://solucent.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/pricing", "/resources", "/insights", "/about", "/growth-now"].map((r) => ({
    url: `${SITE}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: r === "" ? 1 : 0.8,
  }));
  const articles = ARTICLES.map((a) => ({
    url: `${SITE}/insights/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
