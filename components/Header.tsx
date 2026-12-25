import Logo from "./Logo";

const navItems = [
  { href: "/#products", label: "제품" },
  { href: "/cases/", label: "AI 활용 사례" },
  { href: "/blog/", label: "불편함 노트" },
  { href: "/#about", label: "회사 소개" },
  { href: "/#contact", label: "문의" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/5 bg-mist/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 pt-3 pb-1 sm:h-16 sm:flex-nowrap sm:py-0">
        <a href="/" className="flex items-center gap-3">
          <Logo />
          <span className="text-[17px] font-extrabold tracking-tight">
            낰낰컴퍼니
          </span>
        </a>
        <nav className="-mx-2 flex w-full items-center justify-between whitespace-nowrap sm:mx-0 sm:w-auto sm:gap-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-2 text-[13px] font-medium sm:px-3 sm:text-sm text-navy/60 transition hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
