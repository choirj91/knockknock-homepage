import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getActiveCategories, getAllCases, getCase } from "@/lib/cases";
import { categoryHref, MIN_INDEXED_CASES } from "@/lib/categories";
import { SITE_URL } from "@/lib/site";
import { imagesOf } from "@/lib/structured-data";

export const dynamic = "force-static";

const latest = (items: { date: string; updated?: string }[]) =>
  items.map((i) => i.updated ?? i.date).sort().at(-1);

/**
 * `lastModified` is the day an article was published or corrected, and for a
 * list the day its newest article changed. Pages without a recorded date leave
 * it out. Later list pages are reached through links, so they are not listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const cases = getAllCases();
  const categories = getActiveCategories()
    .map(({ name }) => ({ name, items: cases.filter((c) => c.category === name) }))
    .filter(({ items }) => items.length >= MIN_INDEXED_CASES);

  return [
    { url: `${SITE_URL}/`, lastModified: latest([...cases, ...posts]) },
    { url: `${SITE_URL}/cases/`, lastModified: latest(cases) },
    { url: `${SITE_URL}/blog/`, lastModified: latest(posts) },
    ...categories.map(({ name, items }) => ({
      url: `${SITE_URL}${categoryHref(name)}`,
      lastModified: latest(items),
    })),
    ...cases.map((c) => ({
      url: `${SITE_URL}/cases/${c.slug}/`,
      lastModified: c.updated ?? c.date,
      images: imagesOf(getCase(c.slug)?.html ?? "").map((src) => `${SITE_URL}${src}`),
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}/`,
      lastModified: p.date,
    })),
    ...["about", "products", "editorial", "privacy"].map((path) => ({
      url: `${SITE_URL}/${path}/`,
    })),
  ];
}
