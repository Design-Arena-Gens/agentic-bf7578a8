import Link from "next/link";
import { contact } from "@/data/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="space-y-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-10"
    >
      <header className="space-y-3">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Let&apos;s build the next release
        </h2>
        <p className="max-w-2xl text-lg text-slate-200/75">
          I thrive collaborating with product squads that value thoughtful UX,
          inclusive design, and rapid iteration cycles.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/60">
              Email
            </span>
            <Link
              href={`mailto:${contact.email}`}
              className="block text-lg font-semibold text-sky-200 hover:text-sky-100"
            >
              {contact.email}
            </Link>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/60">
              Location
            </span>
            <p className="text-base text-slate-200/80">{contact.location}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/60">
              Availability
            </span>
            <p className="text-base text-slate-200/80">
              {contact.availability}
            </p>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/50 p-6 backdrop-blur">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/60">
            Elsewhere
          </span>
          <ul className="space-y-2">
            {contact.social.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200/80 transition hover:text-sky-200"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="h-1 w-6 rounded-full bg-slate-600 transition group-hover:bg-sky-400" />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
