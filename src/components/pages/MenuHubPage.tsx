/**
 * Mobile & Responsive Hub Pages for "Belajar" and "Praktik"
 * Synchronized directly from src/config/menuItems.ts so every module
 * in the desktop sidebar is cleanly accessible on mobile without a drawer.
 */

import React from 'react';
import { PageId, UserProgress } from '../../types';
import {
  BELAJAR_MENU_ITEMS,
  PRAKTIK_MENU_ITEMS,
  EVALUASI_MENU_ITEMS,
  MenuItemConfig,
} from '../../config/menuItems';
import { ArrowRight, BookOpen, Headphones } from 'lucide-react';
import { ScrollReveal } from '../common/MotionPrimitives';

interface MenuHubPageProps {
  mode: 'belajar' | 'praktik';
  onNavigate: (page: PageId) => void;
  progress: UserProgress;
  totalCounts: {
    kanji: number;
    vocab: number;
    grammar: number;
    lessons: number;
  };
}

export const MenuHubPage: React.FC<MenuHubPageProps> = ({
  mode,
  onNavigate,
  progress,
  totalCounts,
}) => {
  const isBelajar = mode === 'belajar';
  const primaryItems = isBelajar ? BELAJAR_MENU_ITEMS : PRAKTIK_MENU_ITEMS;

  const getProgressBadge = (id: PageId): string | null => {
    switch (id) {
      case 'kanji':
        return `${progress.masteredKanji.length} / ${totalCounts.kanji} dikuasai`;
      case 'vocabulary':
        return `${progress.masteredVocab.length} / ${totalCounts.vocab} dikuasai`;
      case 'grammar':
        return `${progress.completedGrammar.length} / ${totalCounts.grammar} dipahami`;
      case 'lessons':
        return `${progress.completedLessons.length} / ${totalCounts.lessons} selesai`;
      case 'jlpt':
        return `${progress.jlptTestHistory.length} riwayat tes`;
      default:
        return null;
    }
  };

  const renderMenuCard = (item: MenuItemConfig, idx: number) => {
    const Icon = item.icon;
    const badgeText = getProgressBadge(item.id);

    return (
      <ScrollReveal key={item.id} staggerIndex={idx % 6} staggerMs={60}>
        <button
          type="button"
          onClick={() => onNavigate(item.id)}
          className="group w-full min-h-[76px] p-4 rounded-2xl bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] hover:border-[#D5103B]/70 dark:hover:border-[#3B568E] text-left flex items-center justify-between gap-3 shadow-xs card-hover-effect transition-all duration-300 ease-out active:scale-95 motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-stone-100 dark:bg-[#182B4E] border border-stone-200 dark:border-white/10 text-[#C8102E] dark:text-[#F18BAE] flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-105">
              <Icon size={20} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-sm sm:text-base font-semibold text-stone-900 dark:text-[#F4F1EB] truncate">
                  {item.label}
                </span>
                {item.meta && (
                  <span className="text-[10.5px] font-mono text-stone-400 dark:text-[#8DA2C4] shrink-0">
                    · {item.meta}
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 dark:text-[#9AAAC5] truncate mt-0.5">
                {item.subtitle}
              </p>
              {badgeText && (
                <p className="text-[11px] font-mono text-[#C8102E] dark:text-[#F3D8A1] mt-1 tabular-nums">
                  {badgeText}
                </p>
              )}
            </div>
          </div>

          <ArrowRight
            size={16}
            className="text-stone-400 dark:text-[#8DA2C4] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </ScrollReveal>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <ScrollReveal as="section">
        <div className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D5103B]/15 text-[#D5103B] flex items-center justify-center shrink-0">
              {isBelajar ? <BookOpen size={19} /> : <Headphones size={19} />}
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-[#F4F1EB]">
                {isBelajar ? 'Materi Belajar Jepang' : 'Praktik & Evaluasi'}
              </h1>
              <p className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                {isBelajar
                  ? 'Pilih salah satu dari 6 modul aksara, kosakata, dan tata bahasa.'
                  : 'Latih pendengaran, pelafalan berbicara, serta simulasi ujian.'}
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Primary Cards Grid */}
      <section aria-label={isBelajar ? 'Daftar Materi Belajar' : 'Daftar Menu Praktik'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {primaryItems.map((item, idx) => renderMenuCard(item, idx))}
        </div>
      </section>

      {/* Evaluasi Section inside Praktik Hub so JLPT & Flashcards remain 1-tap away on mobile */}
      {!isBelajar && (
        <section aria-labelledby="hub-evaluasi-heading" className="space-y-3 pt-1">
          <h2
            id="hub-evaluasi-heading"
            className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-[#8DA2C4] px-1"
          >
            Evaluasi &amp; Ujian
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {EVALUASI_MENU_ITEMS.map((item, idx) => renderMenuCard(item, idx + primaryItems.length))}
          </div>
        </section>
      )}
    </div>
  );
};
