import type { Metadata } from "next";
import CasesPage, { casesMetadata } from "@/components/CasesPage";
import { getAllCases } from "@/lib/cases";
import { laterPages } from "@/lib/pagination";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return laterPages(getAllCases().length).map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return casesMetadata(Number((await params).page));
}

export default async function LaterCasesPage({ params }: Props) {
  return <CasesPage page={Number((await params).page)} />;
}
