/**
 * Mobile & Responsive Hub Pages for "Belajar" and "Praktik"
 * Belajar renders the winding StudyPath roadmap.
 * Praktik renders the featured "Latihan hari ini" card, aligned 2-column practice tiles,
 * "Lanjutkan" resume row (when available), and event-driven "Misi hari ini" checklist.
 */

import React, { useLayoutEffect, useRef, useState } from 'react';
import { PageId, PracticeType, UserProgress } from '../../types';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Circle,
  Headphones,
  MessageCircle,
  Mic,
  Play,
  Sparkles,
} from 'lucide-react';
import { buildStudyPathNodes } from '../belajar/studyPathData';
import { ContinueCard } from '../belajar/ContinueCard';
import { StudyPath } from '../belajar/StudyPath';
import { LatihanHariIniModal } from '../praktik/LatihanHariIniModal';
import {
  ResolvedContinuePracticeItem,
  resolveContinuePracticeItem,
  resolveDailyMissions,
} from '../../utils/progressMetrics';

interface MenuHubPageProps {
  mode: 'belajar' | 'praktik';
  onNavigate: (page: PageId) => void;
  onResumePractice?: (item: ResolvedContinuePracticeItem) => void;
  progress: UserProgress;
  onProgressUpdated?: (newProgress: UserProgress) => void;
  totalCounts: {
    kanji: number;
    vocab: number;
    grammar: number;
    situasi: number;
  };
}

