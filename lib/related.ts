import type { CaseMeta } from "@/lib/cases";

/** Same category only breaks ties between articles that share equally rare labels. */
const SAME_CATEGORY_SCORE = 0.5;

function labels(item: CaseMeta): string[] {
  const { tech, maker, field } = item.topics;
  return [...new Set([...item.tags, ...tech, ...maker, ...field])];
}

/**
 * Articles that share the most labels with this one. A label used by few
 * articles says more about the subject than a common one such as "웹".
 */
export function relatedCases(
  item: CaseMeta,
  all: CaseMeta[],
  count: number,
): CaseMeta[] {
  const uses = new Map<string, number>();
  for (const label of all.flatMap(labels)) {
    uses.set(label, (uses.get(label) ?? 0) + 1);
  }
  const own = new Set(labels(item));
  const score = (other: CaseMeta) =>
    labels(other)
      .filter((label) => own.has(label))
      .reduce((sum, label) => sum + Math.log(all.length / (uses.get(label) ?? 1)), 0) +
    (other.category === item.category ? SAME_CATEGORY_SCORE : 0);

  return all
    .filter((other) => other.slug !== item.slug)
    .map((other) => ({ other, score: score(other) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ other }) => other);
}

/** The articles just before and after this one in its category list. */
export function neighborCases(
  item: CaseMeta,
  all: CaseMeta[],
): { newer?: CaseMeta; older?: CaseMeta } {
  const list = all.filter((c) => c.category === item.category);
  const index = list.findIndex((c) => c.slug === item.slug);
  return { newer: list[index - 1], older: list[index + 1] };
}
