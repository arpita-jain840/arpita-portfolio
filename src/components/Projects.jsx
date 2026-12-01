import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Trophy,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import { Tag } from './ui/Tag';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative border-t border-[#E3E1DC] bg-[#F4F2ED] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="Projects built with intelligence."
          description="Applied AI, NLP, and machine learning products designed with dark-contrast analytical previews and clean engineering."
          theme="light"
        />

        <div className="grid gap-7 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isViolet = project.accent === 'violet';
            const tagVariant = isViolet ? 'violet' : 'emerald';

            return (
              <Reveal key={project.id} delay={idx * 0.06} className="h-full">
                <article
                  className={`light-card group relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 ${
                    isViolet
                      ? 'hover:border-[#9C82EA]/65 hover:shadow-[0_24px_50px_-22px_rgba(156,130,234,0.3)]'
                      : 'hover:border-[#38B98A]/65 hover:shadow-[0_24px_50px_-22px_rgba(56,185,138,0.28)]'
                  }`}
                >
                  {/* Interactive Dark Preview Stage */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} interactive details`}
                    className="relative block h-52 w-full cursor-pointer overflow-hidden border-b border-[#E3E1DC] bg-[#171B25] text-left sm:h-56"
                  >
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual projectId={project.id} />
                    </div>

                    {/* Top Overlay Badges */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-[#171B25]/85 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
                        {project.number} · {project.category}
                      </span>

                      {project.highlight ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B7F77A]/40 bg-[#171B25]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#B7F77A] backdrop-blur-md">
                          <Trophy className="h-3 w-3" aria-hidden="true" />
                          {project.highlight}
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/12 bg-[#171B25]/75 px-2.5 py-1 font-mono text-[10px] text-slate-300 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                          Click for details
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Clean White Editorial Card Body */}
                  <div className="flex flex-1 flex-col justify-between bg-white p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-[#20252B]">
                            {project.title}
                          </h3>
                          <p
                            className={`mt-1 text-sm font-semibold ${
                              isViolet ? 'text-[#6E52C7]' : 'text-[#248A64]'
                            }`}
                          >
                            {project.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`View ${project.title} details`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E3E1DC] bg-[#F4F2ED] px-3 py-1 font-mono text-[11px] font-medium text-[#20252B] transition-colors hover:border-[#38B98A] hover:bg-[#38B98A]/10"
                        >
                          <Info className="h-3 w-3 text-[#38B98A]" aria-hidden="true" />
                          <span>Details</span>
                        </button>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#4C5259] sm:text-[0.9375rem]">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Tags & Action Buttons */}
                    <div className="mt-6 space-y-5 border-t border-[#E3E1DC] pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag, tagIdx) => (
                          <Tag
                            key={tag}
                            variant={tagIdx === 0 ? tagVariant : 'light'}
                          >
                            {tag}
                          </Tag>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#171B25] px-4 py-2 font-mono text-xs font-medium text-white transition-all hover:bg-[#232938]"
                        >
                          <Github className="h-3.5 w-3.5 text-[#B7F77A]" aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        </a>

                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo (opens in a new tab)`}
                            className="inline-flex items-center gap-2 rounded-full border border-[#38B98A] bg-[#38B98A]/12 px-4 py-2 font-mono text-xs font-semibold text-[#1F7A58] transition-all hover:bg-[#38B98A] hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E1DC] bg-[#F4F2ED] px-3.5 py-2 font-mono text-[11px] text-[#747A81]">
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Live Demo · Soon</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Interactive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171B25]/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E3E1DC] bg-white shadow-2xl"
            >
              {/* Dark Contrast Visual Stage */}
              <div className="relative h-52 w-full bg-[#171B25] sm:h-60">
                <ProjectVisual projectId={selectedProject.id} />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#171B25]/85 text-white transition-colors hover:border-[#38B98A] hover:text-[#B7F77A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-[#171B25]/85 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                    {selectedProject.number} · {selectedProject.category}
                  </span>
                  {selectedProject.highlight && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B7F77A]/40 bg-[#171B25]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#B7F77A]">
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                      {selectedProject.highlight}
                    </span>
                  )}
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[#20252B] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    selectedProject.accent === 'violet'
                      ? 'text-[#6E52C7]'
                      : 'text-[#248A64]'
                  }`}
                >
                  {selectedProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#4C5259] sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights?.length > 0 && (
                  <ul className="mt-5 space-y-2 rounded-2xl border border-[#E3E1DC] bg-[#F4F2ED] p-4">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#20252B]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38B98A]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E1DC] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#171B25] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#232938]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#B7F77A]" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>

                    {selectedProject.demoUrl ? (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#38B98A] bg-[#38B98A]/12 px-4 py-2 font-mono text-xs font-semibold text-[#1F7A58] transition-colors hover:bg-[#38B98A] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E1DC] bg-[#F4F2ED] px-3.5 py-2 font-mono text-[11px] text-[#747A81]">
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span>Live Demo · Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
