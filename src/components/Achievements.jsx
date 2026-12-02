import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Achievements
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Competitions &amp; recognition
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolioData.achievements.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-800/90 bg-slate-900/55 p-6 shadow-lg shadow-black/15 backdrop-blur-sm transition-all duration-300 hover:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-400">
                  <Award className="h-5 w-5" />
                </div>
                <span className="rounded-lg bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300">
                  {item.year}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
