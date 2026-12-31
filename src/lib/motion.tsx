import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_CRISP = [0.16, 1, 0.3, 1] as const;
export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};
export const VIEWPORT_ONCE = { once: true, margin: '-72px' } as const;

interface MaskTextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Slides text upward from behind an invisible baseline mask (editorial title reveal).
 */
export const MaskTextReveal: React.FC<MaskTextRevealProps> = ({
  children,
  delay = 0,
  className = '',
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '108%', opacity: 0.01 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : { whileInView: { y: '0%', opacity: 1 }, viewport: VIEWPORT_ONCE })}
        transition={{
          duration: 0.68,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Adds a subtle desktop-only magnetic pull toward the cursor.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.18,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * strength)));
    y.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

/**
 * Renders a whisper-soft cursor-tracked radial glow inside card boundaries.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(120, 149, 178, 0.12)',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 hidden md:block z-0"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface CountUpNumberProps {
  value: number;
  duration?: number;
  className?: string;
}

/**
 * Decelerating count-up animation with tabular numerals for zero horizontal jitter.
 */
export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  value,
  duration = 1.05,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState<string>(
    shouldReduceMotion ? value.toLocaleString('en-US') : '0'
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value.toLocaleString('en-US'));
      return;
    }
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest).toLocaleString('en-US'));
      },
    });

    return () => controls.stop();
  }, [value, duration, isInView, shouldReduceMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};
