/**
 * Interactive Mistake Review Modal ("Latih Semua Kesalahan")
 * Quizzes items from `km_mistakes`. Answering correctly twice in a row
 * automatically removes the item from the Mistake Bank.
 */

import React, { useState, useEffect } from 'react';
import { ModalPortal } from './ModalPortal';
import { AudioButton } from './AudioButton';
import {
  ResolvedMistakeQuizItem,
  recordMistakeReviewResult,
  getMistakeTypeLabel,
} from '../../utils/mistakeBank';
import { storageService } from '../../services/storageService';
import {
  X,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MistakeReviewModalProps {
  isOpen: boolean;
  items: ResolvedMistakeQuizItem[];
  onClose: () => void;
  onProgressUpdated?: (newProgress: any) => void;
}

export const MistakeReviewModal: React.FC<MistakeReviewModalProps> = ({
  isOpen,
  items,
  onClose,
  onProgressUpdated,
}) => {
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [removedCount, setRemovedCount] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<{
    isCorrect: boolean;
    removed: boolean;
    streak: number;
  } | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIndex(0);
      setSelectedOption(null);
      setCorrectCount(0);
      setRemovedCount(0);
      setLastFeedback(null);
      setIsFinished(false);
    }
  }, [isOpen, items]);

  if (!isOpen || items.length === 0) return null;

  const current = items[index];
  const isAnswered = selectedOption !== null;
  const progressPct = Math.round(((index + (isAnswered ? 1 : 0)) / items.length) * 100);

  const handleSelect = (optIdx: number) => {
    if (!current || isAnswered) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    const result = recordMistakeReviewResult(current.type, current.id, isCorrect);

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      if (result.removed) {
        setRemovedCount((prev) => prev + 1);
      }
    }

    setLastFeedback({
      isCorrect,
      removed: result.removed,
      streak: result.removed ? 2 : result.entry?.streakCorrect ?? 0,
    });
  };

  const handleNext = () => {
    if (index + 1 < items.length) {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
      setLastFeedback(null);
    } else {
      setIsFinished(true);
      const updated = storageService.recordLearningActivity(items.length, 2);
      onProgressUpdated?.(updated);
      try {
        confetti({ particleCount: 55 });
      } catch {}
    }
  };

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
        onClick={onClose}
      >
        <div
          className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#2B4370] text-stone-900 dark:text-[#F4F1EB] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 animate-modal-pop"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#C8102E] dark:text-[#F18BAE]">
                Latih Kesalahan
              </div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F1D38] dark:text-[#F4F1EB] truncate">
                {isFinished
                  ? 'Sesi Perbaikan Selesai!'
                  : `Soal ${index + 1} dari ${items.length}`}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-500 dark:text-[#9AAAC5] hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Tutup latihan kesalahan"
            >
              <X size={19} />
            </button>
          </div>

          {!isFinished && current ? (
            <>
              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-[#21355C] overflow-hidden">
                <div
                  className="h-full bg-[#C8102E] dark:bg-[#D5103B] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Meta badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-[#101E3A] text-stone-700 dark:text-[#CBD5E1] font-semibold">
                  {current.label || getMistakeTypeLabel(current.type)}
                </span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-rose-600 dark:text-rose-300">
                    Salah: {current.wrongCount}×
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-300">
                    Beruntun: {isAnswered && lastFeedback ? lastFeedback.streak : current.streakCorrect}/2
                  </span>
                </div>
              </div>

              {/* Prompt Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] text-center space-y-2.5">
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
                    'bg-white dark:bg-[#182848] border-stone-200 dark:border-[#2B4370] text-stone-800 dark:text-[#F4F1EB] hover:border-[#C8102E]';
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
                      onClick={() => handleSelect(optIdx)}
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

              {/* Feedback */}
              {isAnswered && lastFeedback && (
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-1.5 ${
                    lastFeedback.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {lastFeedback.removed ? (
                      <>
                        <Sparkles size={14} />
                        <span>Mantap! 2× benar beruntun — dihapus dari Perlu Diulang!</span>
                      </>
                    ) : lastFeedback.isCorrect ? (
                      <>
                        <CheckCircle2 size={14} />
                        <span>Benar! 1× lagi benar beruntun untuk menghapus item ini.</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={14} />
                        <span>Belum tepat — hitungan beruntun direset ke 0.</span>
                      </>
                    )}
                  </div>
                  <p className="opacity-90">{current.explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {isAnswered && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full min-h-[46px] py-2.5 px-5 rounded-full bg-[#C8102E] hover:bg-[#A00C24] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{index + 1 < items.length ? 'Soal Berikutnya' : 'Lihat Ringkasan'}</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </>
          ) : (
            /* Summary Screen */
            <div className="py-4 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center">
                <Trophy size={30} className="text-amber-500" />
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-[#0F1D38] dark:text-[#F4F1EB] font-mono">
                  {correctCount}/{items.length} benar
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-[#9AAAC5]">
                  {removedCount > 0
                    ? `${removedCount} item berhasil dihapus dari daftar Perlu Diulang!`
                    : 'Terus ulangi sampai menjawab 2× benar berturut-turut.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[46px] py-2.5 px-5 rounded-full bg-[#C8102E] hover:bg-[#A00C24] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RotateCcw size={15} />
                <span>Kembali ke Perlu Diulang</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};
