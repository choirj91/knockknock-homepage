#!/usr/bin/env node
/**
 * 빌드 결과(out/)를 검색 엔진처럼 읽어 확인한다. 문제가 있으면 실패로 끝난다.
 *   pnpm build && pnpm check:seo
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const SITE = "https://knockknock.company";
const OUT = path.resolve(process.argv[2] ?? "out");
const MAX_BYTES = 250 * 1000 * 1000;
const MAX_FILES = 15_000;
const MAX_DEPTH = 4;
/** Shown only for missing addresses, so it has no address or share tags of its own. */
const ERROR_PAGES = ["/404.html", "/404/"];
/** Search engine ownership files are not pages. */
const OWNERSHIP_FILE = /^(google|naver)[0-9a-f]+\.html$/;

const problems = [];
const expect = (ok, message) => ok || problems.push(message);

const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => path.join(f.parentPath ?? f.path, f.name));
const bytes = files.reduce((sum, f) => sum + statSync(f).size, 0);

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const attr = (tag, name) => {
  const found = tag?.match(new RegExp(`\\s${name}="([^"]*)"`));
  return found ? decode(found[1]) : undefined;
};

function readPage(file) {
  const html = readFileSync(file, "utf8");
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const tags = (name) => visible.match(new RegExp(`<${name}\\s[^>]*>`, "g")) ?? [];
  const meta = (key) =>
    attr(tags("meta").find((t) => t.includes(`="${key}"`)), "content");
  const ids = [...visible.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  return {
    url: `/${path.relative(OUT, file)}`.replace(/index\.html$/, ""),
    size: Buffer.byteLength(html),
    zipped: gzipSync(html).length,
    title: decode(visible.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
    description: meta("description"),
    robots: meta("robots") ?? "",
    og: ["title", "description", "url", "image", "type"].map((k) => [k, meta(`og:${k}`)]),
    canonicals: tags("link")
      .filter((t) => t.includes('rel="canonical"'))
      .map((t) => attr(t, "href")),
    headings: [...visible.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1])),
    links: tags("a").map((t) => attr(t, "href")).filter(Boolean),
    images: tags("img").map((t) => attr(t, "src")).filter(Boolean),
    ids: new Set(ids),
    jsonLd: [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map((m) => m[1]),
  };
}

const pages = new Map(
  files
    .filter((f) => f.endsWith(".html") && !OWNERSHIP_FILE.test(path.basename(f)))
    .map(readPage)
    .map((p) => [p.url, p]),
);
const isArticle = (url) => /^\/cases\/(?!page\/)[^/]+\/$/.test(url);
const articles = [...pages.keys()].filter(isArticle);
const toLocal = (href, from) => {
  const url = new URL(href, `${SITE}${from}`);
  return url.origin === SITE ? url : null;
};
const fileExists = (pathname) =>
  existsSync(path.join(OUT, decodeURIComponent(pathname)));

const titles = new Map();
let citations = 0;
for (const page of pages.values()) {
  const { url } = page;
  for (const href of page.links) {
    const target = toLocal(href, url);
    if (!target) continue;
    const found = pages.get(target.pathname);
    expect(found || (/\.\w+$/.test(target.pathname) && fileExists(target.pathname)),
      `${url}: 깨진 링크 ${href}`);
    const id = decodeURIComponent(target.hash.slice(1));
    expect(!found || !id || found.ids.has(id), `${url}: 없는 위치 ${href}`);
  }
  for (const src of page.images) {
    const target = toLocal(src, url);
    expect(!target || fileExists(target.pathname), `${url}: 없는 그림 ${src}`);
  }

  const nodes = page.jsonLd.flatMap((text) => {
    try {
      const data = JSON.parse(text);
      return data["@graph"] ?? [data];
    } catch {
      problems.push(`${url}: JSON-LD 를 읽을 수 없음`);
      return [];
    }
  });
  expect(page.title && page.description, `${url}: title 또는 description 없음`);
  expect(page.headings.filter((h) => h === 1).length === 1 || url === "/search/",
    `${url}: h1 개수`);
  expect(page.headings.every((h, i) => i === 0 || h <= page.headings[i - 1] + 1),
    `${url}: 제목 단계를 건너뜀`);
  if (ERROR_PAGES.includes(url)) continue;

  expect(page.canonicals.length === 1 && page.canonicals[0] === `${SITE}${url}`,
    `${url}: canonical ${page.canonicals}`);
  for (const [key, value] of page.og) expect(value, `${url}: og:${key} 없음`);
  const image = toLocal(page.og.find(([k]) => k === "image")[1] ?? "", url);
  expect(image && fileExists(image.pathname), `${url}: og:image 파일 없음`);
  if (!page.robots.includes("noindex")) {
    expect(page.robots.includes("max-image-preview:large"), `${url}: robots ${page.robots}`);
    expect(!titles.has(page.title), `${url}: ${titles.get(page.title)} 와 같은 title`);
    titles.set(page.title, url);
  }

  const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList");
  for (const step of crumbs?.itemListElement ?? []) {
    expect(step.name && (!step.item || pages.has(new URL(step.item).pathname)),
      `${url}: BreadcrumbList ${step.name}`);
  }
  if (!isArticle(url)) continue;
  const article = nodes.find((n) => n["@type"] === "Article");
  expect(article && crumbs, `${url}: Article 또는 BreadcrumbList 없음`);
  if (!article) continue;
  expect(page.title.startsWith(article.headline), `${url}: headline 이 title 과 다름`);
  expect(fileExists(new URL(article.image).pathname), `${url}: Article 그림 없음`);
  expect(article.datePublished <= article.dateModified, `${url}: 고친 날이 올린 날보다 빠름`);
  expect(article.citation?.length > 0, `${url}: citation 없음`);
  for (const source of article.citation ?? []) {
    citations += 1;
    expect(source.name && page.links.includes(source.url),
      `${url}: 본문에 없는 출처 ${source.url}`);
  }
}

/** Fewest clicks from the home page to every page. */
const depth = new Map([["/", 0]]);
for (const url of depth.keys()) {
  for (const href of pages.get(url).links) {
    const next = toLocal(href, url)?.pathname;
    if (pages.has(next) && !depth.has(next)) depth.set(next, depth.get(url) + 1);
  }
}
const inLinks = new Map(articles.map((url) => [url, 0]));
for (const from of articles) {
  for (const to of new Set(pages.get(from).links)) {
    if (to !== from && inLinks.has(to)) inLinks.set(to, inLinks.get(to) + 1);
  }
}
const depthCount = {};
for (const url of pages.keys()) {
  if (ERROR_PAGES.includes(url)) continue;
  expect(depth.has(url) || pages.get(url).robots.includes("noindex"),
    `${url}: 링크로 닿지 않음`);
}
for (const url of articles) {
  const clicks = depth.get(url);
  expect(clicks <= MAX_DEPTH, `${url}: 첫 화면에서 ${clicks}번`);
  expect(inLinks.get(url) > 0, `${url}: 다른 글에서 오는 링크 없음`);
  depthCount[clicks] = (depthCount[clicks] ?? 0) + 1;
}

const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const sitemapImages = [...sitemap.matchAll(/<image:loc>([^<]+)</g)].map((m) => new URL(m[1]).pathname);
expect(new Set(listed).size === listed.length, "sitemap: 겹치는 주소");
for (const url of listed) {
  expect(pages.has(url) && !pages.get(url).robots.includes("noindex"), `sitemap: ${url}`);
}
for (const url of articles) expect(listed.includes(url), `sitemap 에 없는 글: ${url}`);
for (const src of sitemapImages) expect(fileExists(src), `sitemap: 없는 그림 ${src}`);

const rss = readFileSync(path.join(OUT, "rss.xml"), "utf8");
const feed = [...rss.matchAll(/<item>[\s\S]*?<link>([^<]+)</g)].map((m) => new URL(m[1]).pathname);
expect(feed.length > 0, "RSS 가 비어 있음");
for (const url of feed) expect(pages.has(url), `RSS: 없는 주소 ${url}`);

expect(bytes <= MAX_BYTES, `전체 크기 ${bytes}`);
expect(files.length <= MAX_FILES, `파일 수 ${files.length}`);

const mean = (list) => Math.round(list.reduce((a, b) => a + b, 0) / list.length);
const articlePages = articles.map((url) => pages.get(url));
const inCounts = [...inLinks.values()].sort((a, b) => a - b);
console.log({
  files: files.length,
  megabytes: bytes / 1e6,
  pages: pages.size,
  articles: articles.length,
  articleDepth: depthCount,
  articleLinksIn: {
    min: inCounts[0],
    median: inCounts[Math.floor(inCounts.length / 2)],
    max: inCounts.at(-1),
  },
  articleHtmlBytes: mean(articlePages.map((p) => p.size)),
  articleZippedBytes: mean(articlePages.map((p) => p.zipped)),
  listZippedBytes: pages.get("/cases/").zipped,
  citations,
  sitemap: { urls: listed.length, images: sitemapImages.length },
  rss: feed.length,
});
if (problems.length > 0) {
  console.error(problems.slice(0, 50).join("\n"));
  console.error(`문제 ${problems.length}개`);
  process.exitCode = 1;
}
