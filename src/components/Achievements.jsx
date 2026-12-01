import { Award, Mic } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const ICONS = {
  vedathon: Award,
  discurso: Mic,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-[#E3E1DC] bg-[#ECEAE5] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Milestones"
          title="Recognition & leadership."
          description="Competitive AI hackathon recognition and community public speaking leadership."
          theme="light"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[item.id] || Award;
            const isEmerald = item.accent === 'emerald';

            return (
              <Reveal key={item.id} delay={idx * 0.08} className="h-full">
                <div
                  className={`light-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 ${
                    isEmerald
                      ? 'hover:border-[#38B98A]/65 hover:shadow-[0_18px_40px_-20px_rgba(56,185,138,0.28)]'
                      : 'hover:border-[#9C82EA]/65 hover:shadow-[0_18px_40px_-20px_rgba(156,130,234,0.28)]'
                  }`}
                >
                  {/* Top Accent Strip */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] ${
                      isEmerald
                        ? 'bg-gradient-to-r from-[#38B98A] to-[#B7F77A]'
                        : 'bg-gradient-to-r from-[#9C82EA] to-[#38B98A]'
                    }`}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div>
                        <p
                          className={`font-display text-4xl font-bold tracking-tight sm:text-5xl ${
                            isEmerald ? 'text-[#20252B]' : 'text-[#20252B]'
                          }`}
                        >
                          <span
                            className={
                              isEmerald ? 'text-[#248A64]' : 'text-[#6E52C7]'
                            }
                          >
                            {item.stat}
                          </span>
                        </p>
                        <span
                          className={`mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                            isEmerald
                              ? 'bg-[#B7F77A]/45 text-[#1E4620]'
                              : 'bg-[#9C82EA]/15 text-[#5E43B8]'
                          }`}
                        >
                          {item.statSub}
                        </span>
                      </div>

                      <div
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isEmerald
                            ? 'border-[#38B98A]/30 bg-[#38B98A]/12 text-[#248A64]'
                            : 'border-[#9C82EA]/30 bg-[#9C82EA]/12 text-[#6E52C7]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <p className="font-mono text-xs uppercase tracking-wider text-[#747A81]">
                      {item.context}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#20252B]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4C5259] sm:text-[0.9375rem]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E3E1DC] pt-4 font-mono text-[11px] text-[#747A81]">
                    <span
                      className={`font-semibold ${
                        isEmerald ? 'text-[#248A64]' : 'text-[#6E52C7]'
                      }`}
                    >
                      Milestone {item.index}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isEmerald ? 'bg-[#38B98A]' : 'bg-[#9C82EA]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
