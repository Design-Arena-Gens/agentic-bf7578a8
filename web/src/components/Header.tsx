import Link from "next/link";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-6 z-50">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-slate-950/80 px-6 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.45)] backdrop-blur">
        <Link
          href="#hero"
          className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-100 transition hover:text-sky-200"
        >
          AR
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/70 transition hover:text-sky-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="mailto:alex@riveracode.dev"
          className="hidden rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-200 transition hover:bg-sky-400/20 md:block"
        >
          Hire Me
        </Link>
      </nav>
    </header>
  );
}
