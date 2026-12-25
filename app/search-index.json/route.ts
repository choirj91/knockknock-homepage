import { getAllCases } from "@/lib/cases";
import type { SearchEntry } from "@/lib/search";

export const dynamic = "force-static";

export function GET() {
  const entries: SearchEntry[] = getAllCases().map((c) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    category: c.category,
    when: c.when,
    topics: [...c.topics.tech, ...c.topics.maker, ...c.topics.field],
    keywords: [c.name, ...c.tags],
  }));
  return Response.json(entries);
}
