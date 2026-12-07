/**
 * Progress Dashboard Page (Progres)
 * Dark Navy summary ring (JLPT N3 target), 13-week local-timezone activity heatmap,
 * active days & longest streak stats, and 2-column material mastery breakdown.
 */

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Flame, X } from 'lucide-react';
import { GrammarPoint, KanjiItem, UserProgress, VocabItem } from '../../types';
import { getCompletedSituasiCount } from '../../services/storageService';
import {
  build13WeekHeatmap,
  computeActivityStats,
  HeatmapDayCell,
  HeatmapIntensityLevel,
} from '../../utils/activityHistory';
import { ScaleProgressBar } from '../common/MotionPrimitives';
import {
  computeJlptRoadmapProgress,
  formatProgressPercent,
} from '../../utils/progressMetrics';

interface ProgressPageProps {
  progress: UserProgress;
  kanjiList: KanjiItem[];
  vocabList: VocabItem[];
  grammarList: GrammarPoint[];
  totalSituasiCount?: number;
}

const HEATMAP_LEVEL_CLASSES: Record<HeatmapIntensityLevel, string> = {
  0: 'bg-[#0f1a33] border-[#2a3d6b]',
  1: 'bg-[#561d37] border-[#712748]',
  2: 'bg-[#8c2544] border-[#a83155]',
  3: 'bg-[#bf2d4f] border-[#da3a60]',
  4: 'bg-[#e5365a] border-[#ff6b89]',
};

