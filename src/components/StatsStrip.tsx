import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, GitPullRequest, GitMerge, ShieldCheck } from 'lucide-react';
import { CountUpNumber, SpotlightCard, EASE_EDITORIAL } from '../lib/motion';

interface StatCardData {
  value: number;
  label: string;
  sublabel: string;
  icon: React.FC<{ className?: string }>;
  chartType: 'spark' | 'bars' | 'curve' | 'bars2';
}

const stats: StatCardData[] = [
  {
    value: 469,
    label: 'LEETCODE SOLVED',
    sublabel: 'TOP 6.58% · 1,850',
    icon: Code2,
    chartType: 'spark',
  },
  {
    value: 497,
    label: 'NSOC KERNEL PRS',
    sublabel: '20+ DEVS · RANK #7',
    icon: GitPullRequest,
    chartType: 'bars',
  },
  {
    value: 31,
    label: 'GSSOC MERGED PRS',
    sublabel: 'RANK #434 · 8 REPOS',
    icon: GitMerge,
    chartType: 'curve',
  },
  {
    value: 2967,
    label: 'ARIA BACKEND TESTS',
    sublabel: 'CI VERIFIED',
    icon: ShieldCheck,
    chartType: 'bars2',
  },
];

const WatermarkChart: React.FC<{ type: StatCardData['chartType']; reduced: boolean }> = ({
  type,
  reduced,
}) => {
  if (type === 'spark') {
    return (
      <svg className="w-16 h-10 text-[#B9C9D8]/70" viewBox="0 0 64 40" fill="none" aria-hidden="true">
        <motion.path
          d="M2 34L14 26L24 30L38 14L50 18L62 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: reduced ? 0.01 : 1.0, delay: 0.15, ease: EASE_EDITORIAL }}
        />
      </svg>
    );
  }
  if (type === 'curve') {
    return (
      <svg className="w-16 h-10 text-[#B9C9D8]/70" viewBox="0 0 64 40" fill="none" aria-hidden="true">
        <motion.path
          d="M2 36C18 35 28 24 40 16C48 11 55 8 62 6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: reduced ? 0.01 : 1.0, delay: 0.25, ease: EASE_EDITORIAL }}
        />
      </svg>
    );
  }
  const heights = type === 'bars' ? [12, 20, 16, 26, 22, 34] : [18, 28, 20, 32, 24, 36];
  return (
    <svg className="w-16 h-10 text-[#B9C9D8]/60" viewBox="0 0 64 40" fill="currentColor" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.rect
          key={i}
          x={6 + i * 9}
          y={38 - h}
          width="5"
          height={h}
          rx="2"
          style={{ transformOrigin: `${8.5 + i * 9}px 38px` }}
          initial={{ scaleY: reduced ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{
            duration: reduced ? 0.01 : 0.55,
            delay: reduced ? 0 : 0.15 + i * 0.05,
            ease: EASE_EDITORIAL,
          }}
        />
      ))}
    </svg>
  );
};

export const StatsStrip: React.FC = () => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Key Engineering Metrics"
      className="py-14 sm:py-16 bg-[#F5F3EE] border-t border-[#E3E0D9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={shouldReduceMotion ? {} : { y: -4, transition: { duration: 0.22, ease: EASE_EDITORIAL } }}
              >
                <SpotlightCard className="bg-white border border-[#E3E0D9] rounded-2xl p-6 shadow-editorial hover:border-[#7895B2]/60 transition-colors h-full">
                  <div className="w-9 h-9 rounded-xl bg-[#EEF3F8] border border-[#DCE5EE] flex items-center justify-center mb-6">
                    <Icon className="w-4 h-4 text-[#4B6B94]" />
                  </div>

                  <div className="relative z-10">
                    <div className="text-4xl font-serif font-medium tracking-tight text-[#202124]">
                      <CountUpNumber value={stat.value} duration={1.1} />
                    </div>
                    <div className="mt-2 text-[10px] font-mono tracking-wider uppercase text-[#737780] font-semibold">
                      {stat.label} &bull; {stat.sublabel}
                    </div>
                  </div>

                  <div className="pointer-events-none absolute right-4 bottom-3 opacity-85">
                    <WatermarkChart type={stat.chartType} reduced={shouldReduceMotion} />
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
