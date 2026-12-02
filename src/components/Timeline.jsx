import { portfolioData } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Education &amp; Leadership
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Background &amp; milestones
        </h2>

        <div className="relative mt-12">
          <div
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-emerald-400/60 via-slate-700/60 to-transparent md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {portfolioData.timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.number}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <span
                    className="absolute top-6 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#090d16] bg-emerald-400 md:left-1/2"
                    aria-hidden="true"
                  />

                  <div
                    className={`ml-10 w-auto md:ml-0 md:w-[46%] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="rounded-3xl border border-slate-800/90 bg-slate-900/55 p-6 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-slate-700">
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-slate-600">{item.number}</span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300">
                            {item.badge}
                          </span>
                          <span className="rounded-lg bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                            {item.year}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-emerald-300">
                        {item.organization}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{item.subtitle}</p>

                      <ul className="mt-4 space-y-2 text-sm text-slate-300">
                        {item.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-800 bg-slate-800/40 px-2.5 py-1 text-xs text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {portfolioData.schooling.map((edu) => (
            <div
              key={edu.degree}
              className="flex items-center justify-between rounded-2xl border border-slate-800/90 bg-slate-900/55 px-5 py-4 backdrop-blur-sm"
            >
              <div>
                <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{edu.school}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200">
                  {edu.score}
                </span>
                <span className="text-xs font-semibold text-emerald-400">{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
