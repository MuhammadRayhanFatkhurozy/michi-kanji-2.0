/**
 * Interactive Kanji Learning Module (JLPT N5, N4, N3)
 * Expanded with 600 verified kanji (200 per level), synchronized Onyomi/Kunyomi/Example/Sentence audio,
 * interactive card pagination, detail modal with clickable per-reading audio chips, and stroke order practice canvas.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { KanjiItem, JLPTLevel, UserProgress } from '../../types';
import { AudioButton } from '../common/AudioButton';
import { CanvasWriter } from '../common/CanvasWriter';
import { ModalPortal } from '../common/ModalPortal';
import { InteractiveQuizSession } from '../common/InteractiveQuizSession';
import { ScrollReveal } from '../common/MotionPrimitives';
import {
  buildQuiz,
  BuildQuizResult,
  KanjiQuizScope,
} from '../../utils/quizEngine';
import { storageService } from '../../services/storageService';
import {
  Search,
  Bookmark,
  CheckCircle2,
  Layers,
  X,
  Edit3,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';

interface KanjiPageProps {
  kanjiList: KanjiItem[];
  progress: UserProgress;
  onProgressUpdated: (newProgress: UserProgress) => void;
  showRomajiDefault?: boolean;
}

const cleanSingleReading = (reading: string): string =>
  reading.replace(/[・·•\-~〜\s]/g, '').trim();

const cleanReadingListForSpeech = (readings: string[]): string =>
  readings
    .map(cleanSingleReading)
    .filter(Boolean)
    .join('、');

const extractExampleSpokenText = (reading: string, fallbackWord: string): string => {
  const beforeParen = reading.split(/[（(]/)[0] || '';
  const cleaned = cleanSingleReading(beforeParen);
  return cleaned || fallbackWord;
};

const extractSentenceSpokenText = (furigana: string, fallbackJapanese: string): string => {
  const cleaned = furigana.replace(/\s+/g, '').trim();
  return cleaned || fallbackJapanese;
};

const getPrimarySpokenText = (item: KanjiItem): string => {
  if (item.primaryReading && cleanSingleReading(item.primaryReading)) {
    return cleanSingleReading(item.primaryReading);
  }
  if (item.cleanKunyomi) return cleanSingleReading(item.cleanKunyomi);
  if (item.cleanOnyomi) return cleanSingleReading(item.cleanOnyomi);
  if (item.kunyomi.length > 0) return cleanSingleReading(item.kunyomi[0]);
  if (item.onyomi.length > 0) return cleanSingleReading(item.onyomi[0]);
  return item.kanji;
};

export const KanjiPage: React.FC<KanjiPageProps> = ({
  kanjiList,
  progress,
  onProgressUpdated,
  showRomajiDefault = true,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | JLPTLevel>(() => {
    try {
      const raw = localStorage.getItem('km_onboarding_prefs');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.defaultFilterLevel === 'N5' || parsed?.defaultFilterLevel === 'N4' || parsed?.defaultFilterLevel === 'N3') {
          return parsed.defaultFilterLevel;
        }
      }
    } catch {}
    return 'ALL';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem | null>(null);
  const [quickCanvasKanji, setQuickCanvasKanji] = useState<KanjiItem | null>(null);
  const [showRomaji, setShowRomaji] = useState<boolean>(showRomajiDefault);
  const [activeModalTab, setActiveModalTab] = useState<'detail' | 'canvas'>('detail');
  const [isQuizMode, setIsQuizMode] = useState<boolean>(false);
  const [kanjiQuizScope, setKanjiQuizScope] = useState<KanjiQuizScope>('all');
  const [quizSession, setQuizSession] = useState<BuildQuizResult | null>(null);

  // Pagination states (24 cards per page for smooth mobile rendering across 600 kanji)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  const regenerateKanjiQuiz = (
    nextScope: KanjiQuizScope = kanjiQuizScope,
    nextLevel: 'ALL' | JLPTLevel = selectedLevel
  ) => {
    setQuizSession(
      buildQuiz({
        bank: 'kanji',
        count: 8,
        level: nextLevel,
        kanjiScope: nextScope,
        favoriteIds: progress.bookmarkedKanji,
        masteredIds: progress.masteredKanji,
        kanjiList,
      })
    );
  };

  // Filter & relevance-rank logic
  const filteredKanji = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const base = kanjiList.filter((k) => {
      if (selectedLevel !== 'ALL' && k.level !== selectedLevel) return false;
      if (showBookmarksOnly && !progress.bookmarkedKanji.includes(k.id)) return false;
      return true;
    });

    if (!q) return base;

    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wordRegex = new RegExp(`(?:^|[\\s,;/()·-])${escaped}(?:$|[\\s,;/()·-])`, 'i');

    const getScore = (k: KanjiItem): number => {
      const charLower = k.kanji.toLowerCase();
      const meaningLower = k.meaningId.toLowerCase();
      const meaningParts = meaningLower
        .split(/[,;/()]/)
        .map((part) => part.trim())
        .filter(Boolean);

      if (charLower === q) return 1000;
      if (meaningLower === q) return 900;
      if (meaningParts.includes(q)) return 850;
      if (meaningParts.some((part) => wordRegex.test(part) && part.startsWith(q))) return 800;
      if (wordRegex.test(meaningLower)) return 700;
      if (meaningLower.startsWith(q)) return 650;
      if (meaningLower.includes(q)) return 600;

      const primary = (k.primaryReading || '').toLowerCase();
      const onList = k.onyomi.flatMap((o) => [cleanSingleReading(o).toLowerCase(), o.toLowerCase()]);
      const kunList = k.kunyomi.flatMap((ku) => [cleanSingleReading(ku).toLowerCase(), ku.toLowerCase()]);
      const allReadings = [primary, ...onList, ...kunList].filter(Boolean);

      if (allReadings.some((r) => r === q)) return 500;
      if (allReadings.some((r) => r.startsWith(q))) return 450;
      if (allReadings.some((r) => r.includes(q))) return 400;

      const radicalNameLower = k.radicalName.toLowerCase();
      if (k.radical === q || wordRegex.test(radicalNameLower)) return 300;
      if (k.radical.includes(q) || radicalNameLower.includes(q)) return 250;

      if (
        k.examples.some(
          (ex) => ex.word.toLowerCase().includes(q) || ex.reading.toLowerCase().includes(q)
        )
      ) {
        return 150;
      }

      if (k.examples.some((ex) => wordRegex.test(ex.meaningId.toLowerCase()))) {
        return 100;
      }

      if (k.examples.some((ex) => ex.meaningId.toLowerCase().includes(q))) {
        return 50;
      }

      return 0;
    };

    return base
      .map((item, idx) => ({ item, idx, score: getScore(item) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
      .map((entry) => entry.item);
  }, [kanjiList, selectedLevel, showBookmarksOnly, searchQuery, progress.bookmarkedKanji]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLevel, showBookmarksOnly, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredKanji.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const currentOffsetStart = (safePage - 1) * pageSize;
  const currentOffsetEnd = Math.min(currentOffsetStart + pageSize, filteredKanji.length);
  const paginatedKanji = useMemo(() => {
    return filteredKanji.slice(currentOffsetStart, currentOffsetEnd);
  }, [filteredKanji, currentOffsetStart, currentOffsetEnd]);

  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    storageService.toggleBookmark('kanji', id);
    onProgressUpdated(storageService.getProgress());
  };

  const handleToggleMastered = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = storageService.markMastered('kanji', id);
    onProgressUpdated(updated);
  };

  const handleOpenDetail = (item: KanjiItem) => {
    setActiveModalTab('detail');
    setSelectedKanji(item);
  };

  const handleSelectRelatedKanji = (char: string) => {
    const found = kanjiList.find((k) => k.kanji === char);
    if (found) {
      setActiveModalTab('detail');
      setSelectedKanji(found);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header & Overview */}
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#C8102E] text-white">
                Modul Aksara Kanji
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                Koleksi Lengkap JLPT N5 · N4 · N3 ({kanjiList.length} Karakter)
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D38] dark:text-white mt-1.5">
              Daftar Kanji Terstruktur & Interaktif
            </h1>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-2xl leading-relaxed">
              Dengarkan pelafalan resmi <strong>Onyomi</strong> dan <strong>Kunyomi</strong> yang tersinkronisasi, lihat urutan goresan, latih penulisan pada kanvas bergaris (田字格), serta pelajari kosakata nyata dunia kerja di Jepang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowRomaji(!showRomaji)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none ${
                showRomaji
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100'
                  : 'bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              {showRomaji ? 'Romaji: AKTIF' : 'Romaji: NONAKTIF'}
            </button>

            <button
              type="button"
              onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none ${
                showBookmarksOnly
                  ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                  : 'bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark
                size={14}
                className={showBookmarksOnly ? 'fill-amber-500 text-amber-500' : ''}
              />
              <span>Disimpan ({progress.bookmarkedKanji.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isQuizMode) {
                  const initialScope: KanjiQuizScope = showBookmarksOnly ? 'favorites' : kanjiQuizScope;
                  setKanjiQuizScope(initialScope);
                  regenerateKanjiQuiz(initialScope, selectedLevel);
                }
                setIsQuizMode((prev) => !prev);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none ${
                isQuizMode
                  ? 'bg-[#C8102E] text-white border-[#C8102E]'
                  : 'bg-[#0F1D38] dark:bg-[#C8102E] text-white border-transparent hover:opacity-95'
              }`}
            >
              <HelpCircle size={14} />
              <span>{isQuizMode ? 'Kembali ke Daftar Kanji' : 'Latihan Kuis'}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Level Filter Tabs (ALL, N5, N4, N3) */}
          <div className="w-full sm:w-auto overflow-x-auto pb-1 -mb-1 scrollbar-none">
            <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-[#18233C] rounded-xl min-w-max">
              {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => {
                const isActive = selectedLevel === lvl;
                const count =
                  lvl === 'ALL'
                    ? kanjiList.length
                    : kanjiList.filter((k) => k.level === lvl).length;

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(lvl);
                      if (isQuizMode) {
                        regenerateKanjiQuiz(kanjiQuizScope, lvl);
                      }
                    }}
                    className={`px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    {lvl === 'ALL' ? 'Semua Level' : `JLPT ${lvl}`}
                    <span className="ml-1 text-[10px] text-stone-400 font-normal">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kanji, arti, bacaan, contoh..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:outline-hidden focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {isQuizMode && quizSession ? (
        <InteractiveQuizSession
          questions={quizSession.questions}
          meta={quizSession.meta}
          finishTitle="Kuis Kanji Selesai!"
          onRestart={() => regenerateKanjiQuiz(kanjiQuizScope, selectedLevel)}
          onProgressUpdated={onProgressUpdated}
          topControls={
            <div className="flex flex-col items-center gap-2 pb-2 border-b border-stone-100 dark:border-stone-800">
              <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-[#18233C] rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setKanjiQuizScope('all');
                    regenerateKanjiQuiz('all', selectedLevel);
                  }}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                    kanjiQuizScope === 'all'
                      ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Semua kanji
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setKanjiQuizScope('favorites');
                    regenerateKanjiQuiz('favorites', selectedLevel);
                  }}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                    kanjiQuizScope === 'favorites'
                      ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Latihan favorit saja ({progress.bookmarkedKanji.length})
                </button>
              </div>
              <span className="text-[11px] text-stone-400">
                {kanjiQuizScope === 'all'
                  ? 'Semua kanji aktif · Kartu favorit muncul 3× lebih sering'
                  : 'Memprioritaskan favorit & menambal dengan kanji belum dikuasai'}
              </span>
            </div>
          }
        />
      ) : (
        <>
      {/* Results Count & Top Quick Pagination */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-600 dark:text-stone-400 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            Menampilkan{' '}
            <span className="font-bold text-stone-900 dark:text-white">
              {filteredKanji.length > 0 ? currentOffsetStart + 1 : 0}–{currentOffsetEnd}
            </span>{' '}
            dari total{' '}
            <span className="font-bold text-stone-900 dark:text-white">
              {filteredKanji.length.toLocaleString('id-ID')}
            </span>{' '}
            karakter Kanji
          </span>
          {kanjiList.length >= 600 && (
            <span className="font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200/60 dark:border-emerald-800/60">
              ✓ 200 Kanji / Level Siap
            </span>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => goToPage(safePage - 1)}
              className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#131B2E] text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Halaman sebelumnya"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="font-medium text-stone-700 dark:text-stone-300 px-2">
              Halaman {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#131B2E] text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Halaman berikutnya"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Kanji Cards Grid - Compact on Mobile, Spacious on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {paginatedKanji.map((item, idx) => {
          const isBookmarked = progress.bookmarkedKanji.includes(item.id);
          const isMastered = progress.masteredKanji.includes(item.id);
          const onSpoken = cleanReadingListForSpeech(item.onyomi);
          const kunSpoken = cleanReadingListForSpeech(item.kunyomi);

          return (
            <ScrollReveal key={item.id} staggerIndex={idx % 8} staggerMs={35} maxDelayMs={220}>
              <div
                onClick={() => handleOpenDetail(item)}
                className="bg-white dark:bg-[#131B2E] rounded-xl sm:rounded-2xl p-2.5 sm:p-5 border border-stone-200/90 dark:border-stone-800 shadow-xs card-hover-effect transition-all duration-300 ease-out active:scale-95 motion-reduce:transition-none cursor-pointer flex flex-col justify-between group relative overflow-hidden space-y-2 sm:space-y-3 h-full"
              >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                  <span
                    className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded shrink-0 ${
                      item.level === 'N5'
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60'
                        : item.level === 'N4'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60'
                        : 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/60'
                    }`}
                  >
                    {item.level}
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-stone-400 font-mono truncate">
                    {item.strokeCount}g
                  </span>
                </div>

                <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                  {isMastered && (
                    <span title="Sudah dikuasai" className="text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={13} className="sm:w-3.5 sm:h-3.5" />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => handleToggleBookmark(item.id, e)}
                    className="p-0.5 sm:p-1 text-stone-400 hover:text-amber-500 rounded-md transition-colors"
                    title={isBookmarked ? 'Hapus bookmark' : 'Simpan kanji'}
                  >
                    <Bookmark
                      size={13}
                      className={`sm:w-[15px] sm:h-[15px] ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {/* Main Kanji Character & Indonesian Meaning */}
              <div className="text-center py-0.5 sm:py-1">
                <div className="text-4xl sm:text-6xl font-kanji text-[#0F1D38] dark:text-white group-hover:scale-105 transition-transform font-bold leading-tight">
                  {item.kanji}
                </div>
                <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white mt-1 sm:mt-2 truncate" title={item.meaningId}>
                  {item.meaningId}
                </div>
                <div className="text-[10px] sm:text-[11px] text-stone-400 font-mono mt-0.5 truncate">
                  {item.radical} ({item.radicalName})
                </div>
              </div>

              {/* Interactive Audio Chips for Onyomi & Kunyomi */}
              <div className="bg-[#FAF8F5] dark:bg-[#18233C] p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-stone-200/70 dark:border-stone-700/80 space-y-1 sm:space-y-1.5 text-xs">
                {/* Onyomi Chip */}
                {item.onyomi.length > 0 && (
                  <div className="flex items-center justify-between gap-1 sm:gap-2 text-[10px] sm:text-[11px] min-w-0">
                    <span className="text-stone-400 font-medium shrink-0">On:</span>
                    <AudioButton
                      text={item.onyomi.join('、')}
                      spokenText={onSpoken || item.cleanOnyomi}
                      variant="chip"
                      size="xs"
                      className="text-[10px] sm:text-[11px] py-0.5 px-1.5 sm:px-2 bg-white dark:bg-[#131B2E] max-w-full"
                      label={item.onyomi.join(', ')}
                    />
                  </div>
                )}

                {/* Kunyomi Chip */}
                {item.kunyomi.length > 0 && (
                  <div className="flex items-center justify-between gap-1 sm:gap-2 text-[10px] sm:text-[11px] min-w-0">
                    <span className="text-stone-400 font-medium shrink-0">Kun:</span>
                    <AudioButton
                      text={item.kunyomi.join('、')}
                      spokenText={kunSpoken || item.cleanKunyomi}
                      variant="chip"
                      size="xs"
                      className="text-[10px] sm:text-[11px] py-0.5 px-1.5 sm:px-2 bg-white dark:bg-[#131B2E] max-w-full"
                      label={item.kunyomi.join(', ')}
                    />
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-1.5 sm:pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] sm:text-xs">
                {/* Quick Practice Canvas Trigger */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setQuickCanvasKanji(item);
                  }}
                  className="flex items-center gap-1 text-stone-600 dark:text-stone-300 hover:text-[#C8102E] dark:hover:text-[#FB7185] font-medium transition-colors"
                  title="Latihan tulis goresan"
                >
                  <Edit3 size={12} className="sm:w-[13px] sm:h-[13px]" />
                  <span>Tulis</span>
                </button>

                <span className="text-[#C8102E] dark:text-[#FB7185] font-semibold flex items-center gap-0.5 sm:gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Detail</span>
                  <ArrowRight size={12} className="sm:w-[13px] sm:h-[13px]" />
                </span>
              </div>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Bottom Pagination Bar */}
      {totalPages > 1 && (
        <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 border border-stone-200/90 dark:border-stone-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-stone-600 dark:text-stone-400 text-center sm:text-left">
            Halaman <span className="font-semibold text-stone-900 dark:text-white">{safePage}</span> dari{' '}
            <span className="font-semibold text-stone-900 dark:text-white">{totalPages}</span> ({pageSize} karakter per halaman)
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => goToPage(1)}
              className="px-2.5 py-1 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              Awal
            </button>
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => goToPage(safePage - 1)}
              className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
              let pageNum: number;
              if (totalPages <= 5) {
                pageNum = idx + 1;
              } else if (safePage <= 3) {
                pageNum = idx + 1;
              } else if (safePage >= totalPages - 2) {
                pageNum = totalPages - 4 + idx;
              } else {
                pageNum = safePage - 2 + idx;
              }

              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-300 ease-out hover:scale-105 active:scale-95 ${
                    safePage === pageNum
                      ? 'bg-[#C8102E] text-white shadow-xs'
                      : 'bg-white dark:bg-[#18233C] text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => goToPage(totalPages)}
              className="px-2.5 py-1 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              Akhir
            </button>
          </div>
        </div>
      )}

      {filteredKanji.length === 0 && (
        <div className="p-12 text-center bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800">
          <Layers size={36} className="mx-auto text-stone-300 dark:text-stone-600 mb-3" />
          <h3 className="text-base font-semibold text-stone-800 dark:text-white">
            Tidak ada karakter Kanji yang cocok
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Coba ubah kata kunci pencarian atau sesuaikan filter level JLPT di atas.
          </p>
        </div>
      )}
        </>
      )}

      {/* Quick Stroke Canvas Modal (Quick Practice) */}
      {quickCanvasKanji && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in motion-reduce:animate-none"
            onClick={() => setQuickCanvasKanji(null)}
          >
            <div
              className="bg-white dark:bg-[#131B2E] rounded-2xl shadow-2xl w-full max-w-[92vw] sm:max-w-sm max-h-[85dvh] sm:max-h-[90dvh] overflow-y-auto p-4 sm:p-6 border border-stone-200 dark:border-stone-700 animate-modal-pop motion-reduce:animate-none space-y-3 sm:space-y-4 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800 pb-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#18233C] text-white shrink-0">
                    JLPT {quickCanvasKanji.level}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white font-kanji truncate">
                    {quickCanvasKanji.kanji} · {quickCanvasKanji.meaningId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickCanvasKanji(null)}
                  className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-lg shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <CanvasWriter
                character={quickCanvasKanji.kanji}
                strokeCount={quickCanvasKanji.strokeCount}
                onCompletePractice={() => handleToggleMastered(quickCanvasKanji.id)}
              />

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <AudioButton
                  text={quickCanvasKanji.kanji}
                  spokenText={getPrimarySpokenText(quickCanvasKanji)}
                  size="sm"
                  label={`Lafal (${getPrimarySpokenText(quickCanvasKanji)})`}
                />
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalTab('detail');
                    setSelectedKanji(quickCanvasKanji);
                    setQuickCanvasKanji(null);
                  }}
                  className="text-[#C8102E] dark:text-[#FB7185] font-semibold hover:underline"
                >
                  Lihat Contoh Kosakata →
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}

      {/* Full Kanji Detail Modal */}
      {selectedKanji && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in motion-reduce:animate-none"
            onClick={() => setSelectedKanji(null)}
          >
            <div
              className="bg-white dark:bg-[#131B2E] rounded-2xl shadow-2xl w-full max-w-[94vw] sm:max-w-3xl max-h-[85dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-stone-200 dark:border-stone-700 animate-modal-pop motion-reduce:animate-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-3 sm:p-5 border-b border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-[#18233C] flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  <span
                    className={`text-[10px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded shrink-0 ${
                      selectedKanji.level === 'N5'
                        ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                        : selectedKanji.level === 'N4'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                    }`}
                  >
                    JLPT {selectedKanji.level}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-lg font-bold text-[#0F1D38] dark:text-white flex items-center gap-1.5 sm:gap-2">
                      <span className="text-xl sm:text-2xl font-kanji shrink-0">{selectedKanji.kanji}</span>
                      <span className="truncate">· {selectedKanji.meaningId}</span>
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(selectedKanji.id)}
                    className="p-1.5 text-stone-500 dark:text-stone-300 hover:text-amber-500 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
                    title="Simpan ke Bookmark"
                  >
                    <Bookmark
                      size={17}
                      className={
                        progress.bookmarkedKanji.includes(selectedKanji.id)
                          ? 'fill-amber-500 text-amber-500'
                          : ''
                      }
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedKanji(null)}
                    className="p-1.5 text-stone-400 hover:text-stone-800 dark:hover:text-white rounded-lg hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>

              {/* Modal Tabs */}
              <div className="px-3 sm:px-5 border-b border-stone-200 dark:border-stone-800 flex items-center gap-3 sm:gap-4 bg-white dark:bg-[#131B2E] text-[11px] sm:text-xs font-semibold overflow-x-auto scrollbar-none shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveModalTab('detail')}
                  className={`py-2.5 sm:py-3 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    activeModalTab === 'detail'
                      ? 'border-[#C8102E] text-[#C8102E] dark:text-[#FB7185]'
                      : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">Info & Contoh</span>
                  <span className="hidden sm:inline">Informasi & Contoh Kalimat</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModalTab('canvas')}
                  className={`py-2.5 sm:py-3 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    activeModalTab === 'canvas'
                      ? 'border-[#C8102E] text-[#C8102E] dark:text-[#FB7185]'
                      : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">Latihan Goresan (田字格)</span>
                  <span className="hidden sm:inline">Latihan Menulis Goresan (田字格)</span>
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
                {activeModalTab === 'detail' ? (
                  <>
                    {/* Top Details Card */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700">
                      <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white dark:bg-[#131B2E] rounded-xl border border-stone-200 dark:border-stone-700 shadow-xs">
                        <span className="text-5xl sm:text-7xl font-kanji font-bold text-[#0F1D38] dark:text-white">
                          {selectedKanji.kanji}
                        </span>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                          <AudioButton
                            text={selectedKanji.kanji}
                            spokenText={getPrimarySpokenText(selectedKanji)}
                            size="sm"
                            label={getPrimarySpokenText(selectedKanji)}
                          />
                          <span className="text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 font-mono">
                            · {selectedKanji.strokeCount} goresan
                          </span>
                        </div>
                      </div>

                    <div className="md:col-span-2 space-y-2.5 text-xs">
                      <div>
                        <span className="font-semibold text-stone-400 uppercase tracking-wider text-[10px]">
                          Arti Bahasa Indonesia:
                        </span>
                        <div className="text-base font-bold text-[#0F1D38] dark:text-white mt-0.5">
                          {selectedKanji.meaningId}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {/* Onyomi Box with synchronized per-reading + combined Audio */}
                        <div className="p-2.5 bg-white dark:bg-[#131B2E] rounded-lg border border-stone-200 dark:border-stone-700">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-stone-400 uppercase tracking-wider text-[10px]">
                              Onyomi (Bacaan On):
                            </span>
                            {selectedKanji.onyomi.length > 0 && (
                              <AudioButton
                                text={selectedKanji.onyomi.join('、')}
                                spokenText={cleanReadingListForSpeech(selectedKanji.onyomi)}
                                size="xs"
                              />
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {selectedKanji.onyomi.length > 0 ? (
                              selectedKanji.onyomi.map((on, i) => (
                                <AudioButton
                                  key={i}
                                  text={on}
                                  spokenText={cleanSingleReading(on)}
                                  variant="chip"
                                  size="xs"
                                  className="text-xs py-0.5 px-2"
                                  label={on}
                                />
                              ))
                            ) : (
                              <span className="font-jp text-sm font-bold text-stone-500 dark:text-stone-400">-</span>
                            )}
                          </div>
                        </div>

                        {/* Kunyomi Box with synchronized per-reading + combined Audio */}
                        <div className="p-2.5 bg-white dark:bg-[#131B2E] rounded-lg border border-stone-200 dark:border-stone-700">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-stone-400 uppercase tracking-wider text-[10px]">
                              Kunyomi (Bacaan Kun):
                            </span>
                            {selectedKanji.kunyomi.length > 0 && (
                              <AudioButton
                                text={selectedKanji.kunyomi.join('、')}
                                spokenText={cleanReadingListForSpeech(selectedKanji.kunyomi)}
                                size="xs"
                              />
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {selectedKanji.kunyomi.length > 0 ? (
                              selectedKanji.kunyomi.map((kun, i) => (
                                <AudioButton
                                  key={i}
                                  text={kun}
                                  spokenText={cleanSingleReading(kun)}
                                  variant="chip"
                                  size="xs"
                                  className="text-xs py-0.5 px-2"
                                  label={kun}
                                />
                              ))
                            ) : (
                              <span className="font-jp text-sm font-bold text-stone-500 dark:text-stone-400">-</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-1">
                        <span className="font-semibold text-stone-400 uppercase tracking-wider text-[10px]">
                          Radikal (Bushu):
                        </span>
                        <div className="text-stone-800 dark:text-stone-200 font-medium mt-0.5">
                          {selectedKanji.radical} — {selectedKanji.radicalName}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stroke Order Visual Guide Steps */}
                  <div>
                    <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider mb-2">
                      Urutan Goresan (Stroke Order Steps):
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedKanji.strokeOrderGuide.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300 font-medium"
                        >
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Vocabulary Examples (Audio synchronized to exact kana reading) */}
                  <div>
                    <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider mb-2">
                      Contoh Kosakata yang Menggunakan Kanji Ini:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedKanji.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-stone-900 dark:text-white font-jp text-sm break-words">
                              {ex.word}
                            </div>
                            <div className="text-xs text-stone-500 dark:text-stone-400 font-jp">
                              {ex.reading}
                            </div>
                            <div className="text-xs text-[#0F1D38] dark:text-[#FB7185] font-medium mt-0.5">
                              {ex.meaningId}
                            </div>
                          </div>
                          <AudioButton
                            text={ex.word}
                            spokenText={extractExampleSpokenText(ex.reading, ex.word)}
                            size="sm"
                            showSpeedControl
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Example Sentences (Audio synchronized to exact pure-kana furigana) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                        Contoh Kalimat Penggunaan:
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowRomaji(!showRomaji)}
                        className="text-[11px] text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white font-medium shrink-0"
                      >
                        {showRomaji ? 'Sembunyikan Romaji' : 'Tampilkan Romaji'}
                      </button>
                    </div>

                    <div className="space-y-2">
                      {selectedKanji.sentences.map((st, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] flex items-center justify-between gap-3"
                        >
                          <div className="space-y-0.5 min-w-0 flex-1">
                            <div className="font-semibold text-stone-900 dark:text-white font-jp text-sm break-words">
                              {st.japanese}
                            </div>
                            <div className="text-xs text-stone-500 dark:text-stone-400 font-jp break-words">
                              {st.furigana}
                            </div>
                            {showRomaji && (
                              <div className="text-xs text-stone-400 font-mono break-words">
                                {st.romaji}
                              </div>
                            )}
                            <div className="text-xs text-stone-700 dark:text-stone-300 font-medium pt-1">
                              {st.indonesian}
                            </div>
                          </div>
                          <AudioButton
                            text={st.japanese}
                            spokenText={extractSentenceSpokenText(st.furigana, st.japanese)}
                            size="sm"
                            showSpeedControl
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Related Kanji and Radicals */}
                  {selectedKanji.relatedKanji && selectedKanji.relatedKanji.length > 0 && (
                    <div className="p-4 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700">
                      <span className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                        Kanji & Radikal Terkait:
                      </span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedKanji.relatedKanji.map((rel, idx) => {
                          const existsInDb = kanjiList.some((k) => k.kanji === rel);
                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={!existsInDb}
                              onClick={() => handleSelectRelatedKanji(rel)}
                              className={`px-3 py-1.5 rounded-lg border font-kanji font-bold text-base transition-all ${
                                existsInDb
                                  ? 'bg-white dark:bg-[#131B2E] border-stone-300 dark:border-stone-600 hover:border-[#C8102E] text-stone-800 dark:text-white hover:text-[#C8102E] cursor-pointer'
                                  : 'bg-stone-100 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700 text-stone-400 cursor-default'
                              }`}
                              title={existsInDb ? `Lihat kanji ${rel}` : `Radikal / komponen ${rel}`}
                            >
                              {rel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Interactive Canvas Writer Tab */
                <div className="flex flex-col items-center py-4 space-y-4">
                  <div className="text-center max-w-sm">
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      Latihan Menulis: {selectedKanji.kanji}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                      Ikuti garis bantuan pada kotak bergaris (田字格). Tarik goresan dengan jari atau mouse sesuai urutan resmi.
                    </p>
                  </div>

                  <CanvasWriter
                    character={selectedKanji.kanji}
                    strokeCount={selectedKanji.strokeCount}
                    onCompletePractice={() => handleToggleMastered(selectedKanji.id)}
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 sm:p-4 border-t border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-[#18233C] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleToggleMastered(selectedKanji.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold rounded-lg transition-colors ${
                  progress.masteredKanji.includes(selectedKanji.id)
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-600'
                }`}
              >
                <CheckCircle2 size={15} />
                <span>
                  {progress.masteredKanji.includes(selectedKanji.id)
                    ? 'Sudah Dikuasai'
                    : 'Tandai Dikuasai'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedKanji(null)}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-white bg-[#0F1D38] hover:bg-[#0A1224] rounded-lg transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}
    </div>
  );
};
