export type ProductStatus = "live" | "beta" | "coming-soon";

export interface Product {
  /** URL-safe identifier */
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  url?: string;
  status: ProductStatus;
  tags: string[];
  /** Tailwind gradient classes for the card cover */
  cover: string;
  /** Short monogram rendered on the card cover */
  monogram: string;
  stats?: { label: string; value: string }[];
  /** Related reading hosted on the product site */
  links?: { label: string; url: string }[];
}

export const products: Product[] = [
  {
    slug: "tester-match",
    name: "테스터 매치",
    nameEn: "Tester Match",
    tagline: "Google Play 비공개 테스트, 품앗이로 해결",
    description:
      "Google Play 출시 요건인 '테스터 12명 · 14일 연속 테스트'를 같은 처지의 인디 안드로이드 개발자끼리 서로 테스터가 되어주는 품앗이로 해결하는 무료 매칭 플랫폼입니다.",
    url: "https://tester-match.knockknock.company",
    status: "live",
    tags: ["Google Play", "인디 개발자", "무료"],
    cover: "from-violet to-navy",
    monogram: "TM",
    stats: [
      { label: "사용자", value: "1,000+" },
      { label: "등록 앱", value: "950+" },
      { label: "활성 매칭", value: "150+" },
    ],
    links: [
      {
        label: "서비스 소개",
        url: "https://tester-match.knockknock.company/about",
      },
      {
        label: "출시 가이드",
        url: "https://tester-match.knockknock.company/guide",
      },
      {
        label: "운영 지표",
        url: "https://tester-match.knockknock.company/stats",
      },
    ],
  },
  {
    slug: "mac-storage-clean",
    name: "Mac Storage Clean",
    nameEn: "Mac Storage Clean",
    tagline: "한 번에 맥 저장공간 정리",
    description:
      "큰 파일, 중복 파일, 개발 도구가 남긴 캐시를 찾아 한 번에 정리하는 macOS 앱입니다. 기술 지식이 없어도 쓸 수 있게 만들었습니다.",
    status: "coming-soon",
    tags: ["macOS", "저장공간", "정리"],
    cover: "from-navy to-violet",
    monogram: "SC",
  },
  {
    slug: "knockly",
    name: "Knockly",
    nameEn: "Knockly",
    tagline: "알림을 마우스 커서 바로 옆에",
    description:
      "모든 앱의 알림을 마우스 커서 바로 옆에 띄워 주는 macOS 메뉴바 앱입니다. 리마인더, 집중 타이머, 빠른 메모까지 커서 한곳에서 처리합니다.",
    status: "coming-soon",
    tags: ["macOS", "메뉴바", "알림"],
    cover: "from-periwinkle to-violet",
    monogram: "KL",
  },
];
