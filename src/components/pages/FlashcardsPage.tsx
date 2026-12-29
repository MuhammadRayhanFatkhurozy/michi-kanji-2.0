/**
 * Flashcards & Spaced Repetition (SRS) Module
 * Front (Japanese) / Back (Indonesian), reveal answer,
 * SRS intervals (Difficult, Learning, Mastered), custom decks, and review queue.
 */

import React, { useState, useEffect } from 'react';
import { FlashcardItem } from '../../types';
import { storageService } from '../../services/storageService';
import { AudioButton } from '../common/AudioButton';
import { ModalPortal } from '../common/ModalPortal';
import { MistakeReviewModal } from '../common/MistakeReviewModal';
import {
  MistakeEntry,
  MISTAKES_UPDATED_EVENT,
  ResolvedMistakeQuizItem,
  clearMistake,
  getMistakeDisplayMeta,
  getMistakeTypeLabel,
  getMistakesSorted,
  resolveMistakeQuizItem,
} from '../../utils/mistakeBank';
import {
  Layers,
  RotateCw,
  Plus,
  CheckCircle2,
  AlertCircle,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ScrollReveal } from '../common/MotionPrimitives';

interface FlashcardsPageProps {
  onProgressUpdated?: (newProgress: any) => void;
}

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({ onProgressUpdated }) => {
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [selectedDeck, setSelectedDeck] = useState<string>('ALL');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [reviewItems, setReviewItems] = useState<ResolvedMistakeQuizItem[]>([]);
  const [isMistakeModalOpen, setIsMistakeModalOpen] = useState<boolean>(false);

  // New card form state
  const [newFront, setNewFront] = useState('');
  const [newSub, setNewSub] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newDeck, setNewDeck] = useState('Kosakata Utama');
  const [newSentence, setNewSentence] = useState('');

  useEffect(() => {
    loadCards();
    loadMistakes();
    const handleUpdate = () => loadMistakes();
    window.addEventListener(MISTAKES_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(MISTAKES_UPDATED_EVENT, handleUpdate);
  }, []);

  const loadCards = () => {
    const loaded = storageService.getFlashcards();
    setCards(loaded);
  };

  const loadMistakes = () => {
    setMistakes(getMistakesSorted());
  };

  const handleStartMistakeReview = () => {
    const resolved = mistakes
      .map((entry) => resolveMistakeQuizItem(entry))
      .filter((item): item is ResolvedMistakeQuizItem => Boolean(item));
    if (resolved.length === 0) return;
    setReviewItems(resolved);
    setIsMistakeModalOpen(true);
  };

  const decks = ['ALL', ...Array.from(new Set(cards.map((c) => c.deckName)))];

  const filteredCards = cards.filter((c) => {
    if (selectedDeck !== 'ALL' && c.deckName !== selectedDeck) return false;
    return true;
  });

  const currentCard = filteredCards[currentCardIndex];

  const handleSRSReview = (rating: 'difficult' | 'learning' | 'mastered') => {
    if (!currentCard) return;

    storageService.updateCardSRS(currentCard.id, rating);
    
    // Reward study progress on active review
    storageService.recordVocabStudy(1);
    const updated = storageService.incrementStudyMinutes(1);
    if (onProgressUpdated) {
      onProgressUpdated(updated);
    }

    loadCards();

    setIsFlipped(false);
    if (currentCardIndex + 1 < filteredCards.length) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setCurrentCardIndex(0);
      try {
        confetti({ particleCount: 50 });
      } catch {}
    }
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront || !newBack) return;

    storageService.addFlashcard({
      type: 'vocab',
      frontJapanese: newFront,
      frontSub: newSub,
      backIndonesian: newBack,
      exampleSentence: newSentence,
      deckName: newDeck,
    });

    loadCards();
    setIsAddModalOpen(false);
    setNewFront('');
    setNewSub('');
    setNewBack('');
    setNewSentence('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#18233C] text-white">
                Metode Spaced Repetition (SRS)
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                Pengulangan Berjarak Optimal
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D38] dark:text-white mt-1">
              Flashcards & Kartu Pintar
            </h1>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-2xl leading-relaxed">
              Kaji ulang kosakata dan kanji secara efisien. Kartu yang sulit akan muncul lebih sering, sedangkan kartu yang sudah hafal dijadwalkan dalam interval hari yang lebih panjang.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#C8102E] hover:bg-[#A00C24] hover:scale-105 active:scale-95 btn-interactive rounded-xl shadow-xs transition-all duration-300 ease-out shrink-0 motion-reduce:transition-none"
          >
            <Plus size={15} />
            <span>Buat Kartu Baru</span>
          </button>
        </div>

        {/* Deck Filters */}
        <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => {
              setSelectedDeck('MISTAKES');
              setCurrentCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg font-semibold whitespace-nowrap transition-all border flex items-center gap-1.5 card-hover-effect btn-interactive active:scale-95 ${
              selectedDeck === 'MISTAKES'
                ? 'bg-[#C8102E] text-white border-[#C8102E]'
                : mistakes.length > 0
                ? 'bg-rose-50 dark:bg-rose-950/30 text-[#C8102E] dark:text-[#F18BAE] border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/40'
                : 'bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            <AlertCircle size={13} />
            <span>Perlu Diulang ({mistakes.length})</span>
          </button>

          {decks.map((deck) => (
            <button
              key={deck}
              type="button"
              onClick={() => {
                setSelectedDeck(deck);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg font-medium whitespace-nowrap transition-all border card-hover-effect btn-interactive active:scale-95 ${
                selectedDeck === deck
                  ? 'bg-[#0F1D38] text-white border-[#0F1D38]'
                  : 'bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              {deck === 'ALL' ? 'Semua Deck' : deck}
            </button>
          ))}
        </div>
      </div>

      {/* Mistake Bank ("Perlu Diulang") View */}
      {selectedDeck === 'MISTAKES' ? (
        <ScrollReveal>
          <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0F1D38] dark:text-white flex items-center gap-2">
                  <AlertCircle size={18} className="text-[#C8102E] dark:text-[#F18BAE]" />
                  <span>Bank Kesalahan — Perlu Diulang</span>
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Item yang dijawab salah akan masuk ke sini. Jawab benar 2× berturut-turut untuk menghapusnya otomatis.
                </p>
              </div>
              {mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={handleStartMistakeReview}
                  className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8102E] hover:bg-[#A00C24] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer shrink-0"
                >
                  <Play size={14} className="fill-current" />
                  <span>Latih Semua Kesalahan ({mistakes.length})</span>
                </button>
              )}
            </div>

            {mistakes.length === 0 ? (
              <div className="py-10 text-center space-y-2 border border-dashed border-stone-200 dark:border-stone-700 rounded-2xl">
                <CheckCircle2 size={36} className="mx-auto text-emerald-500" />
                <h3 className="text-sm font-semibold text-stone-800 dark:text-white">
                  Tidak ada kesalahan yang perlu diulang!
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
                  Jawaban salah dari Kuis Kanji, Hiragana/Katakana, dan Latihan JLPT akan muncul otomatis di sini.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mistakes.map((entry) => {
                  const meta = getMistakeDisplayMeta(entry);
                  return (
                    <div
                      key={`${entry.type}:${entry.id}`}
                      className="p-3.5 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
                          <span className="px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#243963] text-white font-semibold">
                            {getMistakeTypeLabel(entry.type)}
                          </span>
                          <span className="font-mono text-rose-600 dark:text-rose-300 font-semibold">
                            Salah {entry.wrongCount}×
                          </span>
                          <span className="font-mono text-emerald-600 dark:text-emerald-300">
                            Benar beruntun {entry.streakCorrect}/2
                          </span>
                        </div>
                        <div className="text-base font-bold font-jp text-[#0F1D38] dark:text-white truncate">
                          {meta.title}
                        </div>
                        <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                          {meta.subtitle} — {meta.meaning}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => clearMistake(entry.type, entry.id)}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors shrink-0 cursor-pointer"
                        title="Hapus dari daftar"
                        aria-label={`Hapus ${meta.title} dari Perlu Diulang`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollReveal>
      ) : filteredCards.length > 0 && currentCard ? (
        <ScrollReveal>
        <div className="max-w-xl mx-auto space-y-5">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 font-mono">
            <span>Kartu {currentCardIndex + 1} dari {filteredCards.length}</span>
            <span>Deck: {currentCard.deckName}</span>
          </div>

          {/* Interactive 3D Flip Card */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? `Sisi belakang kartu: ${currentCard.backIndonesian}. Klik untuk membalik kembali.`
                : `Sisi depan kartu: ${currentCard.frontJapanese}. Klik untuk membalik kartu.`
            }
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
            className="km-flip-scene w-full cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-2xl sm:rounded-3xl"
          >
            <div
              data-flipped={isFlipped ? 'true' : 'false'}
              className="km-flip-card w-full min-h-[225px] sm:min-h-[300px]"
            >
              {/* FRONT FACE */}
              <div className="km-flip-face w-full min-h-[225px] sm:min-h-[300px] bg-white dark:bg-[#131B2E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border-2 border-stone-200/90 dark:border-stone-700 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between text-center group">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                    {currentCard.type.toUpperCase()}
                  </span>
                  <span className="text-stone-400 flex items-center gap-1 text-[11px]">
                    <RotateCw size={13} className="group-hover:rotate-180 transition-transform duration-500 ease-out" />
                    <span>Klik untuk membalik kartu</span>
                  </span>
                </div>

                <div className="my-4 sm:my-8 space-y-2">
                  <div className="text-3xl sm:text-5xl font-kanji font-bold text-[#0F1D38] dark:text-white break-words">
                    {currentCard.frontJapanese}
                  </div>
                  {currentCard.frontSub && (
                    <div className="text-xs font-mono text-stone-400">
                      {currentCard.frontSub}
                    </div>
                  )}
                  <div className="pt-2 inline-block" onClick={(e) => e.stopPropagation()}>
                    <AudioButton text={currentCard.frontJapanese} size="sm" />
                  </div>
                </div>

                <div className="text-xs text-stone-400 font-medium">
                  Klik kartu untuk melihat arti
                </div>
              </div>

              {/* BACK FACE */}
              <div className="km-flip-face km-flip-face-back w-full min-h-[225px] sm:min-h-[300px] bg-white dark:bg-[#131B2E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border-2 border-[#C8102E]/40 dark:border-[#F18BAE]/40 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between text-center group">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FDF2F4] dark:bg-[#C8102E]/20 text-[#C8102E] dark:text-[#F18BAE]">
                    ARTI JAWABAN
                  </span>
                  <span className="text-stone-400 flex items-center gap-1 text-[11px]">
                    <RotateCw size={13} className="group-hover:rotate-180 transition-transform duration-500 ease-out" />
                    <span>Klik untuk balik depan</span>
                  </span>
                </div>

                <div className="my-4 sm:my-6 space-y-3">
                  <div className="text-2xl sm:text-3xl font-bold text-[#C8102E] dark:text-[#FB7185] break-words">
                    {currentCard.backIndonesian}
                  </div>

                  {currentCard.exampleSentence && (
                    <div className="p-3 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300 font-jp leading-relaxed max-w-sm mx-auto">
                      {currentCard.exampleSentence}
                    </div>
                  )}

                  <div className="text-[11px] text-stone-400 font-mono">
                    Interval SRS berikutnya: {currentCard.intervalDays} hari · Repetisi: {currentCard.repetitions}x
                  </div>
                </div>

                <div className="text-xs text-stone-400 font-medium">
                  Pilih tingkat kemudahan di bawah:
                </div>
              </div>
            </div>
          </div>

          {/* SRS Rating Action Buttons */}
          {isFlipped ? (
            <div className="grid grid-cols-3 gap-2 sm:gap-3 animate-slide-up-reveal motion-reduce:animate-none">
              <button
                type="button"
                onClick={() => handleSRSReview('difficult')}
                className="p-2.5 sm:p-3 text-[11px] sm:text-xs font-semibold rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 transition-all duration-300 ease-out flex flex-col items-center justify-center text-center gap-1 card-hover-effect hover:scale-105 active:scale-95 motion-reduce:transition-none"
              >
                <AlertCircle size={16} />
                <span>Sulit (1 Hari)</span>
              </button>

              <button
                type="button"
                onClick={() => handleSRSReview('learning')}
                className="p-2.5 sm:p-3 text-[11px] sm:text-xs font-semibold rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 transition-all duration-300 ease-out flex flex-col items-center justify-center text-center gap-1 card-hover-effect hover:scale-105 active:scale-95 motion-reduce:transition-none"
              >
                <RotateCw size={16} />
                <span>Cukup Hafal</span>
              </button>

              <button
                type="button"
                onClick={() => handleSRSReview('mastered')}
                className="p-2.5 sm:p-3 text-[11px] sm:text-xs font-semibold rounded-xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 ease-out flex flex-col items-center justify-center text-center gap-1 card-hover-effect hover:scale-105 active:scale-95 motion-reduce:transition-none"
              >
                <CheckCircle2 size={16} />
                <span>Sangat Mudah</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full py-3 text-xs font-semibold text-white bg-[#0F1D38] hover:bg-[#0A1224] rounded-xl shadow-xs transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none"
            >
              Buka Arti Jawaban
            </button>
          )}
        </div>
        </ScrollReveal>
      ) : (
        <ScrollReveal>
        <div className="p-12 text-center bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 max-w-md mx-auto card-hover-effect">
          <Layers size={36} className="mx-auto text-stone-300 dark:text-stone-600 mb-3" />
          <h3 className="text-base font-semibold text-stone-800 dark:text-white">Deck Kosong</h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Belum ada kartu di deck ini. Tambahkan kartu dari daftar kosakata atau klik tombol Buat Kartu Baru.
          </p>
        </div>
        </ScrollReveal>
      )}

      {/* Create Card Modal */}
      {isAddModalOpen && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in motion-reduce:animate-none"
            onClick={() => setIsAddModalOpen(false)}
          >
            <div
              className="bg-white dark:bg-[#131B2E] rounded-2xl shadow-2xl w-full max-w-[94vw] sm:max-w-md max-h-[85dvh] sm:max-h-[90dvh] overflow-y-auto p-4 sm:p-6 border border-stone-200 dark:border-stone-700 animate-modal-pop motion-reduce:animate-none space-y-3.5 sm:space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Tambah Flashcard Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-stone-700 dark:text-stone-300 block mb-1">
                  Sisi Depan (Bahasa Jepang)*
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 毎朝 (まいあさ)"
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:ring-2 focus:ring-[#C8102E]/20"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 dark:text-stone-300 block mb-1">
                  Bacaan / Romaji
                </label>
                <input
                  type="text"
                  placeholder="Contoh: maiasa"
                  value={newSub}
                  onChange={(e) => setNewSub(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:ring-2 focus:ring-[#C8102E]/20"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 dark:text-stone-300 block mb-1">
                  Sisi Belakang (Arti Bahasa Indonesia)*
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Setiap pagi"
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:ring-2 focus:ring-[#C8102E]/20"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 dark:text-stone-300 block mb-1">
                  Nama Deck Kategori
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Kosakata Utama"
                  value={newDeck}
                  onChange={(e) => setNewDeck(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:ring-2 focus:ring-[#C8102E]/20"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 dark:text-stone-300 block mb-1">
                  Contoh Kalimat (Opsional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Contoh: 毎朝六時に起きます。"
                  value={newSentence}
                  onChange={(e) => setNewSentence(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl focus:bg-white dark:focus:bg-[#131B2E] focus:ring-2 focus:ring-[#C8102E]/20"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#C8102E] hover:bg-[#A00C24] text-white font-semibold shadow-xs"
                >
                  Simpan Kartu
                </button>
              </div>
            </form>
          </div>
        </div>
        </ModalPortal>
      )}

      {/* Mistake Review Modal */}
      <MistakeReviewModal
        isOpen={isMistakeModalOpen}
        items={reviewItems}
        onClose={() => {
          setIsMistakeModalOpen(false);
          loadMistakes();
        }}
        onProgressUpdated={onProgressUpdated}
      />
    </div>
  );
};