interface PracticeTileConfig {
  id: PageId;
  title: string;
  subtitle: string;
  ariaLabel: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PRACTICE_TILES: PracticeTileConfig[] = [
  {
    id: 'listening',
    title: 'Choukai',
    subtitle: 'Menyimak dan shadowing',
    ariaLabel: 'Buka Choukai: Menyimak dan shadowing',
    icon: Headphones,
  },
  {
    id: 'speaking',
    title: 'Kaiwa',
    subtitle: 'Rekam dan koreksi',
    ariaLabel: 'Buka Kaiwa: Rekam dan koreksi',
    icon: Mic,
  },
  {
    id: 'jlpt',
    title: 'Simulasi JLPT',
    subtitle: 'Ujian N3 berwaktu',
    ariaLabel: 'Buka Simulasi JLPT: Ujian N3 berwaktu',
    icon: Award,
  },
  {
    id: 'situasi',
    title: 'Situasi Nyata',
    subtitle: 'Dialog interaktif',
    ariaLabel: 'Buka Situasi Nyata: Dialog interaktif',
    icon: MessageCircle,
  },
];

function getPracticeIcon(type: PracticeType) {
  switch (type) {
    case 'listening':
      return Headphones;
    case 'speaking':
      return Mic;
    case 'jlpt':
      return Award;
    case 'situasi':
      return MessageCircle;
  }
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const PraktikHub: React.FC<{
  progress: UserProgress;
  onNavigate: (page: PageId) => void;
  onResumePractice?: (item: ResolvedContinuePracticeItem) => void;
  onProgressUpdated?: (newProgress: UserProgress) => void;
}> = ({ progress, onNavigate, onResumePractice, onProgressUpdated }) => {
  const [prefersReduced] = useState<boolean>(() => getPrefersReducedMotion());
  const [isDailySessionOpen, setIsDailySessionOpen] = useState<boolean>(false);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  const continueItem = resolveContinuePracticeItem(progress);
  const missions = resolveDailyMissions(progress);

  useLayoutEffect(() => {
    const visibleEls = itemRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (prefersReduced) {
      visibleEls.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0, 0, 0)';
      });
      return;
    }

    const animations: Animation[] = [];
    const fallbackTimers: number[] = [];
    let cancelled = false;

    visibleEls.forEach((el, idx) => {
      const delay = idx * 55;
      const duration = 260;

      if (typeof el.animate === 'function') {
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            delay,
            duration,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          }
        );
        anim.onfinish = () => {
          if (!cancelled) {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';
          }
        };
        animations.push(anim);
      } else {
        const timer = window.setTimeout(() => {
          if (!cancelled) {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';
          }
        }, delay);
        fallbackTimers.push(timer);
      }
    });

    return () => {
      cancelled = true;
      fallbackTimers.forEach((t) => window.clearTimeout(t));
      animations.forEach((anim) => {
        try {
          anim.cancel();
        } catch {}
      });
    };
  }, [prefersReduced]);

  const initialCardStyle: React.CSSProperties | undefined = prefersReduced
    ? undefined
    : { opacity: 0, transform: 'translate3d(0, 8px, 0)' };

  const ContinueIcon = continueItem ? getPracticeIcon(continueItem.type) : Headphones;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Featured Top Card: Latihan hari ini */}
      <button
        ref={(el) => {
          itemRefs.current[0] = el;
        }}
        type="button"
        onClick={() => setIsDailySessionOpen(true)}
        aria-label="Mulai Latihan hari ini: sesi singkat 10 menit menyimak, bicara, lalu kuis singkat"
        style={initialCardStyle}
        className="group w-full min-h-[88px] rounded-2xl bg-[#e5365a] hover:bg-[#d42b4e] border border-[#f5748f]/40 p-4 sm:p-5 text-left flex items-center justify-between gap-4 shadow-md transition-colors duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c36a]"
      >
        <div className="min-w-0 space-y-1">
          <span className="block text-[11px] font-semibold text-white/90 tracking-wide">
            Sesi singkat ~10 menit
          </span>
          <h1 className="text-lg sm:text-xl font-bold text-white leading-snug">
            Latihan hari ini
          </h1>
          <p className="text-xs text-white/90 leading-snug">
            Menyimak, bicara, lalu kuis singkat
          </p>
        </div>

        <span
          aria-hidden="true"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-white text-[#e5365a] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 ease-out group-hover:scale-105"
        >
          <Play size={20} className="fill-current translate-x-[1px]" />
        </span>
      </button>

      {/* 2-Column Aligned Practice Grid (top-aligned contents so row titles stay level) */}
      <section
        aria-label="Menu Latihan Praktik"
        className="grid grid-cols-2 gap-3 sm:gap-4"
      >
        {PRACTICE_TILES.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              ref={(el) => {
                itemRefs.current[idx + 1] = el;
              }}
              type="button"
              onClick={() => onNavigate(tile.id)}
              aria-label={tile.ariaLabel}
              style={initialCardStyle}
              className="group min-h-[132px] rounded-2xl bg-[#16264a] border border-[#2a3d6b] hover:border-[#e5365a]/75 p-4 text-left flex flex-col justify-start items-start gap-3 transition-colors duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5365a]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] text-[#e6c36a] group-hover:text-[#e5365a] flex items-center justify-center shrink-0 transition-colors duration-200">
                <Icon size={20} />
              </div>

              <div className="min-w-0 w-full space-y-0.5">
                <h2 className="text-sm sm:text-base font-bold text-[#F4F1EB] leading-snug">
                  {tile.title}
                </h2>
                <p className="text-xs text-[#9AAAC5] leading-snug">
                  {tile.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      {/* 1b. Section "Lanjutkan" — hidden completely when user has never practiced */}
      {continueItem && (
        <section
          ref={(el) => {
            itemRefs.current[5] = el;
          }}
          aria-label="Lanjutkan latihan terakhir"
          style={initialCardStyle}
          className="space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h2 className="text-sm font-bold text-[#F4F1EB]">Lanjutkan</h2>
            {continueItem.isFallbackNext && (
              <span className="text-[11px] font-medium text-[#e6c36a]">
                Latihan berikutnya
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (onResumePractice) {
                onResumePractice(continueItem);
              } else {
                onNavigate(continueItem.pageId);
              }
            }}
            aria-label={`Lanjutkan ${continueItem.title}, ${continueItem.positionLabel}`}
            className="group w-full min-h-[64px] rounded-2xl bg-[#16264a] border border-[#2a3d6b] hover:border-[#e5365a]/75 px-4 py-3 text-left flex items-center gap-3.5 transition-colors duration-200 active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c36a]"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] text-[#e6c36a] group-hover:text-[#e5365a] flex items-center justify-center shrink-0 transition-colors duration-200">
              <ContinueIcon size={19} aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="text-sm font-bold text-[#F4F1EB] truncate leading-snug">
                {continueItem.title}
              </div>

              <div
                aria-hidden="true"
                className="w-full h-1.5 rounded-full bg-[#0f1a33] overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-transform duration-300 origin-left ${
                    continueItem.isFallbackNext ? 'bg-[#e6c36a]/70' : 'bg-[#e5365a]'
                  }`}
                  style={{
                    transform: `scaleX(${Math.max(
                      continueItem.progressRatio,
                      continueItem.isFallbackNext ? 0.08 : 0.06
                    )})`,
                  }}
                />
              </div>

              <div className="text-xs text-[#9AAAC5] tabular-nums truncate">
                {continueItem.positionLabel}
              </div>
            </div>

            <ChevronRight
              size={18}
              aria-hidden="true"
              className="text-[#9AAAC5] group-hover:text-[#F4F1EB] group-hover:translate-x-0.5 transition-transform duration-200 shrink-0"
            />
          </button>
        </section>
      )}

      {/* 1c. Section "Misi hari ini" — strictly event-driven from real study activities */}
      <section
        ref={(el) => {
          itemRefs.current[continueItem ? 6 : 5] = el;
        }}
        aria-label="Misi hari ini"
        style={initialCardStyle}
        className="space-y-2.5"
      >
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="text-sm font-bold text-[#F4F1EB]">Misi hari ini</h2>
            {missions.allCompleted && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e6c36a]">
                <Sparkles size={13} aria-hidden="true" />
                <span>Selesai semua</span>
              </span>
            )}
          </div>
          <span
            aria-label={`${missions.completedCount} dari ${missions.totalCount} misi selesai`}
            className={`text-xs font-mono font-semibold tabular-nums ${
              missions.allCompleted ? 'text-[#e6c36a]' : 'text-[#9AAAC5]'
            }`}
          >
            {missions.completedCount} / {missions.totalCount}
          </span>
        </div>

        <div
          className={`rounded-2xl bg-[#16264a] border overflow-hidden divide-y divide-[#2a3d6b]/70 ${
            missions.allCompleted
              ? 'border-[#e6c36a]/60 animate-mission-celebrate motion-reduce:animate-none'
              : 'border-[#2a3d6b]'
          }`}
        >
          {missions.items.map((mission) => {
            if (mission.completed) {
              return (
                <div
                  key={mission.id}
                  aria-label={`${mission.title}: selesai ${mission.current} dari ${mission.target}`}
                  className="min-h-[48px] px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2
                      size={18}
                      aria-hidden="true"
                      className="text-[#e6c36a] shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-medium text-[#8DA2C4] line-through truncate">
                      {mission.title}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold tabular-nums text-[#e6c36a] shrink-0">
                    {mission.current} / {mission.target}
                  </span>
                </div>
              );
            }

            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => onNavigate(mission.targetPage)}
                aria-label={`${mission.ariaLabel} (${mission.current} dari ${mission.target})`}
                className="group w-full min-h-[48px] px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-white/[0.04] active:scale-[0.99] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e6c36a]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Circle
                    size={18}
                    aria-hidden="true"
                    className="text-[#8DA2C4] group-hover:text-[#e5365a] transition-colors shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-[#F4F1EB] truncate">
                    {mission.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono font-medium tabular-nums text-[#9AAAC5]">
                    {mission.current} / {mission.target}
                  </span>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className="text-[#8DA2C4] group-hover:text-[#F4F1EB] group-hover:translate-x-0.5 transition-transform"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <LatihanHariIniModal
        isOpen={isDailySessionOpen}
        onClose={() => setIsDailySessionOpen(false)}
        progress={progress}
        onProgressUpdated={(nextProgress) => {
          if (onProgressUpdated) onProgressUpdated(nextProgress);
        }}
      />
    </div>
  );
};

export const MenuHubPage: React.FC<MenuHubPageProps> = ({
  mode,
  onNavigate,
  onResumePractice,
  progress,
  onProgressUpdated,
  totalCounts,
}) => {
  if (mode === 'belajar') {
    const { nodes, activeNode, activeIndex } = buildStudyPathNodes(
      progress,
      totalCounts
    );

    return (
      <div className="w-full max-w-[460px] mx-auto space-y-4">
        <ContinueCard activeNode={activeNode} onContinue={onNavigate} />
        <StudyPath
          nodes={nodes}
          activeIndex={activeIndex}
          onSelectNode={onNavigate}
        />
      </div>
    );
  }

  return (
    <PraktikHub
      progress={progress}
      onNavigate={onNavigate}
      onResumePractice={onResumePractice}
      onProgressUpdated={onProgressUpdated}
    />
  );
};
