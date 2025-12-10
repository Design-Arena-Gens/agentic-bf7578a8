import { skills } from "@/data/content";

function levelToLabel(level: number) {
  if (level >= 85) return "Expert";
  if (level >= 70) return "Advanced";
  if (level >= 55) return "Proficient";
  return "Growing";
}

export function SkillMatrix() {
  return (
    <section id="skills" className="space-y-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          React & Angular Expertise
        </h2>
        <p className="max-w-2xl text-lg text-slate-200/75">
          Pairing modern React patterns with production-hardened Angular
          architecture to deliver products that balance velocity with
          maintainability.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <article
            key={group.category}
            className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-slate-900/50 p-6 backdrop-blur"
          >
            <h3 className="text-lg font-semibold text-white">
              {group.category}
            </h3>
            <ul className="space-y-4">
              {group.items.map((skill) => (
                <li key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-200/80">
                    <span>{skill.name}</span>
                    <span className="text-sky-200/70">
                      {levelToLabel(skill.level)}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-fuchsia-400"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
