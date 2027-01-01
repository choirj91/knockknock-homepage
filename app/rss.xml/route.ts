import { getAllPosts } from "@/lib/blog";
import { getAllCases } from "@/lib/cases";
import { SITE_DESCRIPTION, SITE_LANGUAGE, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** The sitemap lists everything; the feed carries only the newest articles. */
const ITEM_COUNT = 100;

const escapeXml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** RSS needs a time of day; we only record the day, so it is midnight in Korea. */
function toRssDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const names = new Date(Date.UTC(year, month - 1, day)).toUTCString();
  return names.replace("GMT", "+0900");
}

export function GET() {
  const entries = [
    ...getAllCases().map((c) => ({ ...c, path: `/cases/${c.slug}/` })),
    ...getAllPosts().map((p) => ({ ...p, path: `/blog/${p.slug}/` })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, ITEM_COUNT);

  const items = entries.map(({ title, summary, category, date, path }) =>
    [
      "<item>",
      `<title>${escapeXml(title)}</title>`,
      `<link>${SITE_URL}${path}</link>`,
      `<guid isPermaLink="true">${SITE_URL}${path}</guid>`,
      `<description>${escapeXml(summary)}</description>`,
      `<category>${escapeXml(category)}</category>`,
      `<pubDate>${toRssDate(date)}</pubDate>`,
      "</item>",
    ].join("\n"),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(SITE_NAME)}</title>`,
    `<link>${SITE_URL}/</link>`,
    `<description>${escapeXml(SITE_DESCRIPTION)}</description>`,
    `<language>${SITE_LANGUAGE}</language>`,
    `<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
