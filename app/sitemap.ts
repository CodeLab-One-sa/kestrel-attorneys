import { MetadataRoute } from "next";
import { PRACTICE_AREAS, SITE_URL } from "@/lib/content";
import { ARTICLES } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, freq: "monthly" | "yearly" = "monthly") => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: freq, priority });
  return [
    page("", 1),
    page("/practice-areas", 0.9),
    ...PRACTICE_AREAS.map((p) => page(`/practice-areas/${p.slug}`, 0.8)),
    page("/our-people", 0.7),
    page("/fees", 0.8),
    page("/book", 0.9),
    page("/insights", 0.7),
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/insights/${a.slug}`, lastModified: new Date(a.published), changeFrequency: "yearly" as const, priority: 0.6 })),
    page("/privacy", 0.2, "yearly"),
    page("/disclaimer", 0.2, "yearly"),
  ];
}
