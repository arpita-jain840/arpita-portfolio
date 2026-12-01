import { Reveal } from './Reveal';

/**
 * Editorial section header adaptable to light (ivory) and dark (#171B25) sections.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  theme = 'light',
}) {
  const isDark = theme === 'dark';

  return (
    <Reveal className="mb-10 md:mb-12">
      <div
        className={`mb-3.5 inline-flex items-center gap-3 rounded-full border px-3.5 py-1 ${
          isDark
            ? 'border-white/15 bg-white/[0.06]'
            : 'border-[#E3E1DC] bg-white shadow-xs'
        }`}
      >
        <span
          className={`font-mono text-xs font-semibold ${
            isDark ? 'text-[#B7F77A]' : 'text-[#38B98A]'
          }`}
        >
          {index}
        </span>
        <span
          className={`h-3 w-px ${isDark ? 'bg-white/20' : 'bg-[#E3E1DC]'}`}
          aria-hidden="true"
        />
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
            isDark ? 'text-slate-300' : 'text-[#747A81]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          isDark ? 'text-white' : 'text-[#20252B]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${
            isDark ? 'text-slate-300' : 'text-[#747A81]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
