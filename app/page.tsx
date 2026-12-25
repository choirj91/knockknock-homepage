import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseCard from "@/components/CaseCard";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { getAllPosts, formatDate } from "@/lib/blog";
import { getAllCases } from "@/lib/cases";

const HOME_CASE_COUNT = 6;

const values = [
  {
    number: "01",
    title: "불편함을 찾습니다",
    description:
      "일상 속에서 사람들이 당연하게 참고 있는 불편함을 발견하는 것에서 시작합니다.",
  },
  {
    number: "02",
    title: "편리함으로 바꿉니다",
    description:
      "발견한 불편함을 소프트웨어의 힘으로 누구나 쓸 수 있는 편리함으로 바꿉니다.",
  },
  {
    number: "03",
    title: "똑똑, 문을 두드립니다",
    description:
      "완성된 제품으로 사람들의 일상에 노크합니다. 문이 열리면 삶이 한 뼘 더 편해집니다.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p
        className={`mt-3 max-w-lg leading-relaxed text-navy/60 ${center ? "mx-auto" : ""}`}
      >
        {description}
      </p>
    </div>
  );
}

/** Concentric knock-ripple ornament */
function KnockRipple({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="200" cy="200" r="60" stroke="#7886C7" strokeWidth="1.5" opacity="0.9" />
      <circle cx="200" cy="200" r="105" stroke="#7886C7" strokeWidth="1.5" opacity="0.6" />
      <circle cx="200" cy="200" r="150" stroke="#A9B5DF" strokeWidth="1.5" opacity="0.5" />
      <circle cx="200" cy="200" r="195" stroke="#A9B5DF" strokeWidth="1.5" opacity="0.35" />
      <circle cx="200" cy="200" r="14" fill="#2D336B" />
    </svg>
  );
}

export default function Home() {
  const posts = getAllPosts();
  const cases = getAllCases().slice(0, HOME_CASE_COUNT);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* dot grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#A9B5DF_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-mist/40 via-mist/85 to-mist"
          />
          <KnockRipple className="pointer-events-none absolute -right-24 top-1/2 hidden w-[480px] -translate-y-1/2 lg:block" />

          <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-36">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet">
                Knock Knock Company
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-7xl">
                똑똑,
                <br />
                <span className="text-violet">똑똑한 회사</span>
              </h1>
              <p className="mt-7 max-w-md text-base leading-relaxed text-navy/60 sm:text-lg">
                사람들의 삶을 편리하게 만드는 것이 우리의 목표입니다. 일상의
                모든 불편함을 편리함으로 바꿉니다.
              </p>
              <div className="mt-10 flex gap-3">
                <a
                  href="#products"
                  className="rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-mist shadow-lg shadow-navy/20 transition hover:bg-violet"
                >
                  제품 둘러보기
                </a>
                <a
                  href="#contact"
                  className="rounded-xl border border-navy/15 bg-white/70 px-6 py-3.5 text-sm font-semibold transition hover:border-violet hover:text-violet"
                >
                  문의하기
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Cases */}
        {cases.length > 0 && (
          <section id="cases" className="scroll-mt-16 border-y border-navy/10 bg-white">
            <div className="mx-auto max-w-6xl px-5 py-20">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                AI·기술 활용 사례
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-navy/65">
                AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기입니다.
                무엇을 어떻게 바꿨고 무엇을 얻었는지 정리합니다.
              </p>
              <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {cases.map((item) => (
                  <li key={item.slug}>
                    <CaseCard item={item} />
                  </li>
                ))}
              </ul>
              <a
                href="/cases/"
                className="mt-10 inline-block text-sm font-semibold underline decoration-violet underline-offset-4 transition hover:text-violet"
              >
                사례 전체 보기
              </a>
            </div>
          </section>
        )}

        {/* Products */}
        <section id="products" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <SectionHeading
              eyebrow="Products"
              title="제품"
              description="낰낰컴퍼니가 만든 제품들입니다. 하나씩 늘려가고 있습니다."
            />
            <div
              className={`mt-12 grid gap-6 ${products.length > 1 ? "sm:grid-cols-2" : "max-w-xl"}`}
            >
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-navy/50">
              다음 제품을 준비하고 있습니다. 제휴나 제안이 있다면{" "}
              <a
                href="mailto:admin@knockknock.company"
                className="text-violet underline underline-offset-4"
              >
                admin@knockknock.company
              </a>
              로 알려주세요.
            </p>
          </div>
        </section>

        {/* Notes */}
        <section id="notes" className="scroll-mt-16 border-t border-navy/10">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <SectionHeading
              eyebrow="Notes"
              title="불편함 노트"
              description="제품이 되기 전의 기록입니다. 사람들이 참고 지나가는 불편함을 찾아 크기를 재고, 기존 해법이 어디서 멈췄는지 짚습니다."
            />
            {posts.length === 0 ? (
              <p className="mt-10 text-navy/50">첫 글을 준비하고 있습니다.</p>
            ) : (
              <ul className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
                {posts.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <a href={`/blog/${p.slug}/`} className="group block py-6">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="rounded-full bg-periwinkle/30 px-2.5 py-1 font-semibold text-navy/80">
                          {p.category}
                        </span>
                        <time dateTime={p.date} className="text-navy/45">
                          {formatDate(p.date)}
                        </time>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight transition group-hover:text-violet">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/60">
                        {p.summary}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <a
              href="/blog/"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-violet transition hover:gap-2.5 hover:text-navy"
            >
              노트 전체 보기
              <span aria-hidden>&rarr;</span>
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-16 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <SectionHeading
              eyebrow="How we work"
              title="우리가 일하는 방식"
              description="낰낰(Knock Knock)이라는 이름처럼, 우리는 불편함이 있는 곳의 문을 두드립니다."
              center
            />
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-3">
              {values.map((v) => (
                <div key={v.number} className="bg-white p-8">
                  <p className="text-sm font-bold tracking-widest text-periwinkle">
                    {v.number}
                  </p>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/60">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center text-mist sm:px-12 sm:py-20">
              <KnockRipple className="pointer-events-none absolute -left-40 -top-40 w-[420px] opacity-40" />
              <KnockRipple className="pointer-events-none absolute -bottom-48 -right-32 w-[420px] opacity-40" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-periwinkle">
                  Contact
                </p>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  똑똑, 문 열어주세요
                </h2>
                <p className="mx-auto mt-4 max-w-md leading-relaxed text-mist/70">
                  제품 문의, 제휴 제안, 그리고 여러분이 겪는 불편함까지 —
                  무엇이든 편하게 두드려 주세요.
                </p>
                <a
                  href="mailto:admin@knockknock.company"
                  className="mt-9 inline-block rounded-xl bg-mist px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-periwinkle"
                >
                  admin@knockknock.company
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
