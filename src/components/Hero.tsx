import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useTransform, useSpring, useScroll, Variants } from 'framer-motion';
import { ArrowRight, ArrowDown, FileText, UserCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';
import { MaskTextReveal, MagneticButton, EASE_EDITORIAL } from '../lib/motion';

const kineticRoles = [
  'AI Systems',
  'MCP Agents',
  'Backend APIs',
  'Cloud Serverless',
];

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imageError, setImageError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax layers for editorial depth
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const pill1Y = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const pill2Y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const pill3Y = useTransform(scrollYProgress, [0, 1], [0, -14]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % kineticRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  // 3D Perspective interactive tilt on portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 24,
  });

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePortraitMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('featured-work');
    if (element) {
      const headerOffset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.45,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="scroll-mt-24 pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14 border-b border-[#E3E0D9] bg-[#F5F3EE] relative overflow-hidden"
    >
      {/* Subtle architectural square grid fading smoothly at the edges with gentle parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gridY }}
        className="pointer-events-none absolute inset-0 hero-arch-grid opacity-80 will-change-transform"
        aria-hidden="true"
      />

      {/* Decorative ambient background accents with gentle breathing loops */}
      <motion.div
        animate={shouldReduceMotion ? {} : { x: [0, 20, 0], y: [0, -16, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-6 w-96 lg:w-[30rem] h-96 lg:h-[30rem] bg-[#B9C9D8]/30 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        animate={shouldReduceMotion ? {} : { x: [0, -16, 0], y: [0, 18, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-4 w-72 h-72 bg-[#E3E0D9]/30 rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center"
        >
          {/* Left Column: Typography, Introduction, Actions & Socials (6 cols) */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center relative z-20">
            {/* Eyebrow / Supertitle */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-3.5 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4B6B94]" />
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase text-[#525866] font-semibold">
                {portfolioData.role}
              </span>
            </motion.div>

            {/* Main Editorial Headline: Masked baseline reveal + SVG underline draw */}
            <div className="relative mb-5 sm:mb-6">
              <h1 className="text-[clamp(2.6rem,4.5vw,5.1rem)] font-serif font-normal tracking-[-0.03em] text-[#202124] leading-[1.04]">
                <MaskTextReveal immediate delay={0.05}>
                  <span className="block whitespace-nowrap">Shavva Varshith</span>
                </MaskTextReveal>
                <MaskTextReveal immediate delay={0.16}>
                  <span className="relative inline-block text-[#4B6B94]">
                    Reddy
                    {/* Refined hand-drawn underline drawing left-to-right */}
                    <svg
                      className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-2.5 sm:h-3 text-[#7895B2]/60 pointer-events-none"
                      viewBox="0 0 240 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M3 11.5C65 3.5 175 4 237 13"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: shouldReduceMotion ? 0.01 : 0.9, delay: 0.48, ease: EASE_EDITORIAL }}
                      />
                    </svg>
                  </span>
                </MaskTextReveal>
              </h1>
            </div>

            {/* Fixed-width Kinetic Specialty Swapper (Zero Layout Shift) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <span className="text-sm sm:text-base font-medium text-[#202124]">
                Building
              </span>
              <span className="inline-flex items-center justify-center min-w-[162px] h-9 px-3.5 rounded-full bg-white/90 border border-[#D7E0EA] shadow-sm overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={kineticRoles[roleIndex]}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                    transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="text-xs sm:text-[13px] font-mono font-semibold text-[#4B6B94] whitespace-nowrap"
                  >
                    {kineticRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Core Introduction */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg lg:text-[1.125rem] text-[#202124]/85 leading-[1.62] max-w-lg mb-7 sm:mb-8 font-sans"
            >
              {portfolioData.introduction}
            </motion.p>

            {/* Actions: Magnetic Explore My Work & View Resumes */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 sm:gap-3.5 mb-7 sm:mb-8"
            >
              <MagneticButton>
                <a
                  href="#featured-work"
                  onClick={handleScrollToWork}
                  className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 h-12 rounded-full bg-[#202124] text-[#FAF9F6] text-sm font-semibold tracking-wide hover:bg-[#34373C] active:scale-[0.98] shadow-sm hover:shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EE] group"
                >
                  {/* Cinematic shimmer light sweep reflection */}
                  {!shouldReduceMotion && (
                    <span
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 text-[#FAF9F6] group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.14}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-[#D2CEC4] text-[#202124] text-sm font-semibold tracking-wide hover:border-[#202124] hover:bg-white active:scale-[0.98] shadow-sm hover:shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202124] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EE] group"
                >
                  <FileText className="w-4 h-4 text-[#525866] group-hover:text-[#202124] transition-colors" />
                  <span>View Resumes</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#525866] group-hover:text-[#202124] group-hover:translate-y-0.5 transition-transform" />
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social Links Row with Clean Accent */}
            <motion.div variants={itemVariants} className="relative pt-1 flex items-center gap-6">
              <div>
                <span className="block text-[10.5px] font-mono tracking-[0.16em] uppercase text-[#737780] font-semibold mb-2.5">
                  CONNECT WITH ME
                </span>
                <SocialLinks
                  socials={portfolioData.socials}
                  variant="cards"
                  email={portfolioData.email}
                />
              </div>

              {/* Faint code watermark positioned cleanly beside social cards */}
              <div
                className="text-3xl font-mono text-[#7895B2]/20 font-light select-none pointer-events-none hidden sm:block self-end pb-1"
                aria-hidden="true"
              >
                &lt;/&gt;
              </div>
            </motion.div>
          </div>

          {/* Right Column: Prominent Portrait & Balanced Accents (6 cols) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end relative mt-2 lg:mt-0"
          >
            {/* 4-point Star Sparkle near Top Right with continuous slow 360-degree rotation */}
            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
              className="absolute -top-2 right-6 sm:right-10 lg:right-8 text-[#4B6B94] opacity-50 select-none pointer-events-none z-10"
              aria-hidden="true"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </motion.div>

            {/* Portrait Image Container: Interactive 3D perspective tilt + Scroll Parallax Floating Metric Pills */}
            <motion.div
              style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="relative w-full max-w-[22rem] sm:max-w-md lg:max-w-[31rem] xl:max-w-[34rem] [perspective:1000px]"
            >
              {/* Floating Metric Pill 1 — Top Left */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -14 }}
                animate={{ opacity: 1, x: 0 }}
                style={shouldReduceMotion ? undefined : { y: pill1Y }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.35, duration: 0.5, ease: EASE_EDITORIAL }}
                className="hidden md:flex items-center gap-2 absolute top-14 -left-8 lg:-left-12 z-20 will-change-transform"
              >
                <div className="px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E3E0D9] shadow-md text-[11px] font-mono whitespace-nowrap">
                  <strong className="text-[#202124]">LeetCode 1,850</strong>
                  <span className="text-[#7895B2]"> &middot; Top 6.58%</span>
                </div>
                <span className="w-7 border-t border-dashed border-[#7895B2]/70" aria-hidden="true" />
                <span className="w-2 h-2 rounded-full bg-[#4B6B94] shadow-sm" aria-hidden="true" />
              </motion.div>

              {/* Floating Metric Pill 2 — Right Side (clean, no dot/line over portrait) */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 14 }}
                animate={{ opacity: 1, x: 0 }}
                style={shouldReduceMotion ? undefined : { y: pill2Y }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.48, duration: 0.5, ease: EASE_EDITORIAL }}
                className="hidden md:flex items-center absolute top-[44%] -right-8 lg:-right-16 z-20 will-change-transform"
              >
                <div className="px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#E3E0D9] shadow-md text-[11px] font-mono whitespace-nowrap">
                  <strong className="text-[#202124]">NSoC #7 Kernel</strong>
                  <span className="text-[#7895B2]"> &middot; 497 PRs</span>
                </div>
              </motion.div>

              {/* Floating Metric Pill 3 — Bottom Left */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                style={shouldReduceMotion ? undefined : { y: pill3Y }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.6, duration: 0.5, ease: EASE_EDITORIAL }}
                className="hidden md:flex items-center gap-2 absolute bottom-14 -left-4 lg:-left-6 z-20 will-change-transform"
              >
                <div className="px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E3E0D9] shadow-md text-[11px] font-mono whitespace-nowrap">
                  <strong className="text-[#202124]">{portfolioData.projects.length} Shipped Systems</strong>
                </div>
                <span className="w-6 border-t border-dashed border-[#7895B2]/70" aria-hidden="true" />
                <span className="w-2 h-2 rounded-full bg-[#4B6B94] shadow-sm" aria-hidden="true" />
              </motion.div>

              <motion.div
                style={shouldReduceMotion ? undefined : { y: portraitY, scale: portraitScale }}
                className="relative overflow-hidden will-change-transform [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]"
              >
                <div className="relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_82%,transparent_100%)]">
                {!imageError ? (
                  <img
                    src={portfolioData.portraitPath}
                    alt={`Portrait of ${portfolioData.name}`}
                    onError={() => setImageError(true)}
                    className="w-full h-auto object-contain object-bottom contrast-[1.02] filter transition-transform duration-300"
                    loading="eager"
                    width={1024}
                    height={844}
                  />
                ) : (
                  /* Graceful Editorial Fallback */
                  <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-b from-[#FAF9F6] to-[#ECE9E1] border border-[#E3E0D9] p-8 flex flex-col justify-between text-[#202124]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#737780]">
                        Portrait Slot
                      </span>
                      <UserCheck className="w-5 h-5 text-[#737780]" />
                    </div>
                    <div className="text-center py-6">
                      <div className="w-20 h-20 mx-auto rounded-full bg-[#202124] text-[#F5F3EE] flex items-center justify-center font-serif text-2xl font-semibold mb-3">
                        VR
                      </div>
                      <h3 className="font-serif text-xl font-medium">{portfolioData.name}</h3>
                      <p className="text-xs font-mono text-[#737780] mt-1">{portfolioData.role}</p>
                    </div>
                    <div className="text-center text-xs font-mono text-[#737780]">
                      Expected path: {portfolioData.portraitPath}
                    </div>
                  </div>
                )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
