import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { categoryHref } from "@/lib/categories";
import { coverUrl, formatMonth, thumbUrl, type CaseMeta } from "@/lib/cases";

const caseHref = (item: CaseMeta) => `/cases/${item.slug}/`;

interface BoxProps {
  id?: string;
  title: string;
  more?: { href: string; label: string };
  className?: string;
  children: ReactNode;
}

export function Box({ id, title, more, className = "", children }: BoxProps) {
  return (
    <section id={id} className={`rounded-md bg-white p-[18px] ${className}`}>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-[17px] font-bold tracking-tight">{title}</h2>
        {more && (
          <a
            href={more.href}
            aria-label={more.label}
            className="shrink-0 text-[13px] text-navy/75 underline-offset-4 hover:underline"
          >
            더 보기
          </a>
        )}
      </div>
      {children}
    </section>
  );
}

export function LeadStory({ item }: { item: CaseMeta }) {
  return (
    <article>
      <a href={caseHref(item)} className="group block">
        <img
          src={coverUrl(item.slug)}
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="aspect-video w-full rounded object-cover"
        />
        <span className="mt-1.5 block text-xs text-navy/75">AI로 만든 연출 이미지</span>
        <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight break-keep underline-offset-4 group-hover:underline">
          {item.title}
        </h1>
      </a>
      <p className="mt-2 leading-relaxed break-keep text-navy/85">{item.summary}</p>
    </article>
  );
}

export function StoryList({ items }: { items: CaseMeta[] }) {
  return (
    <ul className="divide-y divide-navy/10">
      {items.map((item) => (
        <li key={item.slug} className="py-2.5 first:pt-0 last:pb-0">
          <a
            href={caseHref(item)}
            className="block leading-normal break-keep underline-offset-4 hover:underline"
          >
            {item.title}
          </a>
          <span className="text-[13px] text-navy/75">
            {item.category}, {formatMonth(item.when)} 사례
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CategoryBox({ name, items }: { name: string; items: CaseMeta[] }) {
  const [first, ...rest] = items;
  return (
    <Box title={name} more={{ href: categoryHref(name), label: `${name} 더 보기` }}>
      <a
        href={caseHref(first)}
        className="group grid grid-cols-[116px_1fr] items-center gap-3.5"
      >
        <img
          src={thumbUrl(first.slug)}
          alt=""
          width={400}
          height={320}
          loading="lazy"
          decoding="async"
          className="aspect-[5/4] w-full rounded object-cover"
        />
        <h3 className="font-bold leading-snug break-keep underline-offset-4 group-hover:underline">
          {first.title}
        </h3>
      </a>
      {rest.length === 0 ? (
        <p className="mt-3 border-t border-navy/10 pt-3 text-sm leading-relaxed break-keep text-navy/80">
          {first.summary}
        </p>
      ) : (
        <ul className="mt-3">
          {rest.map((item) => (
            <li key={item.slug} className="border-t border-navy/10 py-2.5 last:pb-0">
              <a
                href={caseHref(item)}
                className="block leading-normal break-keep underline-offset-4 hover:underline"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
}

export function FastestList({ items }: { items: CaseMeta[] }) {
  return (
    <>
      <ol>
        {items.map((item, i) => (
          <li
            key={item.slug}
            className="grid grid-cols-[22px_1fr_auto] items-baseline gap-2 py-2"
          >
            <span aria-hidden className="font-extrabold text-[#4c5aa6]">
              {i + 1}
            </span>
            <a href={caseHref(item)} className="underline-offset-4 hover:underline">
              {item.name}
            </a>
            <b className="whitespace-nowrap text-sm">{item.built?.label}</b>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-[13px] leading-relaxed text-navy/75">
        첫 버전을 만드는 데 걸린 시간입니다.
      </p>
    </>
  );
}

export function InsightList({ items }: { items: CaseMeta[] }) {
  return (
    <ul className="divide-y divide-navy/10">
      {items.map((item) => (
        <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
          <a href={caseHref(item)} className="group block">
            <span className="block leading-relaxed break-keep underline-offset-4 group-hover:underline">
              {item.insight}
            </span>
            <span className="mt-1 block text-[13px] text-navy/75">{item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProductRow({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {products.map((p) => (
        <li key={p.slug} className="grid grid-cols-[44px_1fr] gap-3">
          <span
            aria-hidden
            className="grid h-11 place-items-center rounded-[10px] bg-navy font-extrabold text-mist"
          >
            {p.monogram}
          </span>
          <div>
            <h3 className="font-bold">
              {p.name}
              {!p.url && (
                <span className="ml-1.5 text-[13px] font-medium text-navy/75">
                  준비 중
                </span>
              )}
            </h3>
            <p className="mt-0.5 text-sm leading-relaxed break-keep text-navy/85">
              {p.tagline}
            </p>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="text-sm font-bold text-[#4c5aa6] underline-offset-4 hover:underline"
              >
                사이트 열기
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

interface TopicColumnProps {
  title: string;
  topics: { name: string; count: number }[];
}

export function TopicColumn({ title, topics }: TopicColumnProps) {
  return (
    <div>
      <h3 className="mb-2 border-b-2 border-navy pb-1.5 text-[15px] font-bold">
        {title}
      </h3>
      <ul>
        {topics.map((t) => (
          <li key={t.name}>
            <a
              href={`/search/?topic=${encodeURIComponent(t.name)}`}
              className="flex justify-between py-1 text-sm underline-offset-4 hover:underline"
            >
              {t.name}
              <span className="text-navy/75">{t.count}편</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
