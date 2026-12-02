import { useState } from 'react';
import { ArrowRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Projects
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          What I&apos;ve built
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Full-stack and backend applications built with Java, Spring Boot, Microservices, and
          React.js. Select any project to view implementation details.
        </p>

        <div className="mt-10 space-y-8">
          {portfolioData.projects.map((project) => (
            <article
              key={project.id}
              className="grid overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/55 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-slate-700 lg:grid-cols-12"
            >
              {/* Left Panel: Architecture Overview */}
              <div className="flex flex-col justify-between border-b border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-6 lg:col-span-5 lg:border-r lg:border-b-0">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <Layers className="h-3.5 w-3.5" />
                    {project.badge}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-medium text-slate-400">{project.preview.header}</p>
                  {project.preview.nodes.map((node, index) => (
                    <div
                      key={node.label}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-emerald-400">
                          0{index + 1}
                        </span>
                        <span className="text-xs font-medium text-slate-200">{node.label}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">{node.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Panel: Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold text-emerald-400">{project.subtitle}</p>
                  <h3 className="mt-1.5 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-5 text-xs font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Smooth Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-slate-800 bg-[#0d1322] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-400">{selectedProject.subtitle}</p>
                <h3 className="mt-1 text-2xl font-bold text-white">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-800 p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>

            <h4 className="mt-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Key Implementation Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              {selectedProject.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
              {selectedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
