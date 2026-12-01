import { motion } from 'framer-motion';
import {
  Atom,
  BarChart3,
  Binary,
  Box,
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  Table2,
  Terminal,
  Zap,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';

const CATEGORY_ICONS = {
  'ml-data': BrainCircuit,
  languages: Code2,
  'web-backend': Globe,
  tooling: GitBranch,
};

const SKILL_ICONS = {
  'Scikit-learn': Cpu,
  Pandas: Table2,
  NumPy: Binary,
  'Power BI': BarChart3,
  Python: Terminal,
  Java: Box,
  'C++': Braces,
  SQL: Database,
  React: Atom,
  FastAPI: Zap,
  Flask: Flame,
  Git: GitBranch,
};

const BENTO_SPANS = {
  'ml-data': 'lg:col-span-7',
  languages: 'lg:col-span-5',
  'web-backend': 'lg:col-span-7',
  tooling: 'lg:col-span-5',
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#E3E1DC] bg-[#ECEAE5] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technology Showcase"
          title="Curated stack & capabilities."
          description="Languages, machine learning libraries, and web frameworks I use to turn models into polished software."
          theme="light"
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, idx) => {
            const CategoryIcon = CATEGORY_ICONS[group.id] || Code2;
            const isEmerald = group.accent === 'emerald';
            const spanClass = BENTO_SPANS[group.id] || 'lg:col-span-6';

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`light-card group relative overflow-hidden rounded-3xl p-6 sm:p-7 transition-all duration-300 ${spanClass} ${
                  isEmerald
                    ? 'hover:border-[#38B98A]/60 hover:shadow-[0_18px_40px_-20px_rgba(56,185,138,0.28)]'
                    : 'hover:border-[#9C82EA]/60 hover:shadow-[0_18px_40px_-20px_rgba(156,130,234,0.28)]'
                }`}
              >
                {/* Top Subtle Corner Glow */}
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 opacity-30 group-hover:opacity-65 ${
                    isEmerald ? 'bg-[#38B98A]/25' : 'bg-[#9C82EA]/25'
                  }`}
                  aria-hidden="true"
                />

                {/* Category Header */}
                <div className="relative mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        isEmerald
                          ? 'bg-[#38B98A]/12 text-[#238862]'
                          : 'bg-[#9C82EA]/14 text-[#6347B8]'
                      }`}
                    >
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${
                          isEmerald ? 'text-[#28966D]' : 'text-[#6E52C7]'
                        }`}
                      >
                        0{idx + 1} · Domain
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#20252B] sm:text-xl">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#747A81] sm:text-sm">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Curated Skill Tiles with Individual Icons */}
                <div
                  className={`relative grid gap-3 ${
                    group.items.length === 1
                      ? 'grid-cols-1'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {group.items.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.name] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className={`group/item flex items-center justify-between rounded-2xl border border-[#E3E1DC] bg-[#F4F2ED]/65 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white ${
                          isEmerald
                            ? 'hover:border-[#38B98A]/60'
                            : 'hover:border-[#9C82EA]/60'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E3E1DC] bg-white transition-colors ${
                              isEmerald
                                ? 'text-[#28966D] group-hover/item:border-[#38B98A]/40 group-hover/item:bg-[#38B98A]/10'
                                : 'text-[#6E52C7] group-hover/item:border-[#9C82EA]/40 group-hover/item:bg-[#9C82EA]/10'
                            }`}
                          >
                            <SkillIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-display text-sm font-semibold text-[#20252B]">
                            {skill.name}
                          </span>
                        </div>

                        <span className="font-mono text-[11px] text-[#747A81]">
                          {skill.note}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
