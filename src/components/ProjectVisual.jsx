import { motion } from 'framer-motion';

function ResumeIQVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#171B25] via-[#141A24] to-[#0F151D] p-5">
      <div
        className="pointer-events-none absolute inset-0 bg-dark-dots opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#38B98A]/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      />

      {/* Resume Analysis Dashboard Mockup */}
      <div className="relative grid w-full max-w-[380px] grid-cols-12 gap-3">
        {/* Left: Parsed Resume Document */}
        <div className="relative col-span-7 overflow-hidden rounded-2xl border border-white/12 bg-[#10141D]/90 p-3.5 shadow-lg transition-colors duration-300 group-hover:border-[#38B98A]/35">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#38B98A]" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-300">
                Resume.pdf
              </span>
            </div>
            <span className="rounded bg-[#38B98A]/15 px-1.5 py-0.5 font-mono text-[8px] text-[#B7F77A]">
              Parsed
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2 w-4/5 rounded bg-slate-600/80" />
            <div className="h-1.5 w-full rounded bg-slate-700/80" />
            <div className="flex flex-wrap gap-1 pt-0.5">
              <span className="rounded-full border border-[#38B98A]/45 bg-[#38B98A]/15 px-2 py-0.5 font-mono text-[8px] text-[#B7F77A]">
                Python
              </span>
              <span className="rounded-full border border-[#9C82EA]/40 bg-[#9C82EA]/15 px-2 py-0.5 font-mono text-[8px] text-[#C4B5FD]">
                ML
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[8px] text-slate-300">
                ATS
              </span>
            </div>
            <div className="h-1.5 w-5/6 rounded bg-slate-700/80" />
            <div className="h-1.5 w-2/3 rounded bg-slate-700/80" />
          </div>

          {/* Animated Scan Beam */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 h-7 bg-gradient-to-b from-transparent via-[#38B98A]/25 to-transparent"
            animate={{ y: [-28, 118, -28] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        </div>

        {/* Right: ATS Signal Gauge & Insights */}
        <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-white/12 bg-[#10141D]/90 p-3.5 transition-colors duration-300 group-hover:border-[#38B98A]/35">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="30"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
              />
              <circle
                cx="40"
                cy="40"
                r="30"
                fill="none"
                stroke="#38B98A"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="188"
                strokeDashoffset="32"
                transform="rotate(-90 40 40)"
              />
            </svg>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#B7F77A]">
              ATS Signal
            </span>
          </div>

          <div className="mt-2 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[8px] text-slate-400">
              <span>Keywords</span>
              <span className="text-[#38B98A]">Aligned</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-4/5 rounded-full bg-[#38B98A] transition-all duration-500 group-hover:w-[92%]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CareerlystVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#171B25] via-[#19192A] to-[#12141E] p-5">
      <div
        className="pointer-events-none absolute inset-0 bg-dark-dots opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#9C82EA]/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 360 150"
        className="relative h-full w-full max-w-[370px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="careerMatch" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9C82EA" />
            <stop offset="100%" stopColor="#38B98A" />
          </linearGradient>
        </defs>

        <path
          d="M94 36 C 165 36, 195 44, 250 42"
          fill="none"
          stroke="url(#careerMatch)"
          strokeWidth="2.2"
          strokeOpacity="0.9"
        />
        <path
          d="M94 75 C 165 75, 195 42, 250 42"
          fill="none"
          stroke="#9C82EA"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
        <path
          d="M94 75 C 165 75, 195 106, 250 106"
          fill="none"
          stroke="url(#careerMatch)"
          strokeWidth="2.2"
          strokeOpacity="0.8"
        />
        <path
          d="M94 114 C 165 114, 195 106, 250 106"
          fill="none"
          stroke="#9C82EA"
          strokeWidth="1.4"
          strokeOpacity="0.4"
        />

        <motion.circle
          cx="94"
          cy="36"
          r="3.2"
          fill="#B7F77A"
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: [0, 156], y: [0, 6], opacity: [0, 1, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {[
          { cy: 36, label: 'Skills' },
          { cy: 75, label: 'Profile' },
          { cy: 114, label: 'Domain' },
        ].map((item) => (
          <g key={item.label}>
            <rect
              x="16"
              y={item.cy - 13}
              width="78"
              height="26"
              rx="13"
              fill="#10141D"
              stroke="rgba(156,130,234,0.5)"
            />
            <circle cx="31" cy={item.cy} r="3.5" fill="#9C82EA" />
            <text
              x="42"
              y={item.cy + 3.5}
              className="fill-slate-200 font-mono text-[9.5px]"
            >
              {item.label}
            </text>
          </g>
        ))}

        {[
          { cy: 42, title: 'AI / ML Role', badge: 'Top Fit', accent: '#38B98A' },
          { cy: 106, title: 'Data Role', badge: 'Matched', accent: '#9C82EA' },
        ].map((role) => (
          <g key={role.title}>
            <rect
              x="244"
              y={role.cy - 22}
              width="102"
              height="44"
              rx="12"
              fill="#10141D"
              stroke={role.accent}
              strokeOpacity="0.55"
            />
            <circle cx="260" cy={role.cy - 5} r="3.5" fill={role.accent} />
            <text
              x="270"
              y={role.cy - 2}
              className="fill-white font-mono text-[9px] font-semibold"
            >
              {role.title}
            </text>
            <text
              x="260"
              y={role.cy + 13}
              className="fill-[#B7F77A] font-mono text-[8.5px]"
            >
              {role.badge}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CartIQVisual() {
  const specs = [
    { label: 'CPU', width: '90%', color: 'bg-[#38B98A]' },
    { label: 'GPU', width: '76%', color: 'bg-[#9C82EA]' },
    { label: 'RAM', width: '92%', color: 'bg-[#B7F77A]' },
    { label: 'BUDGET', width: '84%', color: 'bg-[#38B98A]' },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#171B25] via-[#131A23] to-[#0F141D] p-5">
      <div
        className="pointer-events-none absolute inset-0 bg-dark-dots opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-8 left-6 h-36 w-36 rounded-full bg-[#38B98A]/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      />

      <div className="relative grid w-full max-w-[370px] grid-cols-12 gap-3">
        {/* Spec Matrix */}
        <div className="col-span-7 rounded-2xl border border-white/12 bg-[#10141D]/90 p-3.5 transition-colors duration-300 group-hover:border-white/25">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[9.5px] uppercase tracking-wider text-slate-300">
              ML Spec Filter
            </span>
            <span className="h-2 w-2 rounded-full bg-[#38B98A]" />
          </div>
          <div className="space-y-2">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-center gap-2">
                <span className="w-11 font-mono text-[8.5px] text-slate-400">
                  {spec.label}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${spec.color}`}
                    style={{ width: spec.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Laptop Preview */}
        <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#38B98A]/40 bg-[#38B98A]/10 p-3.5 transition-all duration-300 group-hover:border-[#B7F77A]/60 group-hover:bg-[#38B98A]/15">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#B7F77A]">
              Top Match
            </span>
            <span className="h-2 w-2 rounded-full bg-[#B7F77A]" />
          </div>

          <div className="my-2 flex items-center justify-center">
            <div className="w-20 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="h-10 rounded-t-lg border border-[#38B98A]/50 bg-[#0F151E] p-1.5">
                <div className="h-full w-full rounded bg-gradient-to-br from-[#38B98A]/35 via-[#B7F77A]/15 to-[#9C82EA]/30" />
              </div>
              <div className="mx-[-5px] h-1.5 rounded-b-md bg-slate-500/80" />
            </div>
          </div>

          <span className="font-mono text-[9.5px] text-slate-200">
            Recommended #1
          </span>
        </div>
      </div>
    </div>
  );
}

function SaathiWayVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#171B25] via-[#141A26] to-[#1A172B] p-5">
      <div
        className="pointer-events-none absolute inset-0 bg-dark-dots opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-6 top-2 h-36 w-36 rounded-full bg-[#9C82EA]/25 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-6 h-32 w-32 rounded-full bg-[#38B98A]/25 blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 360 150"
        className="relative h-full w-full max-w-[370px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="saathiRoute" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38B98A" />
            <stop offset="55%" stopColor="#B7F77A" />
            <stop offset="100%" stopColor="#9C82EA" />
          </linearGradient>
        </defs>

        <line x1="20" y1="75" x2="340" y2="75" stroke="rgba(255,255,255,0.05)" />
        <line x1="180" y1="15" x2="180" y2="135" stroke="rgba(255,255,255,0.05)" />

        <path
          d="M42 114 Q 145 128, 220 96 T 316 36"
          fill="none"
          stroke="rgba(148,163,184,0.28)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />

        <path
          d="M42 114 C 100 98, 126 48, 186 56 C 240 62, 260 34, 316 36"
          fill="none"
          stroke="url(#saathiRoute)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        <motion.circle
          cx="42"
          cy="114"
          r="4.5"
          fill="#B7F77A"
          initial={{ x: 0, y: 0, opacity: 0.65 }}
          animate={{
            x: [0, 144, 274],
            y: [0, -58, -78],
            opacity: [0.65, 1, 0.65],
          }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <circle cx="42" cy="114" r="8" fill="#10141D" stroke="#38B98A" strokeWidth="2.5" />
        <circle cx="42" cy="114" r="3" fill="#38B98A" />

        <circle cx="186" cy="56" r="15" fill="rgba(56,185,138,0.16)" />
        <circle cx="186" cy="56" r="7.5" fill="#10141D" stroke="#B7F77A" strokeWidth="2.2" />

        <circle cx="316" cy="36" r="14" fill="rgba(156,130,234,0.2)" />
        <circle cx="316" cy="36" r="7.5" fill="#10141D" stroke="#9C82EA" strokeWidth="2.5" />
        <circle cx="316" cy="36" r="2.8" fill="#9C82EA" />
      </svg>
    </div>
  );
}

export function ProjectVisual({ projectId }) {
  switch (projectId) {
    case 'resumeiq':
      return <ResumeIQVisual />;
    case 'careerlyst':
      return <CareerlystVisual />;
    case 'cartiq':
      return <CartIQVisual />;
    case 'saathiway-ai':
      return <SaathiWayVisual />;
    default:
      return null;
  }
}
