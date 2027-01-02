import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const links = [
  { href: "/about/", label: "회사 소개" },
  { href: "/products/", label: "제품" },
  { href: "/cases/", label: "전체 사례" },
  { href: "/editorial/", label: "편집 원칙" },
  { href: "/editorial/#corrections", label: "정정 요청" },
  { href: "/privacy/", label: "개인정보처리방침" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-sm leading-relaxed text-mist/85">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-10 gap-y-5 px-5 py-9">
        <div>
          <p className="font-bold text-mist">{SITE_NAME} (Knock Knock Company)</p>
          <p>사업자등록번호 441-20-02677</p>
          <p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <nav aria-label="회사 정보">
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
