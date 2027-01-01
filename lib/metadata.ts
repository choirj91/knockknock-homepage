import type { Metadata } from "next";
import { SITE_URL, sharedOpenGraph } from "@/lib/site";

interface PageInfo {
  title: string;
  description: string;
  /** Address from the root, with both slashes */
  path: string;
  /** Kept out of search engines when false */
  index?: boolean;
}

/** Title, description, canonical and share tags for a page that is not an article. */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: PageInfo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title, description, url: `${SITE_URL}${path}` },
    // Only set when needed: a page value replaces the whole robots rule in app/layout.tsx.
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
