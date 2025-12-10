import { timeline } from "@/data/content";

export function Timeline() {
  return (
    <section id="experience" className="space-y-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Experience Snapshot
        </h2>
        <p className="max-w-2xl text-lg text-slate-200/75">
          Bridging React and Angular ecosystems to launch resilient products,
          lead design systems, and mentor teammates toward iteration speed.
        </p>
      </header>
      <div className="relative">
        <span className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-sky-400/70 via-sky-400/30 to-transparent md:left-6" />
        <ul className="space-y-8">
          {timeline.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="relative ml-10 rounded-2xl border border-white/5 bg-slate-900/60 p-6 backdrop-blur md:ml-20"
            >
              <span className="absolute left-[-2.4rem] top-7 flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/60 bg-slate-950 text-sm font-semibold text-sky-200 md:left-[-3.6rem]">
                {item.period.split("—")[0].trim()}
              </span>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 text-sky-200">
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="text-sm uppercase tracking-widest text-sky-400/80">
                    · {item.company}
                  </span>
                </div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-slate-300/60">
                  {item.period}
                </span>
                <p className="text-base text-slate-200/80">
                  {item.description}
                </p>
              </div>
              <ul className="mt-4 grid gap-3 rounded-xl border border-white/0 bg-slate-950/40 p-4 text-sm text-slate-200/85 md:grid-cols-3">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
