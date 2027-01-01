import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { toIsoDate } from "@/lib/blog";
import { categories, categoryByName, type Category } from "@/lib/categories";

const CASES_DIR = path.join(process.cwd(), "content/cases");
const CASE_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

export interface CaseMeta {
  slug: string;
  title: string;
  summary: string;
  /** Day the article was published here, YYYY-MM-DD */
  date: string;
  /** Day the article was last corrected, when it differs from `date` */
  updated?: string;
  /** Month the story itself happened, YYYY-MM */
  when: string;
  category: string;
  tags: string[];
  /** Short name for narrow lists */
  name: string;
  topics: Record<TopicKind, string[]>;
  /** Time to the first working version, only when the sources state it */
  built: { label: string; days: number } | null;
  /** Shown as the lead story on the home page */
  featured: boolean;
  /** First sentence of the insight section */
  insight: string | null;
}

export type TopicKind = "tech" | "maker" | "field";

export interface CaseArticle extends CaseMeta {
  html: string;
  readingMinutes: number;
}

function stringList(value: unknown, key: string, file: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    throw new Error(`content/cases/${file}: ${key} 는 [값, 값] 배열이어야 합니다`);
  }
  return value.map(String);
}

function parseBuilt(value: unknown, file: string): CaseMeta["built"] {
  if (value === undefined) return null;
  const { label, days } = (value ?? {}) as { label?: unknown; days?: unknown };
  if (typeof label !== "string" || typeof days !== "number") {
    throw new Error(`content/cases/${file}: built 는 { label, days } 여야 합니다`);
  }
  return { label, days };
}

function firstInsight(body: string): string | null {
  const bold = body.match(/## 이 사례에서 얻은 인사이트\s+\*\*([^*]+)\*\*/);
  return bold ? (bold[1].match(/^.*?[.?!](?=\s|$)/)?.[0] ?? bold[1]) : null;
}

function parse(file: string): { meta: CaseMeta; body: string } {
  const { data, content } = matter(
    fs.readFileSync(path.join(CASES_DIR, file), "utf8"),
  );

  for (const key of ["title", "summary", "date", "when", "category", "name"] as const) {
    if (!data[key]) throw new Error(`content/cases/${file}: '${key}' 누락`);
  }
  const when = String(data.when);
  if (!CASE_MONTH.test(when)) {
    throw new Error(`content/cases/${file}: when 은 "YYYY-MM" 이어야 합니다`);
  }

  categoryByName(String(data.category));

  return {
    meta: {
      slug: file.replace(/\.md$/, ""),
      title: String(data.title),
      summary: String(data.summary),
      date: toIsoDate(data.date),
      updated: data.updated ? toIsoDate(data.updated) : undefined,
      when,
      category: String(data.category),
      tags: stringList(data.tags, "tags", file),
      name: String(data.name),
      topics: {
        tech: stringList(data.tech, "tech", file),
        maker: stringList(data.maker, "maker", file),
        field: stringList(data.field, "field", file),
      },
      built: parseBuilt(data.built, file),
      featured: data.featured === true,
      insight: firstInsight(content),
    },
    body: content,
  };
}

function files(): string[] {
  if (!fs.existsSync(CASES_DIR)) return [];
  return fs.readdirSync(CASES_DIR).filter((f) => f.endsWith(".md"));
}

/**
 * CommonMark 는 `**제목**입니다` 처럼 굵은 글씨 뒤에 한글이 바로 붙으면
 * 별표를 그대로 남긴다. 코드 블록 밖에서만 먼저 바꿔 둔다.
 */
function boldBeforeKorean(markdown: string): string {
  return markdown
    .split(/(```[\s\S]*?```)/)
    .map((part, i) =>
      i % 2 ? part : part.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>"),
    )
    .join("");
}

/** 그림과 바로 아래 기울임 설명을 figure 로 묶고, 표는 좁은 화면에서 옆으로 밀리게 한다. */
function toArticleHtml(markdown: string): string {
  return marked
    .parse(boldBeforeKorean(markdown), { async: false })
    .replace(
      /<p><img src="([^"]+)" alt="([^"]*)">\s*<em>([\s\S]*?)<\/em><\/p>/g,
      (_, src, alt, caption) =>
        `<figure><a href="${src}"><img src="${src}" alt="${alt}" width="1600" height="900" loading="lazy" decoding="async"><span class="sr-only">그림 크게 보기</span></a><figcaption>${caption}</figcaption></figure>`,
    )
    // The first figure is the cover, visible on load, so it must not be lazy.
    .replace('loading="lazy"', 'fetchpriority="high"')
    .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http');
}

/** Newest story first; same month falls back to the slug so builds are stable. */
export function getAllCases(): CaseMeta[] {
  return files()
    .map((f) => parse(f).meta)
    .sort(
      (a, b) =>
        b.when.localeCompare(a.when) ||
        b.date.localeCompare(a.date) ||
        a.slug.localeCompare(b.slug),
    );
}

export function getCase(slug: string): CaseArticle | null {
  const file = `${slug}.md`;
  if (!files().includes(file)) return null;

  const { meta, body } = parse(file);
  return {
    ...meta,
    html: toArticleHtml(body),
    // 한국어 기준 분당 약 500자
    readingMinutes: Math.max(1, Math.round(body.replace(/\s/g, "").length / 500)),
  };
}

export function getActiveCategories(): Category[] {
  const used = new Set(getAllCases().map((c) => c.category));
  return categories.filter((c) => used.has(c.name));
}

/** Topic values with the number of articles, most used first. */
export function countTopics(kind: TopicKind): { name: string; count: number }[] {
  const names = getAllCases().flatMap((c) => c.topics[kind]);
  return [...new Set(names)]
    .map((name) => ({ name, count: names.filter((n) => n === name).length }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ko"));
}

export function thumbUrl(slug: string): string {
  return `/cases/${slug}/thumb.webp`;
}

export function coverUrl(slug: string): string {
  return `/cases/${slug}/hero.avif`;
}

export function formatMonth(when: string): string {
  const [y, m] = when.split("-");
  return `${y}년 ${Number(m)}월`;
}
