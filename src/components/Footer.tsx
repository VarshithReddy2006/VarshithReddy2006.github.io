import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../lib/motion';

interface FooterProps {
  onOpenContact?: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const shouldReduceMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0.1, 1], [0.25, 0.92]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer ref={footerRef} className="relative bg-[#1A1D21] text-[#F5F3EE] pt-16 sm:pt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* 4-Column Directory */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10"
        >
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#F5F3EE] text-[#1A1D21] flex items-center justify-center font-serif text-xs font-semibold">
                VR
              </span>
              <span className="font-serif text-base font-medium text-[#F5F3EE]">
                {portfolioData.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-xs leading-relaxed font-sans">
              Software &amp; AI Engineer. Building MCP agents, developer tools, and resilient cloud systems.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#9CA3AF] block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-[#E5E7EB]">
              <li><a href="#about" className="hover:text-[#B9C9D8] transition-colors">About</a></li>
              <li><a href="#featured-work" className="hover:text-[#B9C9D8] transition-colors">Projects</a></li>
              <li><a href="#experience" className="hover:text-[#B9C9D8] transition-colors">Experience</a></li>
              <li><a href="#achievements" className="hover:text-[#B9C9D8] transition-colors">Achievements</a></li>
              <li><a href="#contact" className="hover:text-[#B9C9D8] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Resumes */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#9CA3AF] block">
              Resumes
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-[#E5E7EB]">
              {portfolioData.resumes.map((resume) => (
                <li key={resume.id}>
                  <a
                    href={resume.pdfPath}
                    download={resume.downloadFilename}
                    className="inline-flex items-center gap-1.5 hover:text-[#B9C9D8] transition-colors"
                  >
                    <span>{resume.label} Resume</span>
                    <Download className="w-3.5 h-3.5 text-[#7895B2]" />
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#9CA3AF] hover:text-[#F5F3EE] transition-colors pt-1"
                >
                  <span>Preview Both Tracks</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#9CA3AF] block">
              Connect
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-[#E5E7EB]">
              {portfolioData.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#B9C9D8] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Utility Row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <span className="font-mono">
            &copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </span>

          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] hidden sm:inline">
              Built with React, Vite &amp; Tailwind
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[#F5F3EE] hover:border-[#B9C9D8] hover:text-[#B9C9D8] transition-colors text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9C9D8]"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Giant Masked Outlined SVG Wordmark with Scroll Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: wordmarkY, opacity: wordmarkOpacity }}
        className="w-full overflow-hidden select-none pointer-events-none pt-2 -mb-2 sm:-mb-5 will-change-transform [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.95)_10%,transparent_92%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.95)_10%,transparent_92%)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 185"
          className="w-full h-auto block"
          preserveAspectRatio="xMidYMax meet"
        >
          <text
            x="50%"
            y="162"
            textAnchor="middle"
            fill="none"
            stroke="#7895B2"
            strokeWidth="1.6"
            strokeOpacity="0.72"
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
              fontSize: '188px',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            VARSHITH
          </text>
        </svg>
      </motion.div>
    </footer>
  );
};
