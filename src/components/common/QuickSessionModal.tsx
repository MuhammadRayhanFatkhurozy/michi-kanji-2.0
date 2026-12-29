/**
 * Quick Session ("Sesi 3 Menit") Modal
 * Builds a short 5-item mixed practice queue with strict priority:
 *  1) Up to 2 items from `km_mistakes` (highest wrongCount / newest lastWrongAt)
 *  2) If < 2, fill up to 2 from due flashcards
 *  3) Fill the remaining slots up to 5 with active-level material (kanji/vocab/kana MC)
 * Always guarantees 5 valid items even for brand-new users.
 */

import React, { useState, useEffect } from 'react';
import { FlashcardItem, JLPTLevel, UserProgress } from '../../types';
import { storageService } from '../../services/storageService';
import { getLocalDateKey } from '../../utils/activityHistory';
import {
  MistakeItemType,
  getMistakesSorted,
  recordMistake,
  recordMistakeReviewResult,
  resolveMistakeQuizItem,
} from '../../utils/mistakeBank';
import { getOnboardingPrefs } from '../../utils/onboarding';
import { KANJI_DATA } from '../../data/kanjiData';
import { VOCABULARY_DATA } from '../../data/vocabularyData';
import { HIRAGANA_DATA } from '../../data/kanaData';
import { ModalPortal } from './ModalPortal';
import { AudioButton } from './AudioButton';
import {
  X,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Flame,
  Clock,
  RotateCcw,
  Home,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuickSessionItem {
  uid: string;
  source: 'mistake' | 'flashcard' | 'level';
  sourceBadge: string;
  itemType: MistakeItemType;
  itemId: string;
  flashcardId?: string;
  promptTitle: string;
  promptMain: string;
  promptSub?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuickSessionModalProps {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
  onProgressUpdated: (newProgress: UserProgress) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: string, pool: string[]): { options: string[]; correctIndex: number } {
  const wrong = shuffle(Array.from(new Set(pool.filter((x) => x && x !== correct)))).slice(0, 3);
  const options = shuffle([correct, ...wrong]);
  return { options, correctIndex: options.indexOf(correct) };
}

function buildQuickSessionQueue(progress: UserProgress): QuickSessionItem[] {
  const queue: QuickSessionItem[] = [];
  const usedIds = new Set<string>();
  const today = getLocalDateKey(new Date());

  // 1) Up to 2 items from km_mistakes
  const mistakes = getMistakesSorted();
  for (const m of mistakes) {
    if (queue.length >= 2) break;
    const resolved = resolveMistakeQuizItem(m);
    if (!resolved) continue;
    queue.push({
      uid: `m-${resolved.key}-${Math.random().toString(36).slice(2, 5)}`,
      source: 'mistake',
      sourceBadge: 'Perlu Diulang',
      itemType: resolved.type,
      itemId: resolved.id,
      promptTitle: resolved.promptTitle,
      promptMain: resolved.promptMain,
      promptSub: resolved.promptSub,
      audioText: resolved.audioText,
      options: resolved.options,
      correctIndex: resolved.correctIndex,
      explanation: resolved.explanation,
    });
    usedIds.add(`${resolved.type}:${resolved.id}`);
  }

  // 2) If fewer than 2, fill up to 2 from due flashcards
  if (queue.length < 2) {
    const flashcards: FlashcardItem[] = storageService.getFlashcards();
    const dueCards = shuffle(
      flashcards.filter((c) => c.nextReviewDate <= today || c.status === 'new')
    );
    const allBackPool = [
      ...flashcards.map((c) => c.backIndonesian),
      ...VOCABULARY_DATA.slice(0, 40).map((v) => v.meaningId),
    ];

    for (const card of dueCards) {
      if (queue.length >= 2) break;
      const { options, correctIndex } = buildOptions(card.backIndonesian, allBackPool);
      queue.push({
        uid: `fc-${card.id}-${Math.random().toString(36).slice(2, 5)}`,
        source: 'flashcard',
        sourceBadge: 'Flashcard',
        itemType: card.type === 'kanji' ? 'kanji' : 'vocab',
        itemId: card.id,
        flashcardId: card.id,
        promptTitle: 'Apa arti kartu ini?',
        promptMain: card.frontJapanese,
        promptSub: card.frontSub,
        audioText: card.frontJapanese.split('(')[0].trim(),
        options,
        correctIndex,
        explanation: `${card.frontJapanese} berarti "${card.backIndonesian}".${card.exampleSentence ? ` Contoh: ${card.exampleSentence}` : ''}`,
      });
      usedIds.add(`fc:${card.id}`);
    }
  }

  // 3) Fill remaining up to 5 with active level material (Kanji / Vocab / Hiragana fallback)
  const prefs = getOnboardingPrefs();
  const activeLevel: JLPTLevel =
    prefs?.level === 'N3'
      ? 'N3'
      : prefs?.level === 'N4'
      ? 'N4'
      : progress.userLevel || 'N5';

  // If brand-new beginner, include basic Hiragana first
  if (prefs?.level === 'beginner' && queue.length < 5) {
    const hiraPool = shuffle(HIRAGANA_DATA);
    const romajiPool = HIRAGANA_DATA.map((h) => h.romaji);
    for (const h of hiraPool) {
      if (queue.length >= 5) break;
      if (usedIds.has(`hiragana:${h.char}`)) continue;
      const { options, correctIndex } = buildOptions(h.romaji, romajiPool);
      queue.push({
        uid: `h-${h.char}-${Math.random().toString(36).slice(2, 5)}`,
        source: 'level',
        sourceBadge: 'Hiragana Dasar',
        itemType: 'hiragana',
        itemId: h.char,
        promptTitle: 'Bagaimana bacaan huruf hiragana ini?',
        promptMain: h.char,
        audioText: h.char,
        options,
        correctIndex,
        explanation: `${h.char} dibaca "${h.romaji}". Contoh kata: ${h.exampleWord} (${h.exampleMeaningId}).`,
      });
      usedIds.add(`hiragana:${h.char}`);
    }
  }

  // Pick unmastered kanji from active level
  const levelKanji = shuffle(
    KANJI_DATA.filter((k) => k.level === activeLevel && !progress.masteredKanji.includes(k.id))
  );
  const kanjiFallback = shuffle(KANJI_DATA.filter((k) => k.level === activeLevel));
  const kanjiCandidates = levelKanji.length > 0 ? levelKanji : kanjiFallback;
  const kanjiMeanings = KANJI_DATA.filter((k) => k.level === activeLevel).map((k) => k.meaningId);

  for (const k of kanjiCandidates) {
    if (queue.length >= 5) break;
    if (usedIds.has(`kanji:${k.id}`)) continue;
    const { options, correctIndex } = buildOptions(k.meaningId, kanjiMeanings);
    queue.push({
      uid: `k-${k.id}-${Math.random().toString(36).slice(2, 5)}`,
      source: 'level',
      sourceBadge: `Kanji ${k.level}`,
      itemType: 'kanji',
      itemId: k.id,
      promptTitle: `Apa arti kanji ${k.level} ini?`,
      promptMain: k.kanji,
      promptSub: k.primaryReading || [...k.kunyomi, ...k.onyomi].slice(0, 2).join(' · '),
      audioText: k.primaryReading || k.kanji,
      options,
      correctIndex,
      explanation: `${k.kanji} berarti "${k.meaningId}". Onyomi: ${k.onyomi.join(', ') || '-'} · Kunyomi: ${k.kunyomi.join(', ') || '-'}.`,
    });
    usedIds.add(`kanji:${k.id}`);
    // Alternate with vocab if still need >= 1 more slot
    if (queue.length >= 4) break;
  }

  // Fill remaining with vocab from active level (or work/kaigo if goal matches)
  const vocabCandidates = shuffle(
    VOCABULARY_DATA.filter((v) => {
      if (usedIds.has(`vocab:${v.id}`)) return false;
      if (prefs?.goal === 'work_kaigo' && (v.category === 'kaigo' || v.category === 'dunia-kerja')) {
        return true;
      }
      return v.level === activeLevel;
    })
  );
  const vocabPool = vocabCandidates.length >= 5 ? vocabCandidates : shuffle(VOCABULARY_DATA);
  const vocabMeanings = VOCABULARY_DATA.map((v) => v.meaningId);

  for (const v of vocabPool) {
    if (queue.length >= 5) break;
    if (usedIds.has(`vocab:${v.id}`)) continue;
    const { options, correctIndex } = buildOptions(v.meaningId, vocabMeanings);
    queue.push({
      uid: `v-${v.id}-${Math.random().toString(36).slice(2, 5)}`,
      source: 'level',
      sourceBadge: `Kosakata${v.level ? ` ${v.level}` : ''}`,
      itemType: 'vocab',
      itemId: v.id,
      promptTitle: 'Apa arti kosakata ini?',
      promptMain: v.kanji || v.hiragana,
      promptSub: v.kanji ? `${v.hiragana} (${v.romaji})` : v.romaji,
      audioText: v.hiragana,
      options,
      correctIndex,
      explanation: `${v.kanji || v.hiragana} (${v.hiragana}) berarti "${v.meaningId}".`,
    });
    usedIds.add(`vocab:${v.id}`);
  }

  return queue.slice(0, 5);
}

export const QuickSessionModal: React.FC<QuickSessionModalProps> = ({
  isOpen,
  progress,
  onClose,
  onProgressUpdated,
}) => {
  const [items, setItems] = useState<QuickSessionItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [updatedStats, setUpdatedStats] = useState<{
    streakDays: number;
    totalMinutes: number;
  } | null>(null);

  const startNewRound = () => {
    const queue = buildQuickSessionQueue(storageService.getProgress());
    setItems(queue);
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
    setUpdatedStats(null);
  };

  useEffect(() => {
    if (isOpen) {
      startNewRound();
    }
  }, [isOpen]);

  if (!isOpen || items.length === 0) return null;

  const current = items[index];
  const isAnswered = selectedOption !== null;
  const progressPct = Math.round(((index + (isAnswered ? 1 : 0)) / items.length) * 100);

  const handleSelectOption = (optIdx: number) => {
    if (!current || isAnswered) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === current.correctIndex;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (current.source === 'mistake') {
      recordMistakeReviewResult(current.itemType, current.itemId, isCorrect);
    } else if (current.source === 'flashcard' && current.flashcardId) {
      storageService.updateCardSRS(
        current.flashcardId,
        isCorrect ? 'learning' : 'difficult'
      );
      if (!isCorrect) {
        recordMistake(current.itemType, current.itemId);
      }
    } else if (!isCorrect) {
      recordMistake(current.itemType, current.itemId);
    }
  };

  const handleNext = () => {
    if (index + 1 < items.length) {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      storageService.recordLearningActivity(items.length, 3);
      const latest = storageService.updateProgress((p) => ({
        ...p,
        dailyTodayStats: {
          ...p.dailyTodayStats,
          quizzesCompleted: (p.dailyTodayStats?.quizzesCompleted || 0) + 1,
        },
      }));
      onProgressUpdated(latest);
      setUpdatedStats({
        streakDays: latest.streakDays,
        totalMinutes: latest.totalStudyMinutes,
      });
      try {
        confetti({ particleCount: 55 });
      } catch {}
    }
  };

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
        onClick={onClose}
      >
        <div
          className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#2B4370] text-stone-900 dark:text-[#F4F1EB] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 animate-modal-pop"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <Zap size={18} className="text-amber-500 fill-amber-500" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-amber-600 dark:text-[#F3D8A1]">
                  Sesi 3 Menit
                </div>
                <h2 className="text-base font-bold text-[#0F1D38] dark:text-[#F4F1EB] truncate">
                  {isFinished ? 'Sesi Selesai!' : `Soal ${index + 1} dari ${items.length}`}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-500 dark:text-[#9AAAC5] hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Tutup Sesi 3 Menit"
            >
              <X size={19} />
            </button>
          </div>

          {!isFinished && current ? (
            <>
              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-[#21355C] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D5103B] to-amber-500 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Source Badge */}
              <div className="flex items-center justify-between text-[11px]">
                <span
                  className={`px-2.5 py-0.5 rounded-full font-semibold ${
                    current.source === 'mistake'
                      ? 'bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                      : current.source === 'flashcard'
                      ? 'bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                      : 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {current.sourceBadge}
                </span>
                <span className="font-mono text-stone-500 dark:text-[#9AAAC5]">
                  Skor: {score}/{items.length}
                </span>
              </div>

              {/* Prompt Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] text-center space-y-2">
                <div className="text-xs text-stone-500 dark:text-[#9AAAC5] font-medium">
                  {current.promptTitle}
                </div>
                <div
                  className={`font-bold text-[#0F1D38] dark:text-[#F4F1EB] break-words ${
                    current.promptMain.length <= 4
                      ? 'text-5xl font-kanji'
                      : current.promptMain.length <= 16
                      ? 'text-2xl sm:text-3xl font-jp'
                      : 'text-base sm:text-lg font-jp leading-relaxed'
                  }`}
                >
                  {current.promptMain}
                </div>
                {current.promptSub && (
                  <div className="text-xs font-mono text-stone-500 dark:text-[#9AAAC5]">
                    {current.promptSub}
                  </div>
                )}
                {current.audioText && (
                  <div className="pt-1 flex justify-center">
                    <AudioButton text={current.audioText} size="sm" />
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2.5">
                {current.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === current.correctIndex;
                  const isPicked = selectedOption === optIdx;
                  let cls =
                    'bg-white dark:bg-[#182848] border-stone-200 dark:border-[#2B4370] text-stone-800 dark:text-[#F4F1EB] hover:border-[#D5103B]';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                    } else if (isPicked) {
                      cls =
                        'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                    } else {
                      cls =
                        'bg-stone-50 dark:bg-[#101E3A]/60 border-stone-200 dark:border-[#243963] text-stone-400 dark:text-stone-500';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="font-jp break-words">{opt}</span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isCorrectOpt && (
                        <XCircle size={18} className="text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {isAnswered && (
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                    selectedOption === current.correctIndex
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold mb-0.5">
                    {selectedOption === current.correctIndex ? 'Benar!' : 'Belum tepat!'}
                  </div>
                  <p className="opacity-90">{current.explanation}</p>
                </div>
              )}

              {isAnswered && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full min-h-[46px] py-2.5 px-5 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{index + 1 < items.length ? 'Soal Berikutnya' : 'Lihat Ringkasan'}</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </>
          ) : (
            /* Summary Screen */
            <div className="py-3 text-center space-y-5">
              <div className="space-y-1.5">
                <div className="text-4xl font-bold font-mono text-[#0F1D38] dark:text-[#F4F1EB]">
                  {score}/{items.length} benar
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-[#9AAAC5]">
                  Hebat! Sesi singkat 3 menit sudah tercatat ke progres belajarmu.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-1">
                  <Flame size={20} className="mx-auto text-[#FF9E2C] fill-[#FF8811]" />
                  <div className="text-lg font-bold font-mono tabular-nums">
                    {updatedStats?.streakDays ?? progress.streakDays} Hari
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-[#9AAAC5]">
                    Streak Harian
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-1">
                  <Clock size={20} className="mx-auto text-[#88A2E8]" />
                  <div className="text-lg font-bold font-mono tabular-nums">
                    {updatedStats?.totalMinutes ?? progress.totalStudyMinutes} Menit
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-[#9AAAC5]">
                    Total Waktu (+3m)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[46px] py-2.5 px-4 rounded-full bg-stone-100 dark:bg-[#182848] border border-stone-200 dark:border-[#2B4370] text-stone-800 dark:text-[#F4F1EB] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-stone-200 dark:hover:bg-[#1F335C] transition-colors cursor-pointer"
                >
                  <Home size={15} />
                  <span>Kembali ke Beranda</span>
                </button>
                <button
                  type="button"
                  onClick={startNewRound}
                  className="w-full min-h-[46px] py-2.5 px-4 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Lanjut 5 Soal Lagi</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};
