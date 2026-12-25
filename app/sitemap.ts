import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getActiveCategories, getAllCases } from "@/lib/cases";
import { MIN_INDEXED_CASES } from "@/lib/categories";

export const dynamic = "force-static";

const SITE_URL = "https://knockknock.company";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const cases = getAllCases();
  const indexedCategories = getActiveCategories().filter(
    ({ name }) =>
      cases.filter((c) => c.category === name).length >= MIN_INDEXED_CASES,
  );

  return [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/blog/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/cases/`, changeFrequency: "weekly", priority: 0.9 },
    ...cases.map((c) => ({
      url: `${SITE_URL}/cases/${c.slug}/`,
      lastModified: new Date(c.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...indexedCategories.map(({ slug }) => ({
      url: `${SITE_URL}/category/${slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...["about", "products", "editorial"].map((path) => ({
      url: `${SITE_URL}/${path}/`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
