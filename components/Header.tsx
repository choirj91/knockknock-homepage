import Logo from "./Logo";
import { getActiveCategories } from "@/lib/cases";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

interface Props {
  /** href of the tab to mark as the current section */
  current?: string;
  /** The page sits inside that section rather than being its list page */
  isDetail?: boolean;
}

export default function Header({ current, isDetail = false }: Props) {
  const tabs = [
    { href: "/", label: "홈" },
    ...getActiveCategories().map((c) => ({
      href: `/category/${c.slug}/`,
      label: c.name,
    })),
    { href: "/blog/", label: "불편함 노트" },
    { href: "/products/", label: "제품" },
    { href: "/about/", label: "회사 소개" },
  ];

  return (
    <header>
      <div className="bg-navy text-mist">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-7 gap-y-3 px-5 py-3">
          <a href="/" className="flex items-center gap-2.5">
            <Logo size={36} tile="rgba(247, 248, 252, 0.14)" />
            <span className="flex flex-col lg:flex-row lg:items-baseline lg:gap-3">
              <span className="text-[22px] font-extrabold leading-tight tracking-tight">
                {SITE_NAME}
              </span>
              <span className="text-[13px] text-mist/85">{SITE_TAGLINE}</span>
            </span>
          </a>
          <form
            action="/search/"
            role="search"
            className="flex w-full overflow-hidden rounded bg-white text-navy focus-within:ring-2 focus-within:ring-periwinkle sm:w-[460px]"
          >
            <input
              type="search"
              name="q"
              required
              aria-label="사례 검색"
              placeholder="문제, 기술, 만든 사람 검색"
              className="min-w-0 flex-1 px-3.5 py-2.5 text-base outline-none placeholder:text-navy/65 sm:text-[15px]"
            />
            <button
              type="submit"
              className="bg-periwinkle px-4 text-[15px] font-bold transition hover:bg-mist focus-visible:-outline-offset-3 focus-visible:outline-navy"
            >
              검색
            </button>
          </form>
        </div>
      </div>
      <nav aria-label="주요 메뉴" className="border-b border-navy/15 bg-white">
        {/* Link styles sit on the list: every page repeats this menu twice, as markup and as data. */}
        <ul className="mx-auto flex max-w-[1200px] gap-x-6 overflow-x-auto whitespace-nowrap px-5 text-[15px] font-semibold [&_a]:block [&_a]:border-b-[3px] [&_a]:border-transparent [&_a]:pb-2.5 [&_a]:pt-3 [&_a]:transition [&_a:focus-visible]:-outline-offset-3 [&_a:hover]:border-periwinkle [&_a[aria-current]]:border-navy">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <a
                href={tab.href}
                aria-current={
                  tab.href !== current ? undefined : isDetail ? "true" : "page"
                }
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
