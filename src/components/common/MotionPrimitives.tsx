import React, { useEffect, useRef, useState } from 'react';

type RevealCallback = () => void;

const revealCallbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            const cb = revealCallbacks.get(entry.target);
            if (cb) {
              cb();
              revealCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -10px 0px',
        threshold: 0.03,
      }
    );
  }
  return sharedObserver;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerIndex?: number;
  staggerMs?: number;
  maxDelayMs?: number;
  as?: 'div' | 'section';
}

/**
 * Scroll-triggered fade-in + slide-up using a single shared IntersectionObserver.
 * Animates only GPU-composited `transform` and `opacity` (300ms ease-out).
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  staggerIndex = 0,
  staggerMs = 60,
  maxDelayMs = 360,
  as = 'div',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    const observer = getSharedObserver();
    if (!node || !observer) {
      setIsVisible(true);
      return;
    }

    revealCallbacks.set(node, () => setIsVisible(true));
    observer.observe(node);

    // Safety fallback so offscreen-edge elements never stay invisible on edge browsers
    const safetyTimer = window.setTimeout(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        setIsVisible(true);
        revealCallbacks.delete(node);
        observer.unobserve(node);
      }
    }, 650);

    return () => {
      window.clearTimeout(safetyTimer);
      revealCallbacks.delete(node);
      observer.unobserve(node);
    };
  }, [isVisible]);

  const delayMs = Math.min(Math.max(0, staggerIndex) * staggerMs, maxDelayMs);
  const Tag = as;

  return (
    <Tag
      ref={ref as any}
      style={!isVisible && delayMs > 0 ? undefined : { transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

interface ScaleProgressBarProps {
  value: number;
  max?: number;
  minVisibleRatio?: number;
  trackClassName?: string;
  fillClassName?: string;
  ariaLabel?: string;
}

/**
 * GPU-accelerated progress bar animating via transform: scaleX(...) rather than layout width.
 */
export const ScaleProgressBar: React.FC<ScaleProgressBarProps> = ({
  value,
  max = 100,
  minVisibleRatio = 0,
  trackClassName = 'w-full h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden',
  fillClassName = 'h-full w-full rounded-full bg-[#C8102E]',
  ariaLabel,
}) => {
  const safeMax = Math.max(1, max);
  const rawRatio = Math.min(1, Math.max(0, value / safeMax));
  const targetRatio = value > 0 ? Math.max(rawRatio, minVisibleRatio) : 0;

  return (
    <div
      className={trackClassName}
      role={ariaLabel ? 'progressbar' : undefined}
      aria-label={ariaLabel}
      aria-valuemin={ariaLabel ? 0 : undefined}
      aria-valuemax={ariaLabel ? safeMax : undefined}
      aria-valuenow={ariaLabel ? Math.round(value) : undefined}
    >
      <div
        className={`${fillClassName} origin-left transition-transform duration-500 ease-out motion-reduce:transition-none`}
        style={{ transform: `scaleX(${targetRatio})` }}
      />
    </div>
  );
};

interface CountUpNumberProps {
  target: number;
  durationMs?: number;
  suffix?: string;
  className?: string;
}

/**
 * Smooth ease-out count-up animation from 0 to target (default 800ms).
 */
export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  target,
  durationMs = 800,
  suffix = '',
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion() ? target : 0
  );

  useEffect(() => {
    if (prefersReducedMotion() || target <= 0) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * target));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayValue(0);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span className={`tabular-nums ${className}`}>
      {displayValue}
      {suffix}
    </span>
  );
};

interface SkeletonLineProps {
  className?: string;
}

export const SkeletonLine: React.FC<SkeletonLineProps> = ({
  className = 'h-3 w-full rounded-md bg-stone-200 dark:bg-stone-700/70',
}) => (
  <div
    aria-hidden="true"
    className={`animate-pulse motion-reduce:animate-none ${className}`}
  />
);

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`p-4 rounded-2xl bg-white dark:bg-[#131B2E] border border-stone-200/80 dark:border-stone-800 space-y-3 animate-pulse motion-reduce:animate-none ${className}`}
  >
    <div className="h-3 w-1/3 rounded bg-stone-200 dark:bg-stone-700/70" />
    <div className="h-6 w-2/3 rounded bg-stone-200 dark:bg-stone-700/70" />
    <div className="h-3 w-full rounded bg-stone-100 dark:bg-stone-800" />
  </div>
);
