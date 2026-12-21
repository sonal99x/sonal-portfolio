import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://sonalfernando.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-21");
  return [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/experience`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
