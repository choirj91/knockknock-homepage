import { pageHref, visiblePages } from "@/lib/pagination";

interface Props {
  /** Address of the first page, e.g. "/cases/" */
  base: string;
  page: number;
  pageCount: number;
  /** Name of the list, read out by screen readers */
  label: string;
}

const box =
  "grid h-11 min-w-11 place-items-center rounded px-2 text-[15px] font-semibold";
const link = `${box} bg-white ring-1 ring-navy/15 transition hover:ring-violet`;

export default function Pagination({ base, page, pageCount, label }: Props) {
  if (pageCount === 1) return null;
  const numbers = visiblePages(page, pageCount);

  return (
    <nav aria-label={`${label} 쪽 이동`} className="mt-14">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {page > 1 && (
          <li>
            <a href={pageHref(base, page - 1)} rel="prev" className={`${link} px-4`}>
              이전
            </a>
          </li>
        )}
        {numbers.map((n, i) => (
          <li key={n} className="flex items-center gap-2">
            {i > 0 && n - numbers[i - 1] > 1 && (
              <span aria-hidden className="text-navy/60">
                …
              </span>
            )}
            {n === page ? (
              <span
                aria-current="page"
                aria-label={`${n}쪽, 지금 보는 쪽`}
                className={`${box} bg-navy text-mist`}
              >
                {n}
              </span>
            ) : (
              <a href={pageHref(base, n)} aria-label={`${n}쪽`} className={link}>
                {n}
              </a>
            )}
          </li>
        ))}
        {page < pageCount && (
          <li>
            <a href={pageHref(base, page + 1)} rel="next" className={`${link} px-4`}>
              다음
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}
