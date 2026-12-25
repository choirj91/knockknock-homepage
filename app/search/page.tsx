import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchResults from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "사례 검색",
  description: "문제, 기술, 만든 사람으로 사례를 찾습니다.",
  alternates: { canonical: "/search/" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-[55vh] max-w-3xl px-5 py-10 sm:py-12">
        <SearchResults />
      </main>
      <Footer />
    </>
  );
}
