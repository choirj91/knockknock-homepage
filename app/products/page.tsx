import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "낰낰컴퍼니 제품",
  description:
    "낰낰컴퍼니가 만든 제품입니다. 앱 출시 테스터를 구하는 테스터 매치와 준비 중인 맥 앱을 소개합니다.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <Header current="/products/" />
      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          낰낰컴퍼니 제품
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-navy/70">
          일상과 일터의 불편함을 줄이려고 직접 만든 제품입니다.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} heading="h2" />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
