import { ArrowRight, Database, Github, Layers, Mail, MapPin, Server } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal, contact } = portfolioData;

  return (
    <section id="home" className="mx-auto max-w-6xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to Software Development Opportunities
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {personal.name}
          </h1>

          <p className="mt-2 bg-gradient-to-r from-emerald-300 via-teal-300 to-sky-400 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
            {personal.role}
          </p>

          <p className="mt-5 text-sm font-medium text-slate-300 sm:text-base">
            {personal.tagline}
          </p>

          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-emerald-400/80" />
            {personal.location}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90">
            {personal.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:brightness-105"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-emerald-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              Email Me
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/40 px-5 py-3 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-slate-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Smooth Profile Overview Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/65 shadow-2xl shadow-black/40 backdrop-blur-xl">
            {personal.photoUrl ? (
              <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/75 to-transparent p-6">
                  <p className="text-sm font-semibold text-white">{personal.name}</p>
                  <p className="mt-0.5 text-xs text-emerald-300">{personal.tagline}</p>
                </div>
              </div>
            ) : (
              <div className="p-7">
                <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                  <div>
                    <p className="text-xs font-medium text-emerald-400">Developer Profile</p>
                    <h2 className="mt-1 text-lg font-semibold text-white">Core Engineering Focus</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    CDAC &apos;26
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl bg-slate-800/40 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                      <Server className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Backend &amp; Microservices</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Java 8+, Spring Boot, REST APIs, JWT, API Gateway, Eureka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl bg-slate-800/40 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Frontend Development</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        React.js, JavaScript, HTML, CSS, Tailwind CSS
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl bg-slate-800/40 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Databases &amp; Tools</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        MySQL, Oracle, SQL, PL/SQL, Git, Postman, Maven
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
                  <span>B.Tech. AKGEC (2025)</span>
                  <span className="text-emerald-400">SIH &apos;23 Runner-up</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
