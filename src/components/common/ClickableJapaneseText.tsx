/**
 * Clickable Japanese Dialogue Text with Dictionary Popover (Desktop)
 * and Bottom Sheet (Mobile).
 * Integrates with existing AudioButton and Flashcards deck via storageService.
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { DictEntry, tokenizeJapaneseText } from '../../utils/dictionaryMatcher';
import { storageService } from '../../services/storageService';
import { AudioButton } from './AudioButton';
import { ModalPortal } from './ModalPortal';
import { X, Plus, Check } from 'lucide-react';

interface ClickableJapaneseTextProps {
  text: string;
  showRomaji?: boolean;
  showFurigana?: boolean;
  className?: string;
}

export const ClickableJapaneseText: React.FC<ClickableJapaneseTextProps> = ({
  text,
  showRomaji = true,
  showFurigana = true,
  className = '',
}) => {
  const tokens = useMemo(() => tokenizeJapaneseText(text), [text]);
  const [activeEntry, setActiveEntry] = useState<DictEntry | null>(null);
  const [anchorRect, setAnchorRect] = useState<{ top: number; left: number } | null>(null);
  const [addedKeys, setAddedKeys] = useState<Record<string, boolean>>({});
  const popoverRef = useRef<HTMLDivElement>(null);

  const isAlreadyInFlashcards = (entry: DictEntry): boolean => {
    const key = `${entry.type}:${entry.id}`;
    if (addedKeys[key]) return true;
    const cards = storageService.getFlashcards();
    const targetFront =
      entry.type === 'kanji'
        ? entry.surface
        : entry.surface === entry.readingKana
        ? entry.surface
        : `${entry.surface} (${entry.readingKana})`;
    return cards.some(
      (c) => c.frontJapanese === targetFront || c.frontJapanese === entry.surface
    );
  };

  const handleClose = () => {
    setActiveEntry(null);
    setAnchorRect(null);
  };

  useEffect(() => {
    if (!activeEntry) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener('keydown', handleEsc);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeEntry]);

  const handleWordClick = (e: React.MouseEvent<HTMLButtonElement>, entry: DictEntry) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const popoverWidth = 300;
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - popoverWidth / 2),
      window.innerWidth - popoverWidth - 12
    );
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow > 230 ? rect.bottom + 8 : Math.max(12, rect.top - 220);

    setAnchorRect({ top, left });
    setActiveEntry(entry);
  };

  const handleAddToFlashcard = (entry: DictEntry) => {
    const key = `${entry.type}:${entry.id}`;
    if (isAlreadyInFlashcards(entry)) return;

    const frontJapanese =
      entry.type === 'kanji'
        ? entry.surface
        : entry.surface === entry.readingKana
        ? entry.surface
        : `${entry.surface} (${entry.readingKana})`;

    storageService.addFlashcard({
      type: entry.type,
      frontJapanese,
      frontSub: entry.romaji,
      backIndonesian: entry.meaningId,
      exampleSentence: entry.exampleSentence,
      level: entry.level,
      deckName: entry.type === 'kanji' ? 'Kanji dari Dialog' : 'Kosakata dari Dialog',
    });

    setAddedKeys((prev) => ({ ...prev, [key]: true }));
  };

  const inDeck = activeEntry ? isAlreadyInFlashcards(activeEntry) : false;

  const renderCardContent = (entry: DictEntry) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#243963] text-white">
              {entry.type === 'kanji' ? 'Kanji' : 'Kosakata'}
            </span>
            {entry.level && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-[#F3D8A1]">
                {entry.level}
              </span>
            )}
          </div>
          <div className="text-2xl font-bold font-kanji text-[#0F1D38] dark:text-[#F4F1EB] pt-1 break-words">
            {entry.surface}
          </div>
          {showFurigana && entry.readingKana && entry.readingKana !== entry.surface && (
            <div className="text-xs font-jp text-[#C8102E] dark:text-[#F18BAE] font-medium">
              {entry.readingKana}
            </div>
          )}
          {showRomaji && entry.romaji && (
            <div className="text-[11px] font-mono text-stone-500 dark:text-[#9AAAC5]">
              {entry.romaji}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <AudioButton
            text={entry.readingKana && entry.type === 'vocab' ? entry.readingKana : entry.surface}
            size="sm"
          />
          <button
            type="button"
            onClick={handleClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Tutup detail kata"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-1">
        <div className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-500 dark:text-[#9AAAC5]">
          Arti Bahasa Indonesia
        </div>
        <div className="text-sm font-semibold text-stone-900 dark:text-[#F4F1EB] leading-snug">
          {entry.meaningId}
        </div>
      </div>

      <button
        type="button"
        disabled={inDeck}
        onClick={() => handleAddToFlashcard(entry)}
        className={`w-full min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:cursor-default ${
          inDeck
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
            : 'bg-[#D5103B] hover:bg-[#BC0E34] text-white shadow-xs'
        }`}
      >
        {inDeck ? (
          <>
            <Check size={14} />
            <span>Sudah di Flashcard</span>
          </>
        ) : (
          <>
            <Plus size={14} />
            <span>+ Tambah ke Flashcard</span>
          </>
        )}
      </button>
    </div>
  );

  return (
    <>
      <span className={className}>
        {tokens.map((tok, idx) =>
          tok.matched && tok.entry ? (
            <button
              key={idx}
              type="button"
              onClick={(e) => handleWordClick(e, tok.entry!)}
              className={`inline font-inherit leading-inherit align-baseline rounded px-0.5 -mx-0.5 transition-colors cursor-pointer border-b border-dotted border-[#C8102E]/50 dark:border-[#F18BAE]/60 hover:bg-[#FDF2F4] dark:hover:bg-[#D5103B]/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5103B] ${
                activeEntry?.id === tok.entry.id && activeEntry?.surface === tok.entry.surface
                  ? 'bg-[#FDF2F4] dark:bg-[#D5103B]/25 text-[#C8102E] dark:text-[#F18BAE]'
                  : ''
              }`}
              title={`Ketuk untuk arti "${tok.text}"`}
            >
              {tok.text}
            </button>
          ) : (
            <React.Fragment key={idx}>{tok.text}</React.Fragment>
          )
        )}
      </span>

      {activeEntry && (
        <ModalPortal>
          {/* Mobile Bottom Sheet (< md) */}
          <div
            className="md:hidden fixed inset-0 z-[85] bg-black/55 backdrop-blur-xs flex items-end justify-center animate-fade-in"
            onClick={handleClose}
          >
            <div
              className="w-full max-w-lg bg-white dark:bg-[#142443] border-t border-stone-200 dark:border-[#2B4370] text-stone-900 dark:text-[#F4F1EB] rounded-t-3xl p-5 pb-7 shadow-2xl animate-modal-pop"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-10 h-1 rounded-full bg-stone-300 dark:bg-[#3B568E] mx-auto mb-3.5" />
              {renderCardContent(activeEntry)}
            </div>
          </div>

          {/* Desktop Popover (>= md) */}
          <div
            ref={popoverRef}
            style={
              anchorRect
                ? { top: `${anchorRect.top}px`, left: `${anchorRect.left}px`, width: '300px' }
                : undefined
            }
            className="hidden md:block fixed z-[85] bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#2B4370] text-stone-900 dark:text-[#F4F1EB] rounded-2xl p-4 shadow-2xl animate-modal-pop"
          >
            {renderCardContent(activeEntry)}
          </div>
        </ModalPortal>
      )}
    </>
  );
};
