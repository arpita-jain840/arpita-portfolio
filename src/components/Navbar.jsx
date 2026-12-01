import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-50 px-4 sm:px-6 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#171B25] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white pointer-events-auto"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-4 sm:px-5 transition-all duration-300 ${
          scrolled
            ? 'border-[#E3E1DC] bg-white/85 backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(32,37,43,0.14)]'
            : 'border-[#E3E1DC]/80 bg-[#F4F2ED]/80 backdrop-blur-md shadow-[0_8px_24px_-14px_rgba(32,37,43,0.08)]'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-[#20252B] sm:text-base"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#171B25] font-mono text-xs font-semibold text-[#B7F77A] shadow-sm transition-transform duration-300 group-hover:scale-105">
            AJ
          </span>
          <span>Arpita Jain</span>
        </a>

        {/* Desktop Links with Sliding Active Pill */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#747A81] hover:text-[#20252B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#171B25] shadow-sm"
                    />
                  )}
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#B7F77A]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#E3E1DC] bg-[#F4F2ED] px-4 py-1.5 text-xs font-semibold text-[#20252B] transition-all hover:border-[#38B98A] hover:bg-[#38B98A]/10 hover:text-[#171B25]"
          >
            <Download className="h-3.5 w-3.5 text-[#38B98A]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E3E1DC] bg-white text-[#20252B] transition-colors hover:border-[#38B98A] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#E3E1DC] bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#171B25] text-white'
                        : 'text-[#20252B] hover:bg-[#ECEAE5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-[#B7F77A]' : 'text-[#747A81]'
                      }`}
                    >
                      {item.index}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-3 border-t border-[#E3E1DC] pt-3">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#171B25] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4 text-[#B7F77A]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
