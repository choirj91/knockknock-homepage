import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import { getAllCases } from "@/lib/cases";
import { SITE_NAME } from "@/lib/site";

const description =
  "AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기입니다. 무엇이 불편했고, 어떻게 만들었고, 무엇을 얻었는지 원문을 확인해 정리합니다.";

export const metadata: Metadata = {
  title: "AI·기술 활용 사례",
  description,
  alternates: { canonical: "/cases/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
    url: "https://knockknock.company/cases/",
    title: "AI·기술 활용 사례",
    description,
  },
};

export default function CasesIndex() {
  const cases = getAllCases();

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-navy/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              AI·기술 활용 사례
            </h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-navy/70">
              {description}
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-14">
          {cases.length === 0 ? (
            <p className="text-navy/60">첫 글을 준비하고 있습니다.</p>
          ) : (
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((item) => (
                <li key={item.slug}>
                  <CaseCard item={item} heading="h2" />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
