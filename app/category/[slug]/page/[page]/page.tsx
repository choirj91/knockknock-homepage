import type { Metadata } from "next";
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";
import { getActiveCategories, getAllCases } from "@/lib/cases";
import { laterPages } from "@/lib/pagination";

type Props = { params: Promise<{ slug: string; page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const cases = getAllCases();
  return getActiveCategories().flatMap(({ name, slug }) =>
    laterPages(cases.filter((c) => c.category === name).length).map((page) => ({
      slug,
      page,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  return categoryMetadata({ slug, page: Number(page) });
}

export default async function LaterCategoryPage({ params }: Props) {
  const { slug, page } = await params;
  return <CategoryPage slug={slug} page={Number(page)} />;
}
