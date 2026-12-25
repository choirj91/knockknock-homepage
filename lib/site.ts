export const SITE_URL = "https://knockknock.company";
export const SITE_NAME = "낰낰뉴스";
export const SITE_TAGLINE = "AI와 기술로 문제를 푼 사람들";
export const SITE_DESCRIPTION =
  "AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기를 싣습니다. 무엇이 불편했고, 어떻게 만들었고, 무엇을 얻었는지 원문을 확인해 정리합니다.";
export const COMPANY_NAME = "낰낰컴퍼니";
export const CONTACT_EMAIL = "admin@knockknock.company";

/** Pages that set their own openGraph replace the root one, so they spread this. */
export const sharedOpenGraph = {
  type: "website",
  locale: "ko_KR",
  siteName: SITE_NAME,
} as const;
