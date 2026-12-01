import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#11151E] py-8 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs sm:flex-row sm:px-8">
        <p className="font-mono">
          &copy; {year} {PROFILE.name}. Crafted with React, Vite &amp; Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-slate-300 transition-colors hover:text-[#B7F77A]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
