import React from 'react';
import { motion } from 'framer-motion';

/**
 * Minimal geometric AI orchestration constellation visual for the Hero.
 * Zero statistics, zero numbers, subtle futuristic purple motion.
 */
export const HeroVisual: React.FC = () => {
  const nodes = [
    { cx: 64, cy: 130, r: 5, label: 'INPUT' },
    { cx: 158, cy: 70, r: 6, label: 'EMBED', glow: true },
    { cx: 158, cy: 190, r: 5, label: 'TOOLS' },
    { cx: 266, cy: 130, r: 9, label: 'AGENT', glow: true },
    { cx: 368, cy: 76, r: 5, label: 'VERIFY' },
    { cx: 368, cy: 184, r: 6, label: 'GROUND', glow: true },
  ];

  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [1, 4],
    [3, 4],
    [3, 5],
    [2, 5],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[440px] mx-auto lg:ml-auto"
    >
      <div className="absolute inset-4 rounded-full bg-[#8B35E8]/20 blur-3xl pointer-events-none" />

      <div className="relative rounded-2xl border pp-border bg-[#FFFFFF]/70 dark:bg-[#12091F]/80 backdrop-blur-sm p-5 bg-subtle-dots pp-glow">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest pp-muted mb-2">
          <span className="inline-flex items-center gap-1.5 text-[#8B35E8] dark:text-[#B46BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B46BFF]" />
            Orchestration Graph
          </span>
          <span>RAG · MCP</span>
        </div>

        <svg viewBox="0 0 430 250" className="w-full h-auto" fill="none" aria-hidden="true">
          {edges.map(([aIdx, bIdx], idx) => {
            const a = nodes[aIdx];
            const b = nodes[bIdx];
            const active = a.glow && b.glow;
            return (
              <motion.line
                key={idx}
                x1={a.cx}
                y1={a.cy}
                x2={b.cx}
                y2={b.cy}
                stroke={active ? '#B46BFF' : '#8B35E8'}
                strokeOpacity={active ? 0.85 : 0.38}
                strokeWidth={active ? 1.6 : 1.1}
                initial={{ opacity: 0 }}
                animate={{ opacity: active ? 0.85 : 0.45 }}
                transition={{ duration: 0.8, delay: idx * 0.06 }}
              />
            );
          })}

          {nodes.map((node, idx) => (
            <g key={node.label}>
              {node.glow && (
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 10}
                  stroke="#B46BFF"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.12, 0.5] }}
                  transition={{
                    duration: 3.4,
                    delay: idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.glow ? '#B46BFF' : '#8B35E8'}
              />
              <text
                x={node.cx}
                y={node.cy + node.r + 15}
                textAnchor="middle"
                className="fill-[#5D4F73] dark:fill-[#B9ADC9] font-mono text-[9px] tracking-widest"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </motion.div>
  );
};
