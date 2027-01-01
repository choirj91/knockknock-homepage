import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import JsonLd from "@/components/JsonLd";
import Pagination from "@/components/Pagination";
import { getActiveCategories, getAllCases } from "@/lib/cases";
import { categoryHref, MIN_INDEXED_CASES } from "@/lib/categories";
import { pageMetadata } from "@/lib/metadata";
import { pageHref, slicePage } from "@/lib/pagination";
import { breadcrumbJsonLd } from "@/lib/structured-data";

interface Props {
  slug: string;
  page: number;
}

function load(slug: string) {
  const category = getActiveCategories().find((c) => c.slug === slug);
  if (!category) return null;
  return {
    category,
    cases: getAllCases().filter((c) => c.category === category.name),
  };
}

export function categoryMetadata({ slug, page }: Props): Metadata {
  const found = load(slug);
  if (!found) return {};
  const title = `${found.category.name} 사례`;
  return pageMetadata({
    title: page === 1 ? title : `${title}, ${page}쪽`,
    description: found.category.description,
    path: pageHref(categoryHref(found.category.name), page),
    // A list of one or two cards repeats the home page, so keep it out of search.
    index: found.cases.length >= MIN_INDEXED_CASES,
  });
}

/** One page of a category, shared by /category/<slug>/ and its later pages. */
export default function CategoryPage({ slug, page }: Props) {
  const found = load(slug);
  if (!found) notFound();
  const { category, cases } = found;
  const { items, pageCount } = slicePage(cases, page);
  if (items.length === 0) notFound();
  const base = categoryHref(category.name);

  return (
    <>
      <Header current={base} isDetail={page > 1} />
      <main className="mx-auto max-w-[1200px] px-5 py-10 sm:py-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 leading-relaxed text-navy/70">{category.description}</p>
        <p className="mt-2 text-sm text-navy/70">
          모두 {cases.length}편
          {pageCount > 1 && `, ${pageCount}쪽 가운데 ${page}쪽`}
        </p>
        <ul className="mt-9 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <CaseCard item={item} heading="h2" />
            </li>
          ))}
        </ul>
        <Pagination
          base={base}
          page={page}
          pageCount={pageCount}
          label={`${category.name} 사례`}
        />
      </main>
      <Footer />
      <JsonLd
        data={breadcrumbJsonLd([{ name: "홈", path: "/" }, { name: category.name }])}
      />
    </>
  );
}
