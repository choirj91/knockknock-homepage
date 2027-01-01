import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import Pagination from "@/components/Pagination";
import { getAllCases } from "@/lib/cases";
import { pageMetadata } from "@/lib/metadata";
import { pageHref, slicePage } from "@/lib/pagination";

const BASE = "/cases/";
const TITLE = "AI·기술 활용 사례";
const DESCRIPTION =
  "AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기입니다. 무엇이 불편했고, 어떻게 만들었고, 무엇을 얻었는지 원문을 확인해 정리합니다.";

export function casesMetadata(page: number): Metadata {
  return pageMetadata({
    title: page === 1 ? TITLE : `${TITLE}, ${page}쪽`,
    description: DESCRIPTION,
    path: pageHref(BASE, page),
  });
}

/** One page of the full list, shared by /cases/ and /cases/page/<n>/. */
export default function CasesPage({ page }: { page: number }) {
  const all = getAllCases();
  const { items, pageCount } = slicePage(all, page);
  if (items.length === 0) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-navy/10">
          <div
            className={`mx-auto max-w-6xl px-5 ${page === 1 ? "py-16 sm:py-20" : "py-10 sm:py-12"}`}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {TITLE}
            </h1>
            {page === 1 && (
              <p className="mt-5 max-w-2xl leading-relaxed text-navy/70">
                {DESCRIPTION}
              </p>
            )}
            <p className="mt-4 text-sm text-navy/70">
              모두 {all.length}편, {pageCount}쪽 가운데 {page}쪽
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-14">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.slug}>
                <CaseCard item={item} heading="h2" />
              </li>
            ))}
          </ul>
          <Pagination base={BASE} page={page} pageCount={pageCount} label={TITLE} />
        </section>
      </main>
      <Footer />
    </>
  );
}
