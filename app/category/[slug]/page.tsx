import type { Metadata } from "next";
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";
import { getActiveCategories } from "@/lib/cases";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getActiveCategories().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMetadata({ slug: (await params).slug, page: 1 });
}

export default async function CategoryIndex({ params }: Props) {
  return <CategoryPage slug={(await params).slug} page={1} />;
}
