/**
 * Main Sidebar Navigation
 * Categorized 3-group navigation (BELAJAR, PRAKTIK, EVALUASI) with dark navy aesthetic,
 * soft blue-gray icon containers, elevated 3D active state, tactile touch/press feedback,
 * and a compact JLPT N3 roadmap progress summary.
 */

import React, { useState, useRef } from 'react';
import { PageId, UserProgress } from '../../types';
import {
  Languages,
  FileCode2,
  BookA,
  BookOpen,
  Library,
  GraduationCap,
  Headphones,
  Mic,
  Award,
  Layers,
  X,
  ChevronRight,
} from 'lucide-react';
import logoImg from '../../assets/logo.png';

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  progress?: UserProgress;
  totalCounts?: {
    kanji: number;
    vocab: number;
    grammar: number;
    lessons: number;
  };
}

interface NavItem {
  id: PageId;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  meta?: string;
}

interface NavGroup {
  key: string;
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    key: 'belajar',
    title: 'BELAJAR',
    items: [
      { id: 'hiragana', label: 'Hiragana', sublabel: 'Aksara Dasar (あ-ん)', icon: Languages },
      { id: 'katakana', label: 'Katakana', sublabel: 'Kata Serapan (ア-ン)', icon: FileCode2 },
      { id: 'kanji', label: 'Kanji (N5–N3)', sublabel: '600 Aksara & Audio', icon: BookA, meta: '200/Lvl' },
      { id: 'vocabulary', label: 'Kosakata (Kotoba)', sublabel: 'Tema Kerja & Hidup', icon: BookOpen },
      { id: 'grammar', label: 'Tata Bahasa (Bunpou)', sublabel: 'Pola Minna & N5-N3', icon: Library },
      { id: 'lessons', label: 'Pelajaran (Kurikulum)', sublabel: 'Minna & Irodori Can-Do', icon: GraduationCap },
    ],
  },
  {
    key: 'praktik',
    title: 'PRAKTIK',
    items: [
      { id: 'listening', label: 'Menyimak (Choukai)', sublabel: 'Audio & Shadowing', icon: Headphones },
      { id: 'speaking', label: 'Latihan Berbicara (Kaiwa)', sublabel: 'Rekam Suara & Koreksi', icon: Mic },
    ],
  },
  {
    key: 'evaluasi',
    title: 'EVALUASI',
    items: [
      { id: 'jlpt', label: 'Latihan JLPT', sublabel: 'Simulasi N5, N4, N3', icon: Award },
      { id: 'flashcards', label: 'Flashcards (SRS)', sublabel: 'Spaced Repetition', icon: Layers },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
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
    // Release press state immediately if user starts scrolling on touch screens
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
    onCloseMobile();
  };

  // Compute compact overall progress summary toward JLPT N3
  const masteredKanji = progress?.masteredKanji.length ?? 0;
  const masteredVocab = progress?.masteredVocab.length ?? 0;
  const completedGrammar = progress?.completedGrammar.length ?? 0;
  const completedLessons = progress?.completedLessons.length ?? 0;

  const totalUnits =
    (totalCounts?.kanji || 600) +
    (totalCounts?.vocab || 1020) +
    (totalCounts?.grammar || 60) +
    (totalCounts?.lessons || 16);
  const completedUnits = masteredKanji + masteredVocab + completedGrammar + completedLessons;
  const overallPercent = totalUnits > 0 ? Math.min(100, Math.round((completedUnits / totalUnits) * 100)) : 0;
  const isProgressActive = currentPage === 'progress';

  const sidebarInner = (
    <div className="flex flex-col h-full km-sidebar-surface">
      {/* Mobile Drawer Header */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3.5 km-sidebar-header shrink-0">
        <button
          type="button"
          onClick={() => handleSelectNav('dashboard')}
          className="flex items-center gap-2.5 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-lg"
          aria-label="Kembali ke Dashboard"
        >
          <img
            src={logoImg}
            alt="Kanji Michi Logo"
            className="h-9 w-9 rounded-xl object-cover border border-white/15 shrink-0"
          />
          <div className="min-w-0">
            <span className="text-sm font-bold tracking-tight text-white block leading-tight truncate">
              Kanji Michi <span className="font-jp text-xs text-[#FB7185] font-semibold">漢字道</span>
            </span>
            <span className="text-[11px] text-[#8EA4C7] block leading-tight truncate">
              Belajar Bahasa Jepang
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="w-10 h-10 flex items-center justify-center text-[#9BB0D1] hover:text-white hover:bg-white/10 rounded-xl transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
          aria-label="Tutup menu navigasi"
        >
          <X size={20} />
        </button>
      </div>

      {/* Categorized Navigation Groups */}
      <nav
        aria-label="Navigasi Modul Kanji Michi"
        className="flex-1 overflow-y-auto overscroll-contain px-2.5 py-4 space-y-5"
      >
        {NAV_GROUPS.map((group, groupIndex) => (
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
                    {/* Subtle Left Red Active Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-1 top-1/2 -translate-y-1/2 w-[3px] rounded-full transition-all duration-200 ${
                        isActive
                          ? 'h-5 bg-[#C8102E] opacity-100 shadow-[0_0_8px_rgba(200,16,46,0.55)]'
                          : 'h-2 bg-transparent opacity-0'
                      }`}
                    />

                    <div className="flex items-center gap-2.5 min-w-0 pl-1.5">
                      {/* Soft Blue-Gray Icon Container (turns crimson when active) */}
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
                          {item.sublabel}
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
          className="km-roadmap-card w-full p-3 rounded-xl text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
          title="Lihat detail statistik belajar"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#E2E8F0]">Roadmap Target</span>
            <span className="text-[11px] font-mono font-semibold text-amber-300/90">
              JLPT N3
            </span>
          </div>

          <div className="mt-2 w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#C8102E] transition-all duration-500"
              style={{ width: `${Math.max(overallPercent, completedUnits > 0 ? 4 : 0)}%` }}
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-[#8DA2C4]">
            <span className="truncate">
              {completedUnits} materi dikuasai · Level {progress?.userLevel || 'N5'}
            </span>
            <span className="font-mono text-[#CBD5E1] shrink-0">{overallPercent}%</span>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        data-kanji-sidebar="desktop"
        className="hidden lg:block w-72 shrink-0 h-[calc(100vh-4rem)] sticky top-16"
      >
        {sidebarInner}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-xs lg:hidden flex"
          onClick={onCloseMobile}
        >
          <div
            className="w-[288px] max-w-[85vw] h-full shadow-2xl animate-in slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarInner}
          </div>
        </div>
      )}
    </>
  );
};
