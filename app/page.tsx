import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Box,
  CategoryBox,
  FastestList,
  InsightList,
  LeadStory,
  ProductRow,
  StoryList,
  TopicColumn,
} from "@/components/Portal";
import { products } from "@/data/products";
import { getAllPosts } from "@/lib/blog";
import { countTopics, getActiveCategories, getAllCases } from "@/lib/cases";
import { COMPANY_NAME, SITE_NAME, SITE_URL, sharedOpenGraph } from "@/lib/site";

const NEW_COUNT = 5;
const FASTEST_COUNT = 6;
const INSIGHT_COUNT = 3;
const NOTE_COUNT = 4;
const BOX_COUNT = 4;
const TOPIC_COUNT = 6;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@type": "Organization", name: COMPANY_NAME, url: `${SITE_URL}/` },
};

export default function Home() {
  const cases = getAllCases();
  const lead = cases.find((c) => c.featured) ?? cases[0];
  const others = cases.filter((c) => c !== lead);
  const fastest = cases
    .filter((c) => c.built)
    .sort((a, b) => (a.built?.days ?? 0) - (b.built?.days ?? 0))
    .slice(0, FASTEST_COUNT);
  // Insights come from stories the "new" list does not already show.
  const insights = others
    .slice(NEW_COUNT)
    .filter((c) => c.insight)
    .slice(0, INSIGHT_COUNT);
  const boxes = getActiveCategories()
    .map(({ name }) => ({
      name,
      items: others.filter((c) => c.category === name).slice(0, BOX_COUNT),
    }))
    .filter((b) => b.items.length > 0);

  return (
    <div className="bg-[#eceff8] text-[15px]">
      <Header current="/" />
      <main className="mx-auto grid max-w-[1200px] items-start gap-4 px-5 py-[18px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid gap-4">
          <section className="grid gap-x-[22px] gap-y-6 rounded-md bg-white p-[18px] md:grid-cols-[1.25fr_1fr]">
            <LeadStory item={lead} />
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-[17px] font-bold tracking-tight">
                  새로 올라온 사례
                </h2>
                <a
                  href="/cases/"
                  className="text-[13px] text-navy/75 underline-offset-4 hover:underline"
                >
                  전체 보기
                </a>
              </div>
              <StoryList items={others.slice(0, NEW_COUNT)} />
            </div>
          </section>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {boxes.map((b) => (
              <CategoryBox key={b.name} name={b.name} items={b.items} />
            ))}
          </div>
        </div>

        <aside className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          {fastest.length > 0 && (
            <Box title="가장 빨리 만든 사례">
              <FastestList items={fastest} />
            </Box>
          )}
          {insights.length > 0 && (
            <Box title="편집자가 뽑은 인사이트">
              <InsightList items={insights} />
            </Box>
          )}
          <Box title="불편함 노트" more={{ href: "/blog/", label: "불편함 노트 더 보기" }}>
            <ul className="divide-y divide-navy/10">
              {getAllPosts()
                .slice(0, NOTE_COUNT)
                .map((p) => (
                  <li key={p.slug} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={`/blog/${p.slug}/`}
                      className="block leading-normal break-keep underline-offset-4 hover:underline"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
            </ul>
          </Box>
        </aside>

        <Box
          id="products"
          title={`${COMPANY_NAME} 제품`}
          more={{ href: "/products/", label: "제품 더 보기" }}
          className="lg:col-span-2"
        >
          <ProductRow products={products} />
        </Box>
        <Box title="주제별로 찾기" className="lg:col-span-2">
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-3">
            <TopicColumn
              title="쓴 기술"
              topics={countTopics("tech").slice(0, TOPIC_COUNT)}
            />
            <TopicColumn
              title="만든 사람"
              topics={countTopics("maker").slice(0, TOPIC_COUNT)}
            />
            <TopicColumn
              title="분야"
              topics={countTopics("field").slice(0, TOPIC_COUNT)}
            />
          </div>
        </Box>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
