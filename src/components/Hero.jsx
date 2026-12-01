import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { NeuralGraphic } from './NeuralGraphic';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#F4F2ED] pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle Ivory Mesh Grid + Soft Emerald & Violet Ambient Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-ivory-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-[-6%] h-[420px] w-[420px] rounded-full bg-[#38B98A]/18 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[18%] right-[-8%] h-[440px] w-[440px] rounded-full bg-[#9C82EA]/18 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Deep Charcoal Typography + Emerald/Violet Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Role Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E3E1DC] bg-white px-4 py-1.5 shadow-xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#38B98A]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium tracking-wide text-[#20252B]">
                {PROFILE.role}
              </span>
            </div>

            {/* Large ARPITA JAIN Focus Typography */}
            <h1 className="font-display text-5xl font-bold tracking-[-0.03em] text-[#20252B] sm:text-6xl lg:text-[4.85rem] lg:leading-[0.96]">
              <span className="block">ARPITA</span>
              <span className="text-gradient-brand block">JAIN</span>
            </h1>

            {/* Bold Introduction */}
            <p className="mt-5 font-display text-xl font-semibold tracking-tight text-[#20252B] sm:text-2xl lg:text-[1.75rem]">
              Building{' '}
              <span className="underline decoration-[#38B98A]/55 decoration-2 underline-offset-4">
                intelligent experiences
              </span>{' '}
              with{' '}
              <span className="text-[#6E52C7]">AI</span>.
            </p>

            {/* Concise Copy */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#747A81] sm:text-[1.0625rem]">
              {PROFILE.tagline}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#171B25] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#171B25]/20 transition-all hover:bg-[#232938] active:scale-[0.99]"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 text-[#B7F77A] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E1DC] bg-white px-5 py-3 text-sm font-semibold text-[#20252B] shadow-xs transition-all hover:border-[#38B98A] hover:bg-[#38B98A]/10"
              >
                <Github className="h-4 w-4 text-[#38B98A]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E1DC] bg-white px-5 py-3 text-sm font-semibold text-[#20252B] shadow-xs transition-all hover:border-[#9C82EA] hover:bg-[#9C82EA]/10"
              >
                <Linkedin className="h-4 w-4 text-[#9C82EA]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E1DC] bg-[#ECEAE5] px-4 py-3 text-sm font-medium text-[#20252B] transition-colors hover:border-[#20252B]/30 hover:bg-white"
              >
                <Download className="h-4 w-4 text-[#747A81]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Subtle Metadata Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E3E1DC] pt-6 font-mono text-xs text-[#747A81]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#38B98A]" />
                {PROFILE.degree}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#9C82EA]" />
                Vedathon 2.0 Top 25
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#B7F77A] ring-1 ring-[#20252B]/20" />
                4 Applied AI Projects
              </span>
            </div>
          </motion.div>

          {/* Right Column: Contrasting Dark Gradient AI Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <NeuralGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
