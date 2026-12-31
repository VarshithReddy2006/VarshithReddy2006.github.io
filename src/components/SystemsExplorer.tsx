import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { portfolioData, Project } from '../data/portfolioData';
import { GithubIcon } from './SocialLinks';
import { MagneticButton, SpotlightCard, EASE_EDITORIAL } from '../lib/motion';

interface SystemsExplorerProps {
  onSelectProject?: (id: string) => void;
}

const commandPreviews: Record<string, string> = {
  aria: 'aria impact-check --pr 42 → 3 impacted modules (F1: 32.4%)',
  stratify: 'stratify reconcile --inv INV-884 → 0 arithmetic drift · SHA-256 ok',
  devtrack: 'GET /api/readiness → 1 MongoDB query · 20 contributors synced',
  'phishguard-ai': 'POST /predict → 58 URL features (<15ms) · GBC acc: 90.83%',
  'twiggy-genie': 'POST /mcp · place_order → blocked: DIET_VIOLATION (safe alt)',
  raileta: 'POST /v1/journeys/compare → BEST LOW-FOG PICK (P50: +14 min)',
};

const shortNames: Record<string, string> = {
  aria: 'ARIA — Repo Intelligence',
  stratify: 'Stratify — Trade AI OS',
  devtrack: 'DevTrack — Career OS',
  'phishguard-ai': 'PhishGuard AI — ML Security',
  'twiggy-genie': 'Twiggy Genie — MCP Agent',
  raileta: 'RailETA — AWS Serverless',
};

