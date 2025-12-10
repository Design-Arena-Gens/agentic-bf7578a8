import Link from "next/link";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <section id="projects" className="space-y-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Selected Work
        </h2>
        <p className="max-w-2xl text-lg text-slate-200/75">
          Case studies that showcase how I merge React and Angular ecosystems,
          build shared UI infrastructure, and obsess over the details.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative flex flex-col gap-4 rounded-2xl border border-white/5 bg-slate-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:bg-slate-900/80"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>
              <Link
                href={project.link}
                className="text-sm font-semibold text-sky-300 transition hover:text-sky-200"
                target="_blank"
                rel="noreferrer"
              >
                View →
              </Link>
            </div>
            <p className="flex-1 text-sm text-slate-200/80">
              {project.description}
            </p>
            <p className="rounded-xl border border-white/0 bg-slate-950/40 p-4 text-sm text-slate-200/90">
              <span className="font-semibold text-sky-200">
                Impact:&nbsp;
              </span>
              {project.impact}
            </p>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-slate-600/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200/70"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition group-hover:border-sky-500/40 group-hover:shadow-[0_0_40px_rgba(56,189,248,0.25)]" />
          </article>
        ))}
      </div>
    </section>
  );
}
