/**
 * Desktop Persistent Sidebar Navigation
 * Synchronized directly with src/config/menuItems.ts (single source of truth).
 * Displayed only on desktop (>= 768px) via CSS media query (`hidden md:block`).
 */

import React, { useState, useRef } from 'react';
import { PageId, UserProgress } from '../../types';
import { MENU_GROUPS } from '../../config/menuItems';
import { ChevronRight } from 'lucide-react';
import { ScaleProgressBar } from './MotionPrimitives';
import { computeJlptRoadmapProgress } from '../../utils/progressMetrics';
import { KANJI_DATA } from '../../data/kanjiData';
import { VOCABULARY_DATA } from '../../data/vocabularyData';
import { GRAMMAR_DATA } from '../../data/grammarData';
import { SITUASI_DATA } from '../../data/situasiData';

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  progress?: UserProgress;
  totalCounts?: {
    kanji: number;
    vocab: number;
    grammar: number;
    situasi: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  progress,
  totalCounts,
}) => {
  const [pressedId, setPressedId] = useState<PageId | null>(null);
  const pointerOriginRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (id: PageId, e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerOriginRef.current = { x: e.clientX, y: e.clientY };
    setPressedId(id);
  };

  const handlePointerMove = (id: PageId, e: React.PointerEvent<HTMLButtonElement>) => {
    if (pressedId !== id || !pointerOriginRef.current) return;
    const distance = Math.hypot(
      e.clientX - pointerOriginRef.current.x,
      e.clientY - pointerOriginRef.current.y
    );
    if (distance > 7) {
      setPressedId(null);
      pointerOriginRef.current = null;
    }
  };

  const clearPressed = () => {
    setPressedId(null);
    pointerOriginRef.current = null;
  };

  const handleSelectNav = (id: PageId) => {
    clearPressed();
    onNavigate(id);
  };

  // Compute compact overall progress summary toward JLPT N3 using shared helper
  const roadmap = computeJlptRoadmapProgress(progress, {
    kanji: totalCounts?.kanji ?? KANJI_DATA.length,
    vocab: totalCounts?.vocab ?? VOCABULARY_DATA.length,
    grammar: totalCounts?.grammar ?? GRAMMAR_DATA.length,
    situasi: totalCounts?.situasi ?? SITUASI_DATA.length,
  });
  const completedUnits = roadmap.completedUnits;
  const overallPercentRaw = roadmap.percent.rawPercent;
  const overallPercentLabel = roadmap.percent.label;
  const isProgressActive = currentPage === 'progress';

  return (
    <aside
      data-kanji-sidebar="desktop"
      aria-label="Sidebar Modul Kanji Michi"
      className="hidden md:block w-64 lg:w-72 shrink-0 h-[calc(100vh-4rem)] sticky top-16"
    >
      <div className="flex flex-col h-full km-sidebar-surface">
        {/* Categorized Navigation Groups from single source of truth menuItems */}
        <nav
          aria-label="Navigasi Modul Kanji Michi"
          className="flex-1 overflow-y-auto overscroll-contain px-2.5 py-4 space-y-5"
        >
          {MENU_GROUPS.map((group, groupIndex) => (
            <section
              key={group.key}
              aria-labelledby={`sidebar-group-${group.key}`}
              className={groupIndex > 0 ? 'pt-4 border-t border-white/[0.06]' : ''}
            >
              <h2
                id={`sidebar-group-${group.key}`}
                className="px-2.5 pb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7D93B5]"
              >
                {group.title}
              </h2>

              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  const isPressed = pressedId === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={isActive ? 'true' : 'false'}
                      data-pressed={isPressed ? 'true' : 'false'}
                      aria-current={isActive ? 'page' : undefined}
                      onPointerDown={(e) => handlePointerDown(item.id, e)}
                      onPointerMove={(e) => handlePointerMove(item.id, e)}
                      onPointerUp={clearPressed}
                      onPointerCancel={clearPressed}
                      onPointerLeave={clearPressed}
                      onClick={() => handleSelectNav(item.id)}
                      className="km-nav-btn w-full min-h-[48px] px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left relative select-none touch-pan-y cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-1 top-1/2 -translate-y-1/2 w-[3px] rounded-full transition-all duration-200 ${
                          isActive
                            ? 'h-5 bg-[#C8102E] opacity-100 shadow-[0_0_8px_rgba(200,16,46,0.55)]'
                            : 'h-2 bg-transparent opacity-0'
                        }`}
                      />

                      <div className="flex items-center gap-2.5 min-w-0 pl-1.5">
                        <div className="km-nav-icon w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                          <Icon size={16} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5 min-w-0">
                            <span
                              className={`text-[13px] leading-snug tracking-[-0.01em] truncate ${
                                isActive ? 'font-semibold text-white' : 'font-medium text-[#DCE5F2]'
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.meta && (
                              <span
                                className={`text-[10px] font-mono shrink-0 ${
                                  isActive ? 'text-[#CBD5E1]' : 'text-[#7F95B7]'
                                }`}
                              >
                                · {item.meta}
                              </span>
                            )}
                          </div>
                          <div
                            className={`text-[11px] leading-tight truncate mt-0.5 ${
                              isActive ? 'text-[#B8C7E0]' : 'text-[#8499BC]'
                            }`}
                          >
                            {item.subtitle}
                          </div>
                        </div>
                      </div>

                      {isActive && (
                        <ChevronRight
                          size={14}
                          className="text-[#FB7185] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </nav>

        {/* Compact Roadmap Target Progress Summary */}
        <div className="p-3 km-sidebar-footer shrink-0">
          <button
            type="button"
            data-active={isProgressActive ? 'true' : 'false'}
            onClick={() => handleSelectNav('progress')}
            className="km-roadmap-card w-full min-h-[48px] p-3 rounded-xl text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
            title="Lihat detail statistik belajar"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#E2E8F0]">Roadmap Target</span>
              <span className="text-[11px] font-mono font-semibold text-amber-300/90">
                JLPT N3
              </span>
            </div>

            <div className="mt-2">
              <ScaleProgressBar
                value={overallPercentRaw}
                max={100}
                minVisibleRatio={roadmap.percent.minVisibleRatio}
                ariaLabel="Progres Roadmap Target JLPT N3"
                trackClassName="w-full h-1.5 rounded-full bg-white/10 overflow-hidden"
                fillClassName="h-full w-full rounded-full bg-[#C8102E]"
              />
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-[#8DA2C4]">
              <span className="truncate">
                {completedUnits} materi dikuasai · Level {progress?.userLevel || 'N5'}
              </span>
              <span className="font-mono text-[#CBD5E1] shrink-0">{overallPercentLabel}</span>
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
};
