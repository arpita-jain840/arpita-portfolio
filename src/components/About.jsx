import { Cpu, Download, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const PANEL_DETAILS = [
  { label: 'Name', value: PROFILE.name },
  { label: 'Education', value: PROFILE.degree },
  { label: 'Focus', value: 'AI, Machine Learning & Web' },
  { label: 'Recognition', value: 'Vedathon 2.0 · Top 25' },
  { label: 'Leadership', value: 'Public Speaking Head · Discurso Masters' },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#E3E1DC] bg-[#F4F2ED] py-16 sm:py-22"
    >
      {/* Subtle Decorative Shapes & Accent Lines */}
      <div
        className="pointer-events-none absolute right-8 top-14 hidden h-32 w-32 rounded-full border border-[#38B98A]/25 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-14 top-20 hidden h-20 w-20 rounded-full border border-[#9C82EA]/25 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Curious mind. Applied engineering."
          theme="light"
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Narrative */}
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5">
              {/* Editorial Lead Quote with Vertical Accent Bar */}
              <div className="border-l-2 border-[#38B98A] pl-5">
                <p className="font-display text-xl font-semibold leading-snug text-[#20252B] sm:text-2xl">
                  Turning{' '}
                  <span className="text-[#26916A]">data and algorithms</span>{' '}
                  into{' '}
                  <span className="text-[#6E52C7]">intelligent products</span>{' '}
                  people can rely on.
                </p>
              </div>

              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#4C5259] sm:text-[1.035rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Two Focus Pillars */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="light-card rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-[#38B98A]/50">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#38B98A]/12 text-[#248A64]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#20252B]">
                  AI &amp; ML Workflows
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#747A81]">
                  Feature engineering, recommendation modeling, and intelligent matching pipelines.
                </p>
              </div>

              <div className="light-card rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-[#9C82EA]/50">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#9C82EA]/14 text-[#6347B8]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#20252B]">
                  Full-Stack Delivery
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#747A81]">
                  Clean React frontends backed by FastAPI and Flask inference services.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Profile Information Card (White Card + Dark Contrast Header Band) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="light-card flex h-full flex-col justify-between overflow-hidden rounded-3xl">
              {/* Contrasting Dark Header Band */}
              <div className="relative bg-[#171B25] px-6 py-5 text-white">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#38B98A] via-[#B7F77A] to-[#9C82EA]"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] font-display text-sm font-bold text-[#B7F77A]">
                      AJ
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="font-mono text-[11px] text-[#38B98A]">
                        {PROFILE.role}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 font-mono text-[10px] text-slate-200">
                    <GraduationCap
                      className="h-3 w-3 text-[#9C82EA]"
                      aria-hidden="true"
                    />
                    BTech CS
                  </span>
                </div>
              </div>

              {/* Clean White Metadata Rows */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <dl className="divide-y divide-[#E3E1DC]">
                  {PANEL_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#747A81] shrink-0">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#20252B] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Bottom Resume Action Bar */}
                <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[#E3E1DC] bg-[#F4F2ED] px-4 py-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#747A81]">
                    <Sparkles
                      className="h-3.5 w-3.5 text-[#38B98A]"
                      aria-hidden="true"
                    />
                    Curriculum Vitae
                  </span>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#20252B] transition-colors hover:text-[#38B98A]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#38B98A]" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
