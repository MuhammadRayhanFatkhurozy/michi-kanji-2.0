/**
 * Shared Interactive Quiz Renderer for Hiragana, Katakana, and Kanji.
 * Keeps existing Kanji Michi card aesthetic intact while rendering all 6 varied
 * question types from quizEngine.ts, recording per-item SRS stats, and providing
 * crisp GPU-only quiz animations (slide transitions, option stagger, shake/pulse,
 * streak pop, scaleX progress bar, and 800ms score count-up).
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  QuizQuestion,
  QuizSessionMeta,
  fisherYatesShuffle,
  isTypedRomajiCorrect,
  recordQuizAnswer,
} from '../../utils/quizEngine';
import { AudioButton } from './AudioButton';
import { ScaleProgressBar, CountUpNumber } from './MotionPrimitives';
import { audioService } from '../../services/audioService';
import { storageService } from '../../services/storageService';
import { recordMistake } from '../../utils/mistakeBank';
import { Sparkles, RefreshCw, Volume2, ArrowRight, Check, X, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface InteractiveQuizSessionProps {
  questions: QuizQuestion[];
  meta?: QuizSessionMeta;
  title?: string;
  finishTitle?: string;
  onRestart: () => void;
  onProgressUpdated?: (newProgress: any) => void;
  topControls?: React.ReactNode;
}

export const InteractiveQuizSession: React.FC<InteractiveQuizSessionProps> = ({
  questions,
  meta,
  finishTitle = 'Kuis Selesai!',
  onRestart,
  onProgressUpdated,
  topControls,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Smooth question slide transition (< 400ms total)
  const [isExitingQuestion, setIsExitingQuestion] = useState(false);
  const advanceTimerRef = useRef<number | null>(null);

  // Per-question answer states
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [typedResult, setTypedResult] = useState<'correct' | 'wrong' | null>(null);

  // Pair matching mini-game state for 'kana-pair-match'
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [selectedLeftHira, setSelectedLeftHira] = useState<string | null>(null);
  const [selectedRightKata, setSelectedRightKata] = useState<string | null>(null);
  const [pairMistakes, setPairMistakes] = useState(0);
  const [pairWrongFlash, setPairWrongFlash] = useState(false);
  const [pairQuestionDone, setPairQuestionDone] = useState(false);

  // Synchronous guard preventing double-tap / double-submit on finish
  const finishLockRef = useRef<boolean>(false);

  // Reset internal cursor whenever a new set of questions is passed
  const sessionKey = useMemo(
    () => questions.map((q) => q.id).join('|'),
    [questions]
  );

  useEffect(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    finishLockRef.current = false;
    setQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setIsFinished(false);
    setIsExitingQuestion(false);
    resetPerQuestionState();
  }, [sessionKey]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const resetPerQuestionState = () => {
    setSelectedOption(null);
    setTypedInput('');
    setTypedResult(null);
    setMatchedPairIds([]);
    setSelectedLeftHira(null);
    setSelectedRightKata(null);
    setPairMistakes(0);
    setPairWrongFlash(false);
    setPairQuestionDone(false);
  };

  const currentQ = questions[questionIndex];

  // Independently shuffle right column katakana for 'kana-pair-match'
  const shuffledRightKatakana = useMemo(() => {
    if (!currentQ || currentQ.type !== 'kana-pair-match' || !currentQ.pairs) return [];
    return fisherYatesShuffle(currentQ.pairs.map((p) => p.katakana));
  }, [currentQ]);

  const isAnswered =
    selectedOption !== null || typedResult !== null || pairQuestionDone;

  const finishSession = () => {
    if (finishLockRef.current) return;
    finishLockRef.current = true;
    setIsFinished(true);
    try {
      const qCount = Math.max(1, questions.length);
      storageService.recordLearningActivity(qCount, 2);
      let latest = storageService.updateProgress((progress) => ({
        ...progress,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          quizzesCompleted: (progress.dailyTodayStats?.quizzesCompleted || 0) + 1,
        },
      }));
      latest = storageService.recordDailyMissionEvent(
        'quiz',
        qCount,
        `iq:${meta?.bank || 'general'}:${sessionKey}`
      );
      if (
        (meta?.bank === 'hiragana' || meta?.bank === 'katakana') &&
        questions.length > 0 &&
        score / questions.length >= 0.7
      ) {
        latest = storageService.markKanaQuizPassed(meta.bank);
      }
      if (onProgressUpdated) onProgressUpdated(latest);
    } catch {}
    try {
      confetti({ particleCount: 50 });
    } catch {}
  };

  const handleAdvance = () => {
    if (isExitingQuestion) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      if (questionIndex + 1 < questions.length) {
        setQuestionIndex((prev) => prev + 1);
        resetPerQuestionState();
      } else {
        finishSession();
      }
      return;
    }

    // Brief 135ms fade-out + slide-left, then 240ms fade-in + slide-right (never > 400ms)
    setIsExitingQuestion(true);
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      setIsExitingQuestion(false);
      if (questionIndex + 1 < questions.length) {
        setQuestionIndex((prev) => prev + 1);
        resetPerQuestionState();
      } else {
        finishSession();
      }
    }, 135);
  };

  const handleSelectOption = (optIdx: number) => {
    if (!currentQ || isAnswered || isExitingQuestion) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
      recordMistake(currentQ.bank, currentQ.itemId);
    }
    recordQuizAnswer(currentQ.itemId, isCorrect);
  };

  const handleSubmitTypedRomaji = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ || isAnswered || isExitingQuestion || !typedInput.trim()) return;
    const accepted = currentQ.acceptedTextAnswers || [currentQ.correctAnswer];
    const isCorrect = isTypedRomajiCorrect(typedInput, accepted);
    setTypedResult(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
      recordMistake(currentQ.bank, currentQ.itemId);
    }
    recordQuizAnswer(currentQ.itemId, isCorrect);
  };

  const tryMatchPair = (hira: string | null, kata: string | null) => {
    if (!currentQ?.pairs || !hira || !kata || pairQuestionDone || isExitingQuestion) return;
    const matched = currentQ.pairs.find(
      (p) => p.hiragana === hira && p.katakana === kata
    );

    if (matched) {
      const nextMatched = [...matchedPairIds, matched.id];
      setMatchedPairIds(nextMatched);
      setSelectedLeftHira(null);
      setSelectedRightKata(null);
      setPairWrongFlash(false);

      if (nextMatched.length >= currentQ.pairs.length) {
        const cleanPass = pairMistakes === 0;
        if (cleanPass) {
          setScore((prev) => prev + 1);
          setStreak((prev) => prev + 1);
        } else {
          setStreak(0);
          recordMistake(currentQ.bank, currentQ.itemId);
        }
        recordQuizAnswer(currentQ.itemId, cleanPass);
        setPairQuestionDone(true);
      }
    } else {
      setPairMistakes((prev) => prev + 1);
      setPairWrongFlash(true);
      setTimeout(() => {
        setSelectedLeftHira(null);
        setSelectedRightKata(null);
        setPairWrongFlash(false);
      }, 360);
    }
  };

  const handleClickLeftHira = (hira: string) => {
    if (!currentQ?.pairs || pairQuestionDone || isExitingQuestion) return;
    const pairObj = currentQ.pairs.find((p) => p.hiragana === hira);
    if (pairObj && matchedPairIds.includes(pairObj.id)) return;
    setSelectedLeftHira(hira);
    tryMatchPair(hira, selectedRightKata);
  };

  const handleClickRightKata = (kata: string) => {
    if (!currentQ?.pairs || pairQuestionDone || isExitingQuestion) return;
    const pairObj = currentQ.pairs.find((p) => p.katakana === kata);
    if (pairObj && matchedPairIds.includes(pairObj.id)) return;
    setSelectedRightKata(kata);
    tryMatchPair(selectedLeftHira, kata);
  };

  const playQuestionAudio = () => {
    if (!currentQ?.audioText) return;
    audioService.speak(currentQ.audioText, { rate: 0.9 });
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-md mx-auto p-6 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm text-center space-y-4 animate-modal-pop motion-reduce:animate-none">
        {topControls}
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Soal belum tersedia untuk filter saat ini.
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F1D38] dark:bg-[#C8102E] rounded-xl transition-all duration-300 ease-out hover:scale-105 active:scale-95 focus-visible:ring-2 motion-reduce:transition-none"
        >
          <RefreshCw size={14} />
          <span>Muat Ulang Soal</span>
        </button>
      </div>
    );
  }

  const completedRatioCount = isFinished
    ? questions.length
    : questionIndex + (isAnswered ? 1 : 0);

  return (
    <div className="max-w-md mx-auto p-5 sm:p-6 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm text-center space-y-4 overflow-hidden">
      {topControls}

      {!isFinished && currentQ ? (
        <>
          {/* Header Row: Question Count, Streak Badge & Score */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 font-mono">
              <span>
                Soal {questionIndex + 1} dari {questions.length}
              </span>
              <div className="flex items-center gap-1.5">
                {streak > 0 && (
                  <span
                    key={`streak-${streak}`}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/70 dark:border-amber-700/70 text-[10px] font-sans font-bold animate-streak-pop motion-reduce:animate-none"
                  >
                    <Flame size={11} className="text-amber-600 dark:text-amber-400 fill-current" />
                    <span>{streak}x</span>
                  </span>
                )}
                {currentQ.badge && (
                  <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-[#18233C] text-[10px] font-sans font-semibold text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                    {currentQ.badge}
                  </span>
                )}
                <span className="tabular-nums font-semibold">Skor: {score}</span>
              </div>
            </div>

            {/* GPU scaleX Quiz Progress Bar */}
            <ScaleProgressBar
              value={completedRatioCount}
              max={questions.length}
              minVisibleRatio={0.04}
              ariaLabel="Progres sesi kuis"
              trackClassName="w-full h-1.5 rounded-full bg-stone-100 dark:bg-[#18233C] overflow-hidden"
              fillClassName="h-full w-full rounded-full bg-[#C8102E]"
            />
          </div>

          {meta?.kanjiScope === 'favorites' && meta.backfilledCount > 0 && questionIndex === 0 && (
            <div className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 rounded-xl px-3 py-1.5 text-left animate-fade-in motion-reduce:animate-none">
              Favorit tersedia {meta.favoritesInSession} soal, ditambah {meta.backfilledCount} kanji yang belum dikuasai agar 1 sesi tetap penuh.
            </div>
          )}

          {/* Question Slide Wrapper (exit left / enter right) */}
          <div
            key={`q-slide-${questionIndex}-${currentQ.id}`}
            className={`space-y-4 transition-[transform,opacity] duration-150 ease-out motion-reduce:transition-none motion-reduce:animate-none ${
              isExitingQuestion
                ? 'opacity-0 -translate-x-6 pointer-events-none'
                : 'animate-quiz-enter-right'
            }`}
          >
            {/* Prompt area */}
            <div className="space-y-3">
              <div className="text-xs text-stone-500 dark:text-stone-400 font-semibold uppercase tracking-wide">
                {currentQ.promptTitle}
              </div>

              {currentQ.type === 'audio-to-char' ? (
                <div className="py-3 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={playQuestionAudio}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#0F1D38] dark:bg-[#C8102E] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all duration-300 ease-out hover:scale-105 hover:shadow-md active:scale-95 focus-visible:ring-2 motion-reduce:transition-none"
                  >
                    <Volume2 size={18} />
                    <span>Putar Suara (ja-JP)</span>
                  </button>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    {currentQ.promptHint || 'Dengarkan pelafalan lalu pilih huruf yang sesuai.'}
                  </p>
                </div>
              ) : currentQ.type === 'kana-pair-match' ? (
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  {currentQ.promptMain}
                </p>
              ) : (
                <div>
                  <div
                    className={`${
                      currentQ.promptMain.length <= 3
                        ? 'text-6xl sm:text-7xl'
                        : currentQ.promptMain.length <= 10
                        ? 'text-3xl sm:text-4xl'
                        : 'text-xl sm:text-2xl'
                    } font-jp font-bold text-stone-900 dark:text-white my-3 break-words`}
                  >
                    {currentQ.promptMain}
                  </div>
                  {currentQ.promptHint && (
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 mb-2">
                      {currentQ.promptHint}
                    </p>
                  )}
                  {currentQ.audioText && (
                    <div className="flex justify-center">
                      <AudioButton text={currentQ.audioText} size="sm" />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Interactive Body by Question Type */}
            {currentQ.type === 'type-romaji' && (
              <form onSubmit={handleSubmitTypedRomaji} className="space-y-3">
                <input
                  type="text"
                  value={typedInput}
                  disabled={isAnswered}
                  onChange={(e) => setTypedInput(e.target.value)}
                  placeholder="Ketik romaji di sini (contoh: shi, nichi)..."
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className={`w-full px-3.5 py-2.5 text-sm font-mono text-center bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-xl transition-all duration-300 ease-out focus:outline-hidden focus-visible:ring-2 focus:ring-2 focus:ring-[#C8102E] motion-reduce:transition-none ${
                    typedResult === 'wrong' ? 'animate-quiz-shake border-rose-500' : ''
                  } ${typedResult === 'correct' ? 'animate-quiz-correct-pulse border-emerald-500' : ''}`}
                />
                {!isAnswered && (
                  <button
                    type="submit"
                    disabled={!typedInput.trim()}
                    className="w-full py-2.5 text-xs font-semibold text-white bg-[#C8102E] hover:bg-[#A00C24] disabled:bg-stone-300 dark:disabled:bg-stone-700 rounded-xl transition-all duration-300 ease-out hover:scale-105 active:scale-95 disabled:hover:scale-100 focus-visible:ring-2 motion-reduce:transition-none"
                  >
                    Periksa Jawaban
                  </button>
                )}
                {typedResult && (
                  <div
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 motion-reduce:animate-none ${
                      typedResult === 'correct'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 animate-quiz-correct-pulse'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800 animate-quiz-shake'
                    }`}
                  >
                    {typedResult === 'correct' ? (
                      <>
                        <Check size={15} className="animate-check-appear motion-reduce:animate-none" />
                        <span>Tepat! Jawaban: {currentQ.correctAnswer}</span>
                      </>
                    ) : (
                      <>
                        <X size={15} />
                        <span>Kurang tepat. Jawaban benar: {currentQ.correctAnswer}</span>
                      </>
                    )}
                  </div>
                )}
              </form>
            )}

            {currentQ.type === 'kana-pair-match' && currentQ.pairs && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                      Hiragana
                    </div>
                    {currentQ.pairs.map((p, idx) => {
                      const isMatched = matchedPairIds.includes(p.id);
                      const isSelected = selectedLeftHira === p.hiragana;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={isMatched || pairQuestionDone}
                          onClick={() => handleClickLeftHira(p.hiragana)}
                          style={{ animationDelay: `${idx * 60}ms` }}
                          className={`w-full p-2.5 sm:p-3 rounded-xl text-xl font-jp font-bold border transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 focus-visible:ring-2 animate-slide-up-reveal motion-reduce:transition-none motion-reduce:animate-none ${
                            isMatched
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 opacity-60 animate-quiz-correct-pulse'
                              : isSelected && pairWrongFlash
                              ? 'bg-rose-600 text-white border-rose-600 animate-quiz-shake'
                              : isSelected
                              ? 'bg-[#0F1D38] text-white border-[#0F1D38]'
                              : 'bg-stone-50 dark:bg-[#18233C] hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700'
                          }`}
                        >
                          {p.hiragana}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                      Katakana
                    </div>
                    {shuffledRightKatakana.map((kataChar, idx) => {
                      const pairObj = currentQ.pairs!.find((p) => p.katakana === kataChar);
                      const isMatched = Boolean(pairObj && matchedPairIds.includes(pairObj.id));
                      const isSelected = selectedRightKata === kataChar;
                      return (
                        <button
                          key={kataChar}
                          type="button"
                          disabled={isMatched || pairQuestionDone}
                          onClick={() => handleClickRightKata(kataChar)}
                          style={{ animationDelay: `${idx * 60}ms` }}
                          className={`w-full p-2.5 sm:p-3 rounded-xl text-xl font-jp font-bold border transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 focus-visible:ring-2 animate-slide-up-reveal motion-reduce:transition-none motion-reduce:animate-none ${
                            isMatched
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 opacity-60 animate-quiz-correct-pulse'
                              : isSelected && pairWrongFlash
                              ? 'bg-rose-600 text-white border-rose-600 animate-quiz-shake'
                              : isSelected
                              ? 'bg-[#C8102E] text-white border-[#C8102E]'
                              : 'bg-stone-50 dark:bg-[#18233C] hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700'
                          }`}
                        >
                          {kataChar}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {pairMistakes > 0 && !pairQuestionDone && (
                  <div className="text-[11px] text-rose-500 font-medium animate-fade-in">
                    Kesalahan pasangan: {pairMistakes}x
                  </div>
                )}
              </div>
            )}

            {currentQ.options && currentQ.options.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrectOpt = optIdx === currentQ.correctIndex;

                  let btnStyle =
                    'bg-stone-50 dark:bg-[#18233C] hover:bg-stone-100 dark:hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-md text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700';

                  if (selectedOption !== null) {
                    if (isCorrectOpt) {
                      btnStyle =
                        'bg-emerald-600 text-white border-emerald-600 font-bold shadow-md animate-quiz-correct-pulse';
                    } else if (isSelected) {
                      btnStyle =
                        'bg-rose-600 text-white border-rose-600 animate-quiz-shake';
                    } else {
                      btnStyle =
                        'bg-stone-50 dark:bg-[#18233C] text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-700 opacity-60';
                    }
                  }

                  const isJapaneseOpt = /[\u3040-\u30ff\u4e00-\u9faf]/.test(opt);

                  return (
                    <button
                      key={`${opt}-${optIdx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(optIdx)}
                      style={
                        selectedOption === null
                          ? { animationDelay: `${optIdx * 60}ms` }
                          : undefined
                      }
                      className={`relative p-3 min-h-[46px] ${
                        isJapaneseOpt ? 'text-lg font-jp' : 'text-xs sm:text-sm font-sans'
                      } font-bold rounded-xl border transition-all duration-300 ease-out active:scale-95 focus-visible:ring-2 break-words flex items-center justify-center gap-1.5 ${
                        selectedOption === null
                          ? 'animate-slide-up-reveal'
                          : ''
                      } motion-reduce:transition-none motion-reduce:animate-none ${btnStyle}`}
                    >
                      <span className="break-words">{opt}</span>
                      {selectedOption !== null && isCorrectOpt && (
                        <Check
                          size={15}
                          strokeWidth={2.8}
                          className="shrink-0 animate-check-appear motion-reduce:animate-none"
                        />
                      )}
                      {selectedOption !== null && isSelected && !isCorrectOpt && (
                        <X size={15} strokeWidth={2.5} className="shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Feedback & Slide-Up Next Button */}
            {isAnswered && (
              <div className="space-y-3 pt-1 animate-slide-up-reveal motion-reduce:animate-none">
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200/80 dark:border-stone-700 text-xs text-stone-600 dark:text-stone-300 text-left leading-relaxed">
                  {currentQ.explanation}
                </div>

                <button
                  type="button"
                  onClick={handleAdvance}
                  disabled={isExitingQuestion}
                  className="w-full py-2.5 text-xs font-semibold text-white bg-[#0F1D38] dark:bg-[#C8102E] hover:opacity-95 hover:scale-105 active:scale-95 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 ease-out focus-visible:ring-2 motion-reduce:transition-none"
                >
                  <span>
                    {questionIndex + 1 < questions.length
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Kuis'}
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4 py-4 animate-modal-pop motion-reduce:animate-none">
          <Sparkles size={48} className="mx-auto text-amber-500 animate-check-appear motion-reduce:animate-none" />
          <h3 className="text-xl font-bold text-stone-900 dark:text-white">
            {finishTitle}
          </h3>
          <p className="text-sm text-stone-600 dark:text-stone-300">
            Skor Anda:{' '}
            <strong className="text-[#C8102E] dark:text-[#FB7185] font-mono">
              <CountUpNumber target={score} durationMs={800} /> / {questions.length}
            </strong>
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-2 mx-auto px-4 py-2 text-xs font-semibold text-white bg-[#0F1D38] dark:bg-[#C8102E] rounded-xl hover:opacity-95 hover:scale-105 active:scale-95 transition-all duration-300 ease-out focus-visible:ring-2 motion-reduce:transition-none"
          >
            <RefreshCw size={14} />
            <span>Ulangi Kuis (Soal Baru)</span>
          </button>
        </div>
      )}
    </div>
  );
};
