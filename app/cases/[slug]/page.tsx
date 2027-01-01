import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import JsonLd from "@/components/JsonLd";
import { formatDate } from "@/lib/blog";
import { categoryHref } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { formatMonth, getAllCases, getCase } from "@/lib/cases";
import { neighborCases, relatedCases } from "@/lib/related";
import { articleNode, breadcrumbNode, sourcesOf } from "@/lib/structured-data";

const RELATED_COUNT = 3;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getCase(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/cases/${slug}/` },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "ko_KR",
      title: article.title,
      description: article.summary,
      url: `${SITE_URL}/cases/${slug}/`,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      images: [{ url: `/cases/${slug}/og.jpg`, width: 1200, height: 675 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const article = getCase(slug);
  if (!article) notFound();

  const all = getAllCases();
  const related = relatedCases(article, all, RELATED_COUNT);
  const { newer, older } = neighborCases(article, all);

  return (
    <>
      <Header current={categoryHref(article.category)} isDetail />
      <main>
        <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
          <p className="text-sm font-semibold text-navy/70">
            <a
              href={categoryHref(article.category)}
              className="underline-offset-4 hover:underline"
            >
              {article.category}
            </a>
            , {formatMonth(article.when)} 사례
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-balance break-keep sm:text-[2.6rem]">
            {article.title}
          </h1>
          <p className="mt-5 text-sm text-navy/60">
            낰낰컴퍼니,{" "}
            <time dateTime={article.date}>{formatDate(article.date)}</time> 작성,{" "}
            {article.updated && (
              <>
                <time dateTime={article.updated}>
                  {formatDate(article.updated)}
                </time>{" "}
                고침,{" "}
              </>
            )}
            읽는 데 {article.readingMinutes}분
          </p>
          {article.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5 text-xs font-medium text-navy/80 *:rounded-full *:bg-periwinkle/25 *:px-2.5 *:py-1">
              {article.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <div
            className="prose prose-case mt-10"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />
          <p className="mt-12 border-t border-navy/10 pt-6 text-sm leading-relaxed text-navy/65">
            틀린 내용을 발견하셨다면{" "}
            <a
              href="mailto:admin@knockknock.company"
              className="font-medium text-navy underline underline-offset-4"
            >
              admin@knockknock.company
            </a>
            로 알려 주세요. 확인하고 고치겠습니다. 사례를 확인하는 방법과 AI를
            쓰는 범위는{" "}
            <a
              href="/editorial/"
              className="font-medium text-navy underline underline-offset-4"
            >
              편집 원칙
            </a>
            에 적었습니다.
          </p>
          {(newer || older) && (
            <nav
              aria-label={`${article.category} 사례 이어 보기`}
              className="mt-8 grid gap-4 sm:grid-cols-2 *:rounded-lg *:bg-white *:p-4 *:font-semibold *:leading-snug *:break-keep *:ring-1 *:ring-navy/10 *:transition *:hover:ring-violet"
            >
              {[
                { label: `${article.category}, 앞 사례`, item: newer },
                { label: `${article.category}, 다음 사례`, item: older },
              ].map(
                ({ label, item }) =>
                  item && (
                    <a key={label} href={`/cases/${item.slug}/`}>
                      <span className="mb-1 block text-[13px] font-normal text-navy/70">
                        {label}
                      </span>
                      {item.title}
                    </a>
                  ),
              )}
            </nav>
          )}
        </article>

        {related.length > 0 && (
          <section className="border-t border-navy/10 bg-white">
            <div className="mx-auto max-w-6xl px-5 py-14">
              <h2 className="text-2xl font-extrabold tracking-tight">
                비슷한 사례
              </h2>
              <ul className="mt-8 grid gap-8 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <CaseCard item={item} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <JsonLd
        nodes={[
          articleNode({
            type: "Article",
            title: article.title,
            summary: article.summary,
            path: `/cases/${slug}/`,
            published: article.date,
            modified: article.updated ?? article.date,
            section: article.category,
            keywords: article.tags,
            image: `/cases/${slug}/og.jpg`,
            sources: sourcesOf(article.html),
          }),
          breadcrumbNode([
            { name: "홈", path: "/" },
            { name: article.category, path: categoryHref(article.category) },
            { name: article.title },
          ]),
        ]}
      />
    </>
  );
}
