export const SITE_URL = "https://knockknock.company";
export const SITE_NAME = "낰낰컴퍼니";
export const SITE_ALTERNATE_NAME = "Knock Knock Company";
export const SITE_LANGUAGE = "ko";
export const SITE_TAGLINE = "똑똑, 문제를 두드린 사람들";
export const SITE_DESCRIPTION =
  "AI와 새 기술로 실제 문제를 푼 사람과 작은 팀의 이야기를 싣습니다. 무엇이 불편했고, 어떻게 만들었고, 무엇을 얻었는지 원문을 확인해 정리합니다.";
export const CONTACT_EMAIL = "admin@knockknock.company";

/** Pages that set their own openGraph replace the root one, so they spread this. */
export const sharedOpenGraph = {
  type: "website" as const,
  locale: "ko_KR",
  siteName: SITE_NAME,
  images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: SITE_NAME }],
};
