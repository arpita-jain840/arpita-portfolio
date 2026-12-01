import { ArrowUpRight, ExternalLink, Github, Trophy } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import { Tag } from './ui/Tag';

export function Projects() {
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
                  {/* Contrasting Dark Visual Preview Panel */}
                  <div className="relative h-52 w-full overflow-hidden border-b border-[#E3E1DC] bg-[#171B25] sm:h-56">
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual projectId={project.id} />
                    </div>

                    {/* Floating Top Overlay Badges */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-[#171B25]/85 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
                        {project.number} · {project.category}
                      </span>

                      {project.highlight && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B7F77A]/40 bg-[#171B25]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#B7F77A] backdrop-blur-md">
                          <Trophy className="h-3 w-3" aria-hidden="true" />
                          {project.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Clean White Editorial Card Body */}
                  <div className="flex flex-1 flex-col justify-between bg-white p-6 sm:p-7">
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
    </section>
  );
}
