import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { categories } from "@/lib/categories";
import { tools } from "@/lib/tools";
import { AC_MODELS, AIR_PURIFIER_MODELS, DEHUMIDIFIER_MODELS, FRIDGE_MODELS, HEATER_MODELS, WASHER_MODELS } from "@/lib/models";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date("2026-12-17"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/tools`, lastModified: new Date("2026-12-17"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/subsidy-2026`, lastModified: new Date("2026-12-22"), changeFrequency: "weekly", priority: 0.9 },
  ];

  const topicPages = categories.map((c) => ({
    url: `${base}/topics/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogPages = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: new Date(a.updatedAt ?? a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const toolPages = tools.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    lastModified: new Date(
        t.slug === "ac-not-cooling-check"
          ? "2026-12-30"
          : t.slug === "ac-brand-matrix"
            ? "2026-12-08"
            : "2026-11-29",
      ),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const modelPages = [
    { url: `${base}/models`, lastModified: new Date("2026-12-30"), changeFrequency: "weekly" as const, priority: 0.9 },
    ...[...AC_MODELS, ...FRIDGE_MODELS, ...WASHER_MODELS, ...DEHUMIDIFIER_MODELS, ...AIR_PURIFIER_MODELS, ...HEATER_MODELS].map((m) => ({
      url: `${base}/models/${m.slug}`,
      lastModified: new Date(m.priceCheckedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return [...staticPages, ...topicPages, ...blogPages, ...toolPages, ...modelPages];
}
