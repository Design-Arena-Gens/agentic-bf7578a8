import Link from "next/link";
import { heroContent, highlights } from "@/data/content";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-8 py-20 shadow-[0_0_60px_rgba(15,23,42,0.45)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%)]" />
      <div className="relative grid gap-12 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-sky-200/80">
            Frontend Developer · 3 Years
          </span>
          <h1 className="text-balance text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            {heroContent.name}
          </h1>
          <p className="text-lg font-medium text-sky-100/80 sm:text-xl">
            {heroContent.title}
          </p>
          <p className="max-w-2xl text-pretty text-base text-slate-200/80 sm:text-lg">
            {heroContent.tagline}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={heroContent.ctaPrimary.href}
              className="inline-flex items-center gap-2 rounded-full bg-sky-400/90 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/40 transition hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            >
              {heroContent.ctaPrimary.label}
            </Link>
            <Link
              href={heroContent.ctaSecondary.href}
              className="inline-flex items-center gap-2 rounded-full border border-slate-500/50 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            >
              {heroContent.ctaSecondary.label}
            </Link>
          </div>
        </div>
        <div className="relative mt-4 flex flex-col justify-center gap-5 rounded-2xl border border-white/5 bg-white/3 p-6 backdrop-blur">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-200/70">
            Highlights
          </span>
          <ul className="flex flex-col gap-4 text-sm text-slate-100/90">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/0 bg-slate-900/40 p-4 shadow-inner shadow-slate-950/60"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="absolute -bottom-14 -left-12 h-44 w-44 rounded-full bg-fuchsia-500/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
