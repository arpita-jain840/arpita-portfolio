import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const formatHandle = (url) => url.replace(/^https?:\/\/(www\.)?/, '');

  const socialCards = [
    {
      label: 'GitHub',
      value: formatHandle(PROFILE.githubUrl),
      href: PROFILE.githubUrl,
      icon: Github,
      accent: 'emerald',
    },
    {
      label: 'LinkedIn',
      value: formatHandle(PROFILE.linkedinUrl),
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      accent: 'violet',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#171B25] to-[#11151E] py-18 text-white sm:py-24"
    >
      {/* Subtle Dark Dots & Emerald/Violet Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-dark-dots opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#38B98A]/18 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#9C82EA]/18 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Get in Touch"
          title="Let's build something intelligent."
          description="Open to AI/ML collaborations, software engineering opportunities, and technical conversations."
          theme="dark"
        />

        <Reveal>
          <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Prominent Direct Email CTA */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#38B98A]/35 bg-[#38B98A]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B7F77A]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Direct Contact
                </span>

                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Start a conversation
                </h3>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-3 inline-flex items-center gap-2 break-all font-display text-lg font-semibold text-[#38B98A] underline decoration-[#38B98A]/40 underline-offset-4 transition-colors hover:text-[#B7F77A] sm:text-2xl"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-2 rounded-full bg-[#38B98A] px-5 py-2.5 text-xs font-semibold text-[#11151E] shadow-lg shadow-[#38B98A]/20 transition-all hover:bg-[#B7F77A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#9C82EA]/60 hover:bg-[#9C82EA]/15"
                  >
                    <Download className="h-4 w-4 text-[#9C82EA]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              {/* Prominent Social Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {socialCards.map((card) => {
                  const Icon = card.icon;
                  const isEmerald = card.accent === 'emerald';
                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#11151E]/85 p-5 transition-all hover:-translate-y-0.5 ${
                        isEmerald
                          ? 'hover:border-[#38B98A]/60 hover:bg-[#38B98A]/10'
                          : 'hover:border-[#9C82EA]/60 hover:bg-[#9C82EA]/10'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                            isEmerald
                              ? 'border-[#38B98A]/35 bg-[#38B98A]/15 text-[#B7F77A]'
                              : 'border-[#9C82EA]/35 bg-[#9C82EA]/15 text-[#C4B5FD]'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-base font-bold text-white">
                            {card.label}
                          </p>
                          <p className="truncate font-mono text-xs text-slate-300">
                            {card.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isEmerald
                            ? 'group-hover:text-[#B7F77A]'
                            : 'group-hover:text-[#C4B5FD]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
