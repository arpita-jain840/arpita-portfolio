import { useState } from 'react';
import { motion } from 'framer-motion';

const NODES = [
  {
    id: 'nlp',
    x: 78,
    y: 92,
    label: 'NLP & Parsing',
    project: 'ResumeIQ',
    color: '#38B98A',
  },
  {
    id: 'matching',
    x: 78,
    y: 208,
    label: 'Skill Vectors',
    project: 'Careerlyst',
    color: '#9C82EA',
  },
  {
    id: 'latent',
    x: 190,
    y: 66,
    label: 'Feature Ranking',
    project: 'CartIQ',
    color: '#B7F77A',
  },
  {
    id: 'core',
    x: 190,
    y: 150,
    label: 'ML Inference Core',
    project: 'Scikit-learn · Python',
    color: '#38B98A',
    radius: 11,
  },
  {
    id: 'safety',
    x: 190,
    y: 234,
    label: 'Route Intelligence',
    project: 'SaathiWay AI',
    color: '#9C82EA',
  },
  {
    id: 'api',
    x: 302,
    y: 108,
    label: 'FastAPI / Flask',
    project: 'Model Serving',
    color: '#38B98A',
  },
  {
    id: 'ui',
    x: 302,
    y: 192,
    label: 'React Interfaces',
    project: 'Interactive UX',
    color: '#9C82EA',
  },
];

const EDGES = [
  ['nlp', 'latent'],
  ['nlp', 'core'],
  ['matching', 'core'],
  ['matching', 'safety'],
  ['latent', 'api'],
  ['core', 'api'],
  ['core', 'ui'],
  ['safety', 'ui'],
  ['latent', 'core'],
  ['core', 'safety'],
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

/**
 * Interactive AI pipeline visualization inside a contrasting #171B25 dark panel.
 */
export function NeuralGraphic() {
  const [activeId, setActiveId] = useState('core');
  const activeNode = NODE_MAP[activeId] || NODE_MAP.core;

  const isEdgeHighlighted = (a, b) => a === activeId || b === activeId;

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* Subtle Emerald + Violet Ambient Glow Behind Dark Panel */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#38B98A]/25 via-transparent to-[#9C82EA]/25 blur-2xl"
        aria-hidden="true"
      />

      <div className="dark-panel relative overflow-hidden rounded-3xl border border-white/10 p-5 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 bg-dark-dots opacity-45"
          aria-hidden="true"
        />

        {/* Panel Top Bar */}
        <div className="relative mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#B7F77A]" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-300">
              AI Pipeline Topology
            </span>
          </div>
          <span className="rounded-full border border-[#9C82EA]/35 bg-[#9C82EA]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
            Interactive
          </span>
        </div>

        {/* SVG Neural Graph */}
        <svg
          viewBox="0 0 380 296"
          className="relative h-auto w-full select-none"
          role="img"
          aria-label="Interactive AI neural architecture visualization"
        >
          <defs>
            <linearGradient id="synapseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38B98A" />
              <stop offset="50%" stopColor="#B7F77A" />
              <stop offset="100%" stopColor="#9C82EA" />
            </linearGradient>
            <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38B98A" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38B98A" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle
            cx="190"
            cy="150"
            r="112"
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeDasharray="4 6"
          />
          <circle
            cx="190"
            cy="150"
            r="64"
            fill="url(#coreHalo)"
            stroke="rgba(56,185,138,0.22)"
          />

          {EDGES.map(([fromId, toId], idx) => {
            const from = NODE_MAP[fromId];
            const to = NODE_MAP[toId];
            const highlighted = isEdgeHighlighted(fromId, toId);
            return (
              <g key={`${fromId}-${toId}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={
                    highlighted
                      ? 'url(#synapseGrad)'
                      : 'rgba(148, 163, 184, 0.24)'
                  }
                  strokeWidth={highlighted ? 2.2 : 1.1}
                  strokeOpacity={highlighted ? 0.95 : 0.6}
                />
                {highlighted && (
                  <motion.circle
                    r="2.8"
                    fill="#B7F77A"
                    initial={{ cx: from.x, cy: from.y, opacity: 0.9 }}
                    animate={{
                      cx: [from.x, to.x],
                      cy: [from.y, to.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.7,
                      repeat: Infinity,
                      delay: (idx % 3) * 0.28,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}

          {NODES.map((node) => {
            const isActive = node.id === activeId;
            const r = node.radius || 8;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                {isActive && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={r + 9}
                    fill={node.color}
                    fillOpacity="0.2"
                    animate={{ scale: [1, 1.18, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r}
                  fill="#171B25"
                  stroke={node.color}
                  strokeWidth={isActive ? 2.5 : 1.7}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 3.5 : 2.2}
                  fill={node.color}
                />
                <text
                  x={node.x}
                  y={node.y + r + 15}
                  textAnchor="middle"
                  className="fill-slate-200 font-mono text-[9px]"
                  style={{ opacity: isActive ? 1 : 0.7 }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Node Status Readout */}
        <div className="relative mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-[#10141D]/90 px-4 py-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Active Layer
            </p>
            <p className="text-xs font-semibold text-white">
              {activeNode.label}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Applied In
            </p>
            <p className="font-mono text-xs font-medium text-[#B7F77A]">
              {activeNode.project}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
