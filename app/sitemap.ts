import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllCases } from "@/lib/cases";

export const dynamic = "force-static";

const SITE_URL = "https://knockknock.company";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/cases/`, changeFrequency: "weekly", priority: 0.9 },
    ...getAllCases().map((c) => ({
      url: `${SITE_URL}/cases/${c.slug}/`,
      lastModified: new Date(c.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
