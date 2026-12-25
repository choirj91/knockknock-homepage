import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { toIsoDate } from "@/lib/blog";

const CASES_DIR = path.join(process.cwd(), "content/cases");
const CASE_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

export interface CaseMeta {
  slug: string;
  title: string;
  summary: string;
  /** Day the article was published here, YYYY-MM-DD */
  date: string;
  /** Month the story itself happened, YYYY-MM */
  when: string;
  category: string;
  tags: string[];
}

export interface CaseArticle extends CaseMeta {
  html: string;
  readingMinutes: number;
}

function parse(file: string): { meta: CaseMeta; body: string } {
  const { data, content } = matter(
    fs.readFileSync(path.join(CASES_DIR, file), "utf8"),
  );

  for (const key of ["title", "summary", "date", "when", "category"] as const) {
    if (!data[key]) throw new Error(`content/cases/${file}: '${key}' 누락`);
  }
  const when = String(data.when);
  if (!CASE_MONTH.test(when)) {
    throw new Error(`content/cases/${file}: when 은 "YYYY-MM" 이어야 합니다`);
  }

  return {
    meta: {
      slug: file.replace(/\.md$/, ""),
      title: String(data.title),
      summary: String(data.summary),
      date: toIsoDate(data.date),
      when,
      category: String(data.category),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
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

export function coverUrl(slug: string): string {
  return `/cases/${slug}/hero.webp`;
}

export function formatMonth(when: string): string {
  const [y, m] = when.split("-");
  return `${y}년 ${Number(m)}월`;
}