const WEEKDAY_AXIS_LABELS: Array<{ row: number; label: string }> = [
  { row: 0, label: 'Sen' },
  { row: 1, label: '' },
  { row: 2, label: 'Rab' },
  { row: 3, label: '' },
  { row: 4, label: 'Jum' },
  { row: 5, label: '' },
  { row: 6, label: '' },
];

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  progress,
  kanjiList,
  vocabList,
  grammarList,
  totalSituasiCount = 10,
}) => {
  const [prefersReduced] = useState<boolean>(() => getPrefersReducedMotion());
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  const roadmap = useMemo(
    () =>
      computeJlptRoadmapProgress(progress, {
        kanji: kanjiList.length,
        vocab: vocabList.length,
        grammar: grammarList.length,
        situasi: totalSituasiCount,
      }),
    [progress, kanjiList.length, vocabList.length, grammarList.length, totalSituasiCount]
  );

  const completedSituasiCount = roadmap.completedSituasi;
  const totalUnits = roadmap.totalUnits;
  const completedUnits = roadmap.completedUnits;
  const overallRawPct = roadmap.percent.rawPercent;
  const overallPctLabel = roadmap.percent.label;

  const stats = useMemo(
    () => computeActivityStats(progress.dailyActivityLog),
    [progress.dailyActivityLog]
  );

  const heatmap = useMemo(
    () => build13WeekHeatmap(progress.dailyActivityLog),
    [progress.dailyActivityLog]
  );

  const selectedCell: HeatmapDayCell | null = useMemo(() => {
    if (!selectedDateKey) return null;
    for (const week of heatmap.weeks) {
      const found = week.find((cell) => cell.dateKey === selectedDateKey && !cell.isFuture);
      if (found) return found;
    }
    return null;
  }, [heatmap.weeks, selectedDateKey]);

  // SVG ring geometry
  const ringRadius = 45;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const visualRingPct = completedUnits > 0 ? Math.max(overallRawPct, 3) : 0;
  const targetDashoffset = ringCircumference * (1 - visualRingPct / 100);

  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const [displayPctLabel, setDisplayPctLabel] = useState<string>(() =>
    prefersReduced ? overallPctLabel : '0%'
  );

  // Ring draw (0 -> final%) & percentage count-up (~700ms)
  useLayoutEffect(() => {
    const circle = ringCircleRef.current;
    if (prefersReduced) {
      if (circle) {
        circle.style.strokeDashoffset = String(targetDashoffset);
      }
      setDisplayPctLabel(overallPctLabel);
      return;
    }

    let rafId = 0;
    const duration = 700;
    const startTime = performance.now();

    if (circle) {
      circle.style.strokeDashoffset = String(ringCircumference);
    }
    setDisplayPctLabel('0%');

    const tick = (now: number) => {
      const progressRatio = Math.min(1, (now - startTime) / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progressRatio, 3);

      if (circle) {
        const currentOffset =
          ringCircumference - (ringCircumference - targetDashoffset) * eased;
        circle.style.strokeDashoffset = String(currentOffset);
      }
      if (progressRatio >= 1) {
        setDisplayPctLabel(overallPctLabel);
      } else {
        const animatedCount = completedUnits * eased;
        setDisplayPctLabel(formatProgressPercent(animatedCount, totalUnits).label);
      }

      if (progressRatio < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [
    completedUnits,
    totalUnits,
    overallPctLabel,
    prefersReduced,
    ringCircumference,
    targetDashoffset,
  ]);

  // Heatmap 13-column left-to-right entrance wave (~15ms per column, total < 1s)
  const colRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hasPlayedHeatmapWave = useRef<boolean>(false);

  useLayoutEffect(() => {
    if (hasPlayedHeatmapWave.current) return;
    hasPlayedHeatmapWave.current = true;

    if (prefersReduced) {
      colRefs.current.forEach((colEl) => {
        if (!colEl) return;
        colEl.style.opacity = '1';
        colEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      });
      return;
    }

    const animations: Animation[] = [];
    const fallbackTimers: number[] = [];
    let cancelled = false;

    colRefs.current.forEach((colEl, colIdx) => {
      if (!colEl) return;
      const delay = 140 + colIdx * 15; // col 12 starts at 320ms, finishes at 600ms (< 1s)
      const duration = 280;

      if (typeof colEl.animate === 'function') {
        const anim = colEl.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 6px, 0) scale(0.95)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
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
            colEl.style.opacity = '1';
            colEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
          }
        };
        animations.push(anim);
      } else {
        const timer = window.setTimeout(() => {
          if (!cancelled) {
            colEl.style.opacity = '1';
            colEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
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

  const initialColStyle: React.CSSProperties | undefined = prefersReduced
    ? undefined
    : { opacity: 0, transform: 'translate3d(0, 6px, 0) scale(0.95)' };

  const moduleCards = [
    {
      id: 'kanji',
      kanji: '漢',
      title: 'Kanji',
      done: progress.masteredKanji.length,
      total: kanjiList.length,
    },
    {
      id: 'vocab',
      kanji: '言',
      title: 'Kotoba',
      done: progress.masteredVocab.length,
      total: vocabList.length,
    },
    {
      id: 'grammar',
      kanji: '文',
      title: 'Bunpou',
      done: progress.completedGrammar.length,
      total: grammarList.length,
    },
    {
      id: 'situasi',
      kanji: '話',
      title: 'Situasi Nyata',
      done: completedSituasiCount,
      total: totalSituasiCount,
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5">
      {/* 1. Kartu Ringkasan: Ring Target JLPT N3 + Streak */}
      <section
        aria-label="Ringkasan target belajar"
        className="rounded-2xl bg-[#16264a] border border-[#2a3d6b] p-4 sm:p-5 flex items-center gap-4 sm:gap-6"
      >
        <div
          className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center"
          role="img"
          aria-label={`Progres Target JLPT N3 ${overallPctLabel}`}
        >
          <svg
            viewBox="0 0 112 112"
            className="w-full h-full"
            aria-hidden="true"
          >
            <circle
              cx="56"
              cy="56"
              r={ringRadius}
              fill="none"
              stroke="#0f1a33"
              strokeWidth="9"
            />
            <circle
              ref={ringCircleRef}
              cx="56"
              cy="56"
              r={ringRadius}
              fill="none"
              stroke="#e5365a"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={prefersReduced ? targetDashoffset : ringCircumference}
              transform="rotate(-90 56 56)"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-lg sm:text-xl font-bold text-[#F4F1EB] tabular-nums leading-none">
              {displayPctLabel}
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="space-y-0.5">
            <h1 className="text-base sm:text-lg font-bold text-[#F4F1EB] leading-snug">
              Target JLPT N3
            </h1>
            <p className="text-xs sm:text-sm text-[#CBD5E1] tabular-nums leading-snug">
              {completedUnits} / {totalUnits} materi dikuasai
            </p>
          </div>

          <div className="flex items-center gap-1.5 pt-0.5">
            <Flame size={18} className="text-[#e6c36a] shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold text-[#e6c36a] tabular-nums">
              {stats.currentStreak} Hari
            </span>
            <span className="text-xs text-[#9AAAC5]">streak saat ini</span>
          </div>
        </div>
      </section>

      {/* 2. Kartu Riwayat Belajar: Heatmap 13 Minggu Terakhir */}
      <section
        aria-label="Riwayat belajar"
        className="rounded-2xl bg-[#16264a] border border-[#2a3d6b] p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-[#F4F1EB]">
            Riwayat belajar
          </h2>
          <span className="text-[11px] font-medium text-[#9AAAC5]">
            13 minggu terakhir
          </span>
        </div>

        {!stats.hasAnyActivity && (
          <p className="text-xs text-[#9AAAC5] leading-relaxed">
            Mulai belajar hari ini untuk mengisi kalendermu
          </p>
        )}

        {/* Calendar Grid Wrapper */}
        <div className="space-y-1.5">
          {/* Month Labels Row */}
          <div className="flex items-center gap-1.5">
            <div className="w-[26px] shrink-0" aria-hidden="true" />
            <div
              className="flex-1 min-w-0 grid gap-[3px] sm:gap-1"
              style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}
              aria-hidden="true"
            >
              {heatmap.monthLabels.map((month) => (
                <span
                  key={`${month.colIndex}-${month.label}`}
                  style={{ gridColumnStart: month.colIndex + 1 }}
                  className={`text-[11px] font-medium text-[#9AAAC5] leading-none whitespace-nowrap ${
                    month.colIndex >= 11 ? 'justify-self-end' : 'justify-self-start'
                  }`}
                >
                  {month.label}
                </span>
              ))}
            </div>
          </div>

          {/* Weekday Labels + 13x7 Grid */}
          <div className="flex items-stretch gap-1.5">
            <div
              className="w-[26px] shrink-0 grid grid-rows-7 gap-[3px] sm:gap-1"
              aria-hidden="true"
            >
              {WEEKDAY_AXIS_LABELS.map((item) => (
                <span
                  key={item.row}
                  className="text-[11px] font-medium text-[#9AAAC5] leading-none flex items-center"
                >
                  {item.label}
                </span>
              ))}
            </div>

            <div
              className="flex-1 min-w-0 grid gap-[3px] sm:gap-1"
              style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}
            >
              {heatmap.weeks.map((week, colIdx) => (
                <div
                  key={week[0]?.dateKey || colIdx}
                  ref={(el) => {
                    colRefs.current[colIdx] = el;
                  }}
                  style={initialColStyle}
                  className="grid grid-rows-7 gap-[3px] sm:gap-1"
                >
                  {week.map((cell) => {
                    if (cell.isFuture) {
                      return (
                        <div
                          key={cell.dateKey}
                          aria-hidden="true"
                          className="aspect-square w-full rounded-[4px] border border-transparent bg-transparent pointer-events-none"
                        />
                      );
                    }

                    const isSelected = selectedDateKey === cell.dateKey;
                    const levelClass = HEATMAP_LEVEL_CLASSES[cell.level];
                    const todayRing = cell.isToday
                      ? 'border-[#e6c36a] ring-1 ring-[#e6c36a]'
                      : '';
                    const selectedRing = isSelected
                      ? 'ring-2 ring-white ring-offset-1 ring-offset-[#16264a]'
                      : '';

                    return (
                      <button
                        key={cell.dateKey}
                        type="button"
                        aria-label={cell.ariaLabel}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedDateKey((prev) =>
                            prev === cell.dateKey ? null : cell.dateKey
                          )
                        }
                        className={`aspect-square w-full rounded-[4px] border transition-transform duration-150 active:scale-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c36a] ${levelClass} ${todayRing} ${selectedRing}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Day Compact Tooltip */}
        {selectedCell && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl bg-[#0f1a33] border border-[#2a3d6b] px-3 py-2 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#F4F1EB] truncate">
                {selectedCell.formattedDate}
              </div>
              <div className="text-[11px] text-[#9AAAC5] tabular-nums">
                {selectedCell.cardsCount} kartu/latihan · {selectedCell.studyMinutes} menit belajar
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedDateKey(null)}
              aria-label="Tutup detail tanggal"
              className="min-w-[44px] min-h-[44px] -my-2 -mr-2 flex items-center justify-center rounded-lg text-[#9AAAC5] hover:text-[#F4F1EB] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c36a]"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Legend + Today Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#2a3d6b]/60">
          <div className="flex items-center gap-1.5 text-[11px] text-[#9AAAC5]">
            <span>Sedikit</span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {([0, 1, 2, 3, 4] as HeatmapIntensityLevel[]).map((lvl) => (
                <span
                  key={lvl}
                  className={`w-3 h-3 rounded-[3px] border ${HEATMAP_LEVEL_CLASSES[lvl]}`}
                />
              ))}
            </div>
            <span>Banyak</span>
          </div>

          <span className="text-[11px] font-medium text-[#F4F1EB] tabular-nums">
            Hari ini: {stats.todayCards} kartu
          </span>
        </div>
      </section>

      {/* 3. Dua Kotak Statistik: Hari Aktif & Streak Terpanjang */}
      <section
        aria-label="Statistik keaktifan"
        className="grid grid-cols-2 gap-3 sm:gap-4"
      >
        <div className="rounded-2xl bg-[#16264a] border border-[#2a3d6b] p-4 space-y-1">
          <div className="text-xs font-medium text-[#9AAAC5]">Hari aktif</div>
          <div className="text-xl sm:text-2xl font-bold text-[#F4F1EB] tabular-nums leading-tight">
            {stats.activeDays}{' '}
            <span className="text-xs sm:text-sm font-medium text-[#9AAAC5]">Hari</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#16264a] border border-[#2a3d6b] p-4 space-y-1">
          <div className="text-xs font-medium text-[#9AAAC5]">Streak terpanjang</div>
          <div className="text-xl sm:text-2xl font-bold text-[#e6c36a] tabular-nums leading-tight">
            {stats.longestStreak}{' '}
            <span className="text-xs sm:text-sm font-medium text-[#9AAAC5]">Hari</span>
          </div>
        </div>
      </section>

      {/* 4. Kotak Mini Per Materi (Grid 2 Kolom) */}
      <section
        aria-label="Progres per materi"
        className="grid grid-cols-2 gap-3 sm:gap-4"
      >
        {moduleCards.map((item) => {
          const pctInfo = formatProgressPercent(item.done, item.total);
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-[#16264a] border border-[#2a3d6b] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-kanji text-xl font-bold text-[#e6c36a] leading-none"
                  aria-hidden="true"
                >
                  {item.kanji}
                </span>
                <span className="text-xs font-semibold text-[#CBD5E1] tabular-nums">
                  {pctInfo.label}
                </span>
              </div>

              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-[#F4F1EB] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#9AAAC5] tabular-nums leading-snug">
                  {item.done} / {item.total}
                </p>
              </div>

              <ScaleProgressBar
                value={pctInfo.rawPercent}
                max={100}
                minVisibleRatio={pctInfo.minVisibleRatio}
                ariaLabel={`Progres ${item.title}`}
                trackClassName="w-full h-1.5 rounded-full bg-[#0f1a33] overflow-hidden"
                fillClassName="h-full w-full rounded-full bg-[#e5365a]"
              />
            </div>
          );
        })}
      </section>
    </div>
  );
};
