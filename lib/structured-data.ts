import {
  SITE_ALTERNATE_NAME,
  SITE_DESCRIPTION,
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const CONTEXT = "https://schema.org";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Publisher and author of every article. The author page is the company page. */
const organizationRef = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/about/`,
};

export interface Source {
  name: string;
  url: string;
}

interface ArticleInfo {
  type: "Article" | "BlogPosting";
  title: string;
  summary: string;
  path: string;
  published: string;
  modified: string;
  section: string;
  keywords: string[];
  image?: string;
  sources: Source[];
}

/** Home page only: Google reads the site name from here. */
export function homeJsonLd() {
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: [SITE_ALTERNATE_NAME, new URL(SITE_URL).hostname],
        url: `${SITE_URL}/`,
        description: SITE_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/brand/logo.png`,
        publishingPrinciples: `${SITE_URL}/editorial/`,
      },
    ],
  };
}

export function articleJsonLd(article: ArticleInfo) {
  const url = `${SITE_URL}${article.path}`;
  return {
    "@context": CONTEXT,
    "@type": article.type,
    headline: article.title,
    description: article.summary,
    ...(article.image && { image: `${SITE_URL}${article.image}` }),
    datePublished: article.published,
    dateModified: article.modified,
    inLanguage: SITE_LANGUAGE,
    articleSection: article.section,
    keywords: article.keywords,
    author: organizationRef,
    publisher: organizationRef,
    publishingPrinciples: `${SITE_URL}/editorial/`,
    mainEntityOfPage: url,
    ...(article.sources.length > 0 && {
      citation: article.sources.map((s) => ({
        "@type": "CreativeWork",
        name: s.name,
        url: s.url,
      })),
    }),
  };
}

/** The last step is the page itself, so it carries no address. */
export function breadcrumbJsonLd(steps: { name: string; path?: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: steps.map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      ...(path && { item: `${SITE_URL}${path}` }),
    })),
  };
}

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

/** Links in the "출처" section of a rendered article, in order, without repeats. */
export function sourcesOf(html: string): Source[] {
  const section = html.split(/<h2[^>]*>출처<\/h2>/)[1] ?? "";
  const links = [...section.matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  const byUrl = new Map(
    links.map(([, url, name]) => [plainText(url), plainText(name)] as const),
  );
  return [...byUrl].map(([url, name]) => ({ url, name }));
}

/** Addresses of the images shown in a rendered article. */
export function imagesOf(html: string): string[] {
  return [...html.matchAll(/<img src="(\/[^"]+)"/g)].map(([, src]) => src);
}
