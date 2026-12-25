import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import { getActiveCategories, getAllCases } from "@/lib/cases";
import { MIN_INDEXED_CASES } from "@/lib/categories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getActiveCategories().map(({ slug }) => ({ slug }));
}

function load(slug: string) {
  const category = getActiveCategories().find((c) => c.slug === slug);
  if (!category) return null;
  return {
    category,
    cases: getAllCases().filter((c) => c.category === category.name),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  return {
    title: `${found.category.name} 사례`,
    description: found.category.description,
    alternates: { canonical: `/category/${slug}/` },
    // A list of one or two cards repeats the home page, so keep it out of search.
    robots: { index: found.cases.length >= MIN_INDEXED_CASES, follow: true },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();

  return (
    <>
      <Header current={`/category/${slug}/`} />
      <main className="mx-auto max-w-[1200px] px-5 py-10 sm:py-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {found.category.name}
        </h1>
        <p className="mt-3 leading-relaxed text-navy/70">
          {found.category.description}
        </p>
        <ul className="mt-9 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {found.cases.map((item) => (
            <li key={item.slug}>
              <CaseCard item={item} heading="h2" />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
