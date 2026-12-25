export interface Category {
  /** Exact value used in the `category` front matter */
  name: string;
  slug: string;
  description: string;
}

/** Order here is the order of the menu tabs and of the boxes on the home page. */
export const categories: Category[] = [
  {
    name: "문제해결",
    slug: "solve",
    description: "눈앞의 불편을 직접 만든 도구로 푼 사람들의 이야기입니다.",
  },
  {
    name: "공공·의료",
    slug: "public",
    description: "관공서와 병원에서 일하는 사람들이 바꾼 일하는 방식입니다.",
  },
  {
    name: "1인 개발",
    slug: "solo",
    description: "혼자 만들어 많은 사람이 쓰게 된 서비스와 게임입니다.",
  },
  {
    name: "창업",
    slug: "startup",
    description: "작은 팀이 이용자를 만나며 제품을 고쳐 간 과정입니다.",
  },
  {
    name: "교육",
    slug: "education",
    description: "배우고 가르치는 방법을 바꾼 사례입니다.",
  },
  {
    name: "일터",
    slug: "work",
    description: "직장인이 매일 하던 일을 줄이거나 바꾼 사례입니다.",
  },
];

export function categoryByName(name: string): Category {
  const found = categories.find((c) => c.name === name);
  if (!found) throw new Error(`lib/categories.ts 에 없는 분야입니다: '${name}'`);
  return found;
}

export function categoryHref(name: string): string {
  return `/category/${categoryByName(name).slug}/`;
}

/** Category lists shorter than this are left out of search engines and the sitemap. */
export const MIN_INDEXED_CASES = 3;
