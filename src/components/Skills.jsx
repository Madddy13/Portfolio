import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Skills
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Technical stack
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Languages, frameworks, databases, and engineering tools I work with.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/55 p-6 shadow-lg shadow-black/15 backdrop-blur-sm transition-all duration-300 hover:border-slate-700"
            >
              <h3 className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                {group.category}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
