import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import { formatDate } from "@/lib/blog";
import { categoryHref } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { formatMonth, getAllCases, getCase } from "@/lib/cases";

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
      images: [{ url: `/cases/${slug}/og.jpg`, width: 1200, height: 675 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const article = getCase(slug);
  if (!article) notFound();

  const others = getAllCases().filter((c) => c.slug !== slug);
  const related = [
    ...others.filter((c) => c.category === article.category),
    ...others.filter((c) => c.category !== article.category),
  ].slice(0, RELATED_COUNT);

  const publisher = { "@type": "Organization", name: "낰낰컴퍼니", url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    image: `${SITE_URL}/cases/${slug}/og.jpg`,
    datePublished: article.date,
    dateModified: article.date,
    author: publisher,
    publisher,
    mainEntityOfPage: `${SITE_URL}/cases/${slug}/`,
  };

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
            <time dateTime={article.date}>{formatDate(article.date)}</time> 작성,
            읽는 데 {article.readingMinutes}분
          </p>
          {article.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-periwinkle/25 px-2.5 py-1 text-xs font-medium text-navy/80"
                >
                  {t}
                </li>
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
            로 알려 주세요. 확인하고 고치겠습니다.
          </p>
        </article>

        {related.length > 0 && (
          <section className="border-t border-navy/10 bg-white">
            <div className="mx-auto max-w-6xl px-5 py-14">
              <h2 className="text-2xl font-extrabold tracking-tight">
                다른 사례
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
