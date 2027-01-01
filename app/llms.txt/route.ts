import { getActiveCategories } from "@/lib/cases";
import { SITE_ALTERNATE_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Follows https://llmstxt.org. Google Search does not read this file. */
export function GET() {
  const lines = [
    `# ${SITE_NAME} (${SITE_ALTERNATE_NAME})`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "글은 AI의 도움으로 조사하고 씁니다. 사례마다 글 맨 아래에 출처를 적고, 우리 의견은 ‘이 사례에서 얻은 인사이트’ 항목에 따로 모읍니다.",
    "",
    "## 사례",
    "",
    `- [전체 사례](${SITE_URL}/cases/): 사례가 일어난 달의 최신순 목록`,
    ...getActiveCategories().map(
      (c) => `- [${c.name}](${SITE_URL}/category/${c.slug}/): ${c.description}`,
    ),
    `- [불편함 노트](${SITE_URL}/blog/): 일상에 남은 불편함을 조사한 글`,
    "",
    "## 안내",
    "",
    `- [편집 원칙](${SITE_URL}/editorial/): 사례를 고르고 확인하는 기준, AI를 쓰는 범위, 정정 요청`,
    `- [회사 소개](${SITE_URL}/about/)`,
    `- [사이트맵](${SITE_URL}/sitemap.xml): 모든 글의 주소와 날짜`,
    `- [RSS](${SITE_URL}/rss.xml): 최근 글`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