export const SystemsExplorer: React.FC<SystemsExplorerProps> = ({ onSelectProject }) => {
  const shouldReduceMotion = useReducedMotion();
  const projects = portfolioData.projects;
  const [activeId, setActiveId] = useState<string>(projects[0].id);

  const activeProject: Project =
    projects.find((p) => p.id === activeId) || projects[0];
  const activeCommand =
    commandPreviews[activeProject.id] ||
    `inspect ${activeProject.id} → ${activeProject.tags.slice(0, 3).join(' · ')}`;

  const [typedText, setTypedText] = useState<string>(activeCommand);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedText(activeCommand);
      return;
    }

    setTypedText('');
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 2;
      setTypedText(activeCommand.slice(0, idx));
      if (idx >= activeCommand.length) {
        window.clearInterval(interval);
      }
    }, 16);

    return () => window.clearInterval(interval);
  }, [activeCommand, shouldReduceMotion]);

  const handleOpenDetail = () => {
    if (onSelectProject) {
      onSelectProject(activeProject.id);
    } else {
      window.location.hash = `#project/${activeProject.id}`;
    }
  };

  const isFlagship = activeProject.id === 'aria';
  const hasValidGithub = Boolean(
    activeProject.links?.github &&
      activeProject.links.github !== '#' &&
      activeProject.links.github !== ''
  );
  const hasValidLive = Boolean(
    activeProject.links?.live &&
      activeProject.links.live !== '#' &&
      activeProject.links.live !== ''
  );

  return (
    <SpotlightCard className="bg-white border border-[#E3E0D9] rounded-3xl shadow-editorial">
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* Left Rail: All 6 Projects */}
      <div
        role="tablist"
        aria-label="Select a project to inspect"
        className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E3E0D9] bg-[#FAF9F6]/75 p-3 sm:p-4 lg:p-5 flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible"
      >
        <div className="hidden lg:flex items-center gap-2 px-3 pt-1 pb-2.5 mb-1 border-b border-[#E3E0D9]/70">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4B6B94]" />
          <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#737780] font-semibold">
            Select System ({projects.length})
          </span>
        </div>

        {projects.map((proj) => {
          const isActive = proj.id === activeProject.id;
          return (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(proj.id)}
              className={`relative text-left px-3.5 py-3 rounded-xl transition-colors flex-shrink-0 lg:flex-shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124] ${
                isActive
                  ? 'text-[#202124]'
                  : 'text-[#737780] hover:text-[#202124] hover:bg-[#F5F3EE]/80'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="unified-explorer-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#EEF3F8] to-[#F7F9FB] border border-[#DCE5EE]"
                  aria-hidden="true"
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="unified-explorer-bar"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  className="hidden lg:block absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-full bg-[#4B6B94]"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 flex items-start gap-2.5">
                <span
                  className={`text-xs font-mono font-bold mt-0.5 flex-shrink-0 ${
                    isActive ? 'text-[#4B6B94]' : 'text-[#9CA3AF]'
                  }`}
                >
                  {proj.number}
                </span>
                <div className="min-w-0">
                  <span className="text-xs sm:text-[13px] font-sans font-semibold block whitespace-nowrap lg:whitespace-normal leading-snug">
                    {shortNames[proj.id] || proj.title}
                  </span>
                  <span className="hidden lg:block text-[10px] font-mono text-[#737780] uppercase tracking-wider mt-0.5 truncate">
                    {proj.category}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Panel: Full Unified Project Detail Card */}
      <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: EASE_EDITORIAL }}
            className="flex flex-col flex-grow space-y-5"
          >
            {/* Top Row: Number, Category, Flagship Pill & Repo/Live Actions */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E3E0D9]">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-lg sm:text-xl font-serif font-semibold text-[#202124]">
                  {activeProject.number}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9C9D8]" />
                <span className="text-[11px] font-mono tracking-wider uppercase text-[#737780] font-medium">
                  {activeProject.category}
                </span>
                {isFlagship && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#202124] text-[#F5F3EE] text-[10px] font-mono uppercase tracking-wider font-semibold">
                    <Sparkles className="w-2.5 h-2.5 text-[#B9C9D8]" />
                    <span>Flagship</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {hasValidGithub && (
                  <a
                    href={activeProject.links!.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${activeProject.title} source code on GitHub`}
                    title="GitHub Repository"
                    className="p-2 text-[#737780] hover:text-[#202124] rounded-lg hover:bg-[#F5F3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124]"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {hasValidLive && (
                  <a
                    href={activeProject.links!.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live deployment for ${activeProject.title}`}
                    title="Live Application"
                    className="p-2 text-[#737780] hover:text-[#202124] rounded-lg hover:bg-[#F5F3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124]"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Live Spec Typewriter Bar */}
            <div className="rounded-xl border border-[#E3E0D9] bg-[#FAF9F6] overflow-hidden">
              <div className="flex items-center justify-between px-3.5 py-1.5 border-b border-[#E3E0D9] bg-[#F2EFE9]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#D5D2C8]" />
                  <span className="w-2 h-2 rounded-full bg-[#D5D2C8]" />
                  <span className="w-2 h-2 rounded-full bg-[#D5D2C8]" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#737780] flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-[#4B6B94]" />
                  <span>Live Spec Preview</span>
                </span>
              </div>
              <div className="px-4 py-2.5 font-mono text-xs text-[#202124] min-h-[38px] flex items-center overflow-x-auto">
                <span className="whitespace-nowrap">
                  {typedText}
                  {!shouldReduceMotion && typedText.length < activeCommand.length && (
                    <span className="inline-block w-1.5 h-3.5 ml-0.5 bg-[#4B6B94] animate-pulse align-middle" />
                  )}
                </span>
              </div>
            </div>

            {/* Title, Subtitle & Description */}
            <div className="space-y-2">
              <h3
                onClick={handleOpenDetail}
                className="text-2xl sm:text-3xl font-serif font-medium text-[#202124] tracking-tight hover:text-[#4B6B94] transition-colors cursor-pointer leading-snug"
              >
                {activeProject.title}
              </h3>
              <p className="text-xs font-mono text-[#7895B2] uppercase tracking-wider font-semibold">
                {activeProject.subtitle}
              </p>
              <p className="text-sm text-[#202124]/85 leading-relaxed font-sans pt-1">
                {activeProject.description}
              </p>
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[11px] font-mono text-[#202124] bg-[#F5F3EE] border border-[#E3E0D9] rounded-md tracking-tight"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Engineering Highlights */}
            {activeProject.highlights && activeProject.highlights.length > 0 && (
              <div className="space-y-2 bg-[#FAF9F6] p-4 rounded-xl border border-[#E3E0D9]/80">
                <span className="text-[10px] font-mono tracking-wider uppercase text-[#737780] block font-semibold">
                  Engineering Highlights
                </span>
                <ul className="space-y-2">
                  {activeProject.highlights.slice(0, 3).map((highlight, hIndex) => (
                    <li
                      key={hIndex}
                      className="text-xs sm:text-[13px] text-[#202124] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#7895B2] flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Primary CTA + Optional Secondary Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3 mt-auto">
              <MagneticButton strength={0.14}>
                <button
                  type="button"
                  onClick={handleOpenDetail}
                  aria-label={`View project details and architecture for ${activeProject.title}`}
                  className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#202124] text-[#F5F3EE] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#3C4043] transition-all shadow-sm group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124]"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B9C9D8] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </MagneticButton>

              {hasValidLive && (
                <a
                  href={activeProject.links!.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-[#E3E0D9] text-[#202124] text-xs font-mono uppercase tracking-wider font-semibold hover:border-[#4B6B94] hover:text-[#4B6B94] transition-colors"
                >
                  <span>Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {activeProject.timeline && (
                <span className="ml-auto text-xs font-mono text-[#737780] hidden sm:inline">
                  {activeProject.timeline}
                </span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
    </SpotlightCard>
  );
};
