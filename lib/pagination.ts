/** Divisible by two and three, so the last row of the card grid is full. */
export const CASES_PER_PAGE = 30;

/** Neighbours of the current page that always get a link. */
const WINDOW = 2;
/** Every fifth page also gets a link, so any page is two links from any other. */
const JUMP = 5;

export interface PageSlice<T> {
  items: T[];
  page: number;
  pageCount: number;
}

export function pageCountOf(total: number): number {
  return Math.max(1, Math.ceil(total / CASES_PER_PAGE));
}

export function slicePage<T>(all: T[], page: number): PageSlice<T> {
  const start = (page - 1) * CASES_PER_PAGE;
  return {
    items: all.slice(start, start + CASES_PER_PAGE),
    page,
    pageCount: pageCountOf(all.length),
  };
}

/** Page numbers after the first; page one lives at the list address itself. */
export function laterPages(total: number): string[] {
  return Array.from({ length: pageCountOf(total) - 1 }, (_, i) => String(i + 2));
}

export function pageHref(base: string, page: number): string {
  return page === 1 ? base : `${base}page/${page}/`;
}

/** Ascending page numbers to show; a gap in the numbers means some are hidden. */
export function visiblePages(page: number, pageCount: number): number[] {
  return Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (n) =>
      n === 1 ||
      n === pageCount ||
      n % JUMP === 0 ||
      Math.abs(n - page) <= WINDOW,
  );
}
