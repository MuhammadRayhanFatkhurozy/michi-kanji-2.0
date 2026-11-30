import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PageId } from '../types';
import {
  BELAJAR_PAGE_IDS,
  PRAKTIK_PAGE_IDS,
  PROFIL_PAGE_IDS,
} from '../config/menuItems';

/**
 * Tab order left-to-right:
 * 0: Beranda (/ / #dashboard)
 * 1: Belajar (#belajar + learning modules)
 * 2: Praktik (#praktik + practice & evaluation modules)
 * 3: Progres (#progress)
 * 4: Profil (#settings, #about)
 */
const getTabIndex = (page: PageId): number => {
  if (page === 'dashboard') return 0;
  if (BELAJAR_PAGE_IDS.includes(page)) return 1;
  if (PRAKTIK_PAGE_IDS.includes(page)) return 2;
  if (page === 'progress') return 3;
  if (PROFIL_PAGE_IDS.includes(page)) return 4;
  return -1;
};

interface SakuraWindProps {
  currentPage: PageId;
}

interface BurstState {
  id: number;
  dir: 'ltr' | 'rtl';
}

export const SakuraWind: React.FC<SakuraWindProps> = ({ currentPage }) => {
  const prevIndexRef = useRef<number>(getTabIndex(currentPage));
  const [burst, setBurst] = useState<BurstState | null>(null);

  useEffect(() => {
    const from = prevIndexRef.current;
    const to = getTabIndex(currentPage);
    prevIndexRef.current = to;

    if (from === to || from < 0 || to < 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    setBurst({ id: Date.now(), dir: to > from ? 'ltr' : 'rtl' });
    const timer = window.setTimeout(() => setBurst(null), 1300);
    return () => window.clearTimeout(timer);
  }, [currentPage]);

  const petals = useMemo(
    () =>
      burst
        ? Array.from({ length: 24 }, () => ({
            y: Math.random() * 100,
            s: 10 + Math.random() * 12,
            d: 0.8 + Math.random() * 0.5,
            delay: Math.random() * 0.25,
            drift: (Math.random() - 0.5) * 160,
            rot: 180 + Math.random() * 540,
          }))
        : [],
    [burst?.id]
  );

  if (!burst) return null;

  return (
    <div
      key={burst.id}
      data-wind-dir={burst.dir}
      className={`wind-layer ${burst.dir}`}
      aria-hidden="true"
    >
      {[18, 45, 72].map((y) => (
        <span key={y} className="streak" style={{ top: `${y}%` }} />
      ))}
      {petals.map((p, i) => {
        const style: React.CSSProperties & Record<string, string> = {
          '--y': `${p.y}vh`,
          '--s': `${p.s}px`,
          '--d': `${p.d}s`,
          '--delay': `${p.delay}s`,
          '--drift': `${p.drift}px`,
          '--rot': `${p.rot}deg`,
        };
        return <span key={i} className="petal" style={style} />;
      })}
    </div>
  );
};

export default SakuraWind;
