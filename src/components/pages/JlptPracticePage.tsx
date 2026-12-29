/**
 * JLPT Practice & Simulation Exam Module (N5, N4, N3)
 * Full mock tests across Vocabulary, Kanji, Grammar, Reading, and Listening.
 * Features test timer, score calculation, category accuracy breakdown, and answer review.
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { JLPTQuestion, JLPTLevel, PracticeResumeRequest, UserProgress } from '../../types';
import { JLPT_QUESTIONS } from '../../data/jlptData';
import { KANJI_DATA } from '../../data/kanjiData';
import { AudioButton } from '../common/AudioButton';
import { STORAGE_KEY_JLPT_RESUME, storageService } from '../../services/storageService';
import { getLocalDateKey, upsertDailyActivity } from '../../utils/activityHistory';
import {
  buildJlptSimulationQuestions,
  KanjiQuizScope,
  recordQuizAnswer,
} from '../../utils/quizEngine';
import { recordMistake } from '../../utils/mistakeBank';
import {
  Award,
  Timer,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ScaleProgressBar, CountUpNumber, ScrollReveal } from '../common/MotionPrimitives';

interface JlptPracticePageProps {
  progress: UserProgress;
  onProgressUpdated: (newProgress: UserProgress) => void;
  resumeRequest?: PracticeResumeRequest | null;
}

interface JlptDraftState {
  attemptId: string;
  selectedLevel: JLPTLevel;
  selectedCategory: 'ALL' | 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening';
  kanjiScope: KanjiQuizScope;
  sessionQuestions: JLPTQuestion[];
  currentQuestionIndex: number;
  userAnswers: Record<number, number>;
  secondsRemaining: number;
}

function readJlptDraft(): JlptDraftState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_JLPT_RESUME);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<JlptDraftState>;
    if (
      !parsed ||
      !Array.isArray(parsed.sessionQuestions) ||
      parsed.sessionQuestions.length === 0 ||
      typeof parsed.attemptId !== 'string'
    ) {
      return null;
    }
    return {
      attemptId: parsed.attemptId,
      selectedLevel:
        parsed.selectedLevel === 'N4' || parsed.selectedLevel === 'N3'
          ? parsed.selectedLevel
          : 'N5',
      selectedCategory: parsed.selectedCategory || 'ALL',
      kanjiScope: parsed.kanjiScope === 'favorites' ? 'favorites' : 'all',
      sessionQuestions: parsed.sessionQuestions,
      currentQuestionIndex: Math.min(
        Math.max(0, Number(parsed.currentQuestionIndex) || 0),
        parsed.sessionQuestions.length - 1
      ),
      userAnswers: parsed.userAnswers || {},
      secondsRemaining: Math.max(10, Number(parsed.secondsRemaining) || 600),
    };
  } catch {
    return null;
  }
}

export const JlptPracticePage: React.FC<JlptPracticePageProps> = ({
  progress,
  onProgressUpdated,
  resumeRequest,
}) => {
  const initialDraft = useMemo(() => readJlptDraft(), []);

  const [selectedLevel, setSelectedLevel] = useState<JLPTLevel>(
    initialDraft?.selectedLevel ||
      (resumeRequest?.type === 'jlpt' && resumeRequest.resumeMeta.jlptLevel) ||
      'N5'
  );
  const [selectedCategory, setSelectedCategory] = useState<
    'ALL' | 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening'
  >(
    initialDraft?.selectedCategory ||
      (resumeRequest?.type === 'jlpt' && resumeRequest.resumeMeta.jlptCategory) ||
      'ALL'
  );
  const [kanjiScope, setKanjiScope] = useState<KanjiQuizScope>(
    initialDraft?.kanjiScope || 'all'
  );

  const [isTestRunning, setIsTestRunning] = useState<boolean>(Boolean(initialDraft));
  const [sessionQuestions, setSessionQuestions] = useState<JLPTQuestion[]>(
    initialDraft?.sessionQuestions || []
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    initialDraft?.currentQuestionIndex || 0
  );
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>(
    initialDraft?.userAnswers || {}
  );
  const [secondsRemaining, setSecondsRemaining] = useState<number>(
    initialDraft?.secondsRemaining || 600
  );
  const [questionTransitioning, setQuestionTransitioning] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const transitionTimerRef = useRef<number | null>(null);
  const finishingRef = useRef<boolean>(false);
  const attemptIdRef = useRef<string>(initialDraft?.attemptId || `jlpt-${Date.now()}`);
  const [testResult, setTestResult] = useState<{
    score: number;
    total: number;
    percentage: number;
    categoryScores: Record<string, { correct: number; total: number }>;
  } | null>(null);

  // Preview count when idle (without mutating recent-ID history until test actually starts)
  const previewQuestionCount = useMemo(() => {
    const staticCount = JLPT_QUESTIONS.filter((q) => {
      if (q.level !== selectedLevel) return false;
      if (selectedCategory !== 'ALL' && q.category !== selectedCategory) return false;
      return true;
    }).length;
    if (selectedCategory === 'kanji') return staticCount + 7;
    if (selectedCategory === 'ALL') return staticCount + 4;
    return staticCount;
  }, [selectedLevel, selectedCategory]);

  const activeQuestions = sessionQuestions;

  // Render JLPT prompt safely supporting <u>...</u> underline markers
  const renderPromptWithUnderline = (text: string) => {
    const parts = text.split(/(<u>.*?<\/u>)/g);
    return parts.map((part, idx) => {
      const match = part.match(/^<u>(.*?)<\/u>$/);
      if (match) {
        return (
          <span
            key={idx}
            className="underline decoration-2 decoration-[#C8102E] underline-offset-4 font-bold"
          >
            {match[1]}
          </span>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  // Timer countdown (avoid recreating interval every second or side-effects inside state updater)
  useEffect(() => {
    if (!isTestRunning || testResult) return;
    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isTestRunning, testResult]);

  // Auto-finish test cleanly when countdown hits zero
  useEffect(() => {
    if (isTestRunning && secondsRemaining === 0 && !testResult) {
      handleFinishTest();
    }
  }, [isTestRunning, secondsRemaining, testResult]);

  const persistJlptActivity = (
    lvl: JLPTLevel,
    cat: 'ALL' | 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening',
    qIdx: number,
    total: number,
    completed: boolean,
    notifyParent: boolean = false
  ) => {
    const safeTotal = Math.max(1, total);
    const updated = storageService.setLastPracticeActivity({
      type: 'jlpt',
      itemId: `jlpt-${lvl}`,
      title: `Simulasi JLPT ${lvl}`,
      position: completed ? safeTotal : qIdx + 1,
      total: safeTotal,
      positionLabel: completed
        ? `Selesai · ${safeTotal} soal`
        : `Soal ${qIdx + 1} dari ${safeTotal}`,
      completed,
      updatedAt: new Date().toISOString(),
      resumeMeta: {
        jlptLevel: lvl,
        jlptCategory: cat,
        hasActiveJlptDraft: !completed,
      },
    });
    if (notifyParent) onProgressUpdated(updated);
  };

  // Sync draft to localStorage while test is running
  useEffect(() => {
    if (!isTestRunning || testResult || sessionQuestions.length === 0) return;
    try {
      const draft: JlptDraftState = {
        attemptId: attemptIdRef.current,
        selectedLevel,
        selectedCategory,
        kanjiScope,
        sessionQuestions,
        currentQuestionIndex,
        userAnswers,
        secondsRemaining,
      };
      localStorage.setItem(STORAGE_KEY_JLPT_RESUME, JSON.stringify(draft));
    } catch {}
  }, [
    isTestRunning,
    testResult,
    selectedLevel,
    selectedCategory,
    kanjiScope,
    sessionQuestions,
    currentQuestionIndex,
    userAnswers,
    secondsRemaining,
  ]);

  // Apply explicit resume requests (restore draft if present, or pre-select level/category)
  useEffect(() => {
    if (!resumeRequest || resumeRequest.type !== 'jlpt') return;
    const draft = readJlptDraft();
    if (draft) {
      attemptIdRef.current = draft.attemptId;
      finishingRef.current = false;
      setSelectedLevel(draft.selectedLevel);
      setSelectedCategory(draft.selectedCategory);
      setKanjiScope(draft.kanjiScope);
      setSessionQuestions(draft.sessionQuestions);
      setCurrentQuestionIndex(draft.currentQuestionIndex);
      setUserAnswers(draft.userAnswers);
      setSecondsRemaining(draft.secondsRemaining);
      setTestResult(null);
      setIsTestRunning(true);
      return;
    }
    if (resumeRequest.resumeMeta.jlptLevel) {
      setSelectedLevel(resumeRequest.resumeMeta.jlptLevel);
    }
    if (resumeRequest.resumeMeta.jlptCategory) {
      setSelectedCategory(resumeRequest.resumeMeta.jlptCategory);
    }
    setTestResult(null);
    setIsTestRunning(false);
  }, [resumeRequest?.requestId]);

  const handleStartTest = () => {
    const built = buildJlptSimulationQuestions({
      baseQuestions: JLPT_QUESTIONS,
      level: selectedLevel,
      category: selectedCategory,
      kanjiScope,
      favoriteKanjiIds: progress.bookmarkedKanji,
      masteredKanjiIds: progress.masteredKanji,
      kanjiList: KANJI_DATA,
    });
    if (built.questions.length === 0) return;
    finishingRef.current = false;
    attemptIdRef.current = `jlpt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSessionQuestions(built.questions);
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setTestResult(null);
    setSecondsRemaining(built.questions.length * 90);
    setIsTestRunning(true);
    persistJlptActivity(selectedLevel, selectedCategory, 0, built.questions.length, false, true);
  };

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const navigateQuestion = (targetIdx: number, direction: 'next' | 'prev') => {
    if (targetIdx < 0 || targetIdx >= activeQuestions.length || questionTransitioning) return;
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    setSlideDirection(direction);
    setQuestionTransitioning(true);
    persistJlptActivity(
      selectedLevel,
      selectedCategory,
      targetIdx,
      activeQuestions.length,
      false,
      false
    );
    transitionTimerRef.current = window.setTimeout(() => {
      setCurrentQuestionIndex(targetIdx);
      setQuestionTransitioning(false);
      transitionTimerRef.current = null;
    }, 135);
  };

  const handleSelectOption = (optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleFinishTest = () => {
    if (finishingRef.current) return;
    finishingRef.current = true;

    try {
      localStorage.removeItem(STORAGE_KEY_JLPT_RESUME);
    } catch {}

    let score = 0;
    const catScores: Record<string, { correct: number; total: number }> = {};

    activeQuestions.forEach((q, idx) => {
      if (!catScores[q.category]) {
        catScores[q.category] = { correct: 0, total: 0 };
      }
      catScores[q.category].total += 1;

      const isCorrect = userAnswers[idx] === q.correctIndex;
      if (isCorrect) {
        score += 1;
        catScores[q.category].correct += 1;
      } else {
        recordMistake('jlpt', q.id);
      }
      recordQuizAnswer(q.id, isCorrect);
    });

    const total = activeQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    const result = {
      score,
      total,
      percentage,
      categoryScores: catScores,
    };

    setTestResult(result);
    setIsTestRunning(false);

    const localDate = getLocalDateKey(new Date());
    const qTotal = Math.max(1, total);
    storageService.recordLearningActivity(qTotal, 15);
    storageService.updateProgress((latest) => ({
      ...latest,
      jlptTestHistory: [
        {
          id: attemptIdRef.current,
          date: localDate,
          level: selectedLevel,
          score,
          total,
          percentage,
          categoryScores: catScores,
        },
        ...latest.jlptTestHistory,
      ],
      dailyTodayStats: {
        ...latest.dailyTodayStats,
        quizzesCompleted: (latest.dailyTodayStats?.quizzesCompleted || 0) + 1,
      },
      dailyActivityLog: upsertDailyActivity(latest.dailyActivityLog, localDate, 0, 0),
    }));

    storageService.recordDailyMissionEvent('quiz', qTotal, `jlpt:${attemptIdRef.current}`);
    persistJlptActivity(selectedLevel, selectedCategory, total - 1, qTotal, true, true);

    if (percentage >= 70) {
      try {
        confetti({ particleCount: 70, spread: 80 });
      } catch {}
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentQ = activeQuestions[currentQuestionIndex];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#C8102E] text-white">
                Simulasi Ujian Resmi
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                JLPT N5 · N4 · N3
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D38] dark:text-white mt-1">
              Latihan Soal & Mock Test JLPT
            </h1>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-2xl leading-relaxed">
              Format ujian otentik mencakup Kosakata (Goi), Kanji (Moji), Tata Bahasa (Bunpou), Membaca (Dokkai), dan Menyimak (Choukai) dengan pembatasan waktu dan evaluasi kesalahan terperinci.
            </p>
          </div>

          {/* Level Switcher */}
          <div className="self-start md:self-auto flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800 rounded-xl">
            {(['N5', 'N4', 'N3'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                disabled={isTestRunning}
                onClick={() => {
                  setSelectedLevel(lvl);
                  setTestResult(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all btn-interactive active:scale-95 whitespace-nowrap ${
                  selectedLevel === lvl
                    ? 'bg-[#0F1D38] text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white disabled:opacity-50'
                }`}
              >
                JLPT {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        {!isTestRunning && !testResult && (
          <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {[
              { id: 'ALL', label: 'Semua Bidang Ujian' },
              { id: 'vocabulary', label: 'Kosakata (Goi)' },
              { id: 'kanji', label: 'Kanji (Moji)' },
              { id: 'grammar', label: 'Tata Bahasa (Bunpou)' },
              { id: 'reading', label: 'Membaca (Dokkai)' },
              { id: 'listening', label: 'Menyimak (Choukai)' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all border card-hover-effect btn-interactive active:scale-95 ${
                  selectedCategory === cat.id
                    ? 'bg-[#C8102E] text-white border-[#C8102E]'
                    : 'bg-white dark:bg-[#18233C] text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Test Idle State (Ready to start) */}
      {!isTestRunning && !testResult && (
        <ScrollReveal>
        <div className="p-5 sm:p-8 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 text-center space-y-5 max-w-xl mx-auto shadow-xs card-hover-effect">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FAF8F5] dark:bg-[#18233C] text-[#C8102E] flex items-center justify-center border border-stone-200 dark:border-stone-700">
            <Award size={36} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-stone-900 dark:text-white">
              Simulasi Ujian JLPT {selectedLevel}
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-md mx-auto leading-relaxed">
              Terdapat <strong>{previewQuestionCount} butir soal acak</strong> (pilihan & urutan diacak otomatis tiap sesi). Setiap soal dilengkapi pembahasan komprehensif dalam bahasa Indonesia setelah selesai.
            </p>
          </div>

          {(selectedCategory === 'ALL' || selectedCategory === 'kanji') && (
            <div className="flex flex-col items-center gap-1.5">
              <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-[#18233C] rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => setKanjiScope('all')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                    kanjiScope === 'all'
                      ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Semua kanji
                </button>
                <button
                  type="button"
                  onClick={() => setKanjiScope('favorites')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                    kanjiScope === 'favorites'
                      ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Latihan favorit saja ({progress.bookmarkedKanji.length})
                </button>
              </div>
              <span className="text-[11px] text-stone-400">
                {kanjiScope === 'all'
                  ? 'Bank seluruh kanji (favorit bobot 3×)'
                  : 'Prioritas favorit + kanji belum dikuasai'}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-xs max-w-xs mx-auto">
            <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700">
              <span className="text-stone-400 block">Waktu Ujian</span>
              <strong className="text-stone-800 dark:text-white font-mono">
                {Math.max(1, Math.round((previewQuestionCount * 90) / 60))} Menit
              </strong>
            </div>
            <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700">
              <span className="text-stone-400 block">Target Lulus</span>
              <strong className="text-stone-800 dark:text-white font-mono">≥ 70% Akurasi</strong>
            </div>
          </div>

          <button
            type="button"
            disabled={previewQuestionCount === 0}
            onClick={handleStartTest}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A00C24] disabled:bg-stone-300 dark:disabled:bg-stone-700 disabled:cursor-not-allowed hover:scale-105 active:scale-95 btn-interactive rounded-xl shadow-md transition-all duration-300 ease-out motion-reduce:transition-none"
          >
            {previewQuestionCount > 0 ? 'Mulai Ujian Sekarang' : 'Soal Kategori Belum Tersedia'}
          </button>
        </div>
        </ScrollReveal>
      )}

      {/* Active Test In Progress */}
      {isTestRunning && currentQ && (
        <div className="max-w-3xl mx-auto bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 md:p-8 border border-stone-200 dark:border-stone-800 shadow-sm space-y-5 sm:space-y-6 animate-slide-up-reveal motion-reduce:animate-none">
          {/* Top Bar: Progress and Timer */}
          <div className="space-y-3 pb-4 border-b border-stone-100 dark:border-stone-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#18233C] text-white">
                  {currentQ.level}
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400 font-medium capitalize">
                  Kategori: {currentQ.category}
                </span>
              </div>

              <div
                className={`flex items-center gap-2 font-mono text-xs font-bold px-3 py-1 rounded-lg border transition-colors duration-300 ease-out motion-reduce:transition-none ${
                  secondsRemaining <= 5
                    ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-400/60'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-transparent'
                }`}
              >
                <Timer
                  size={14}
                  className={`transition-colors duration-300 ${
                    secondsRemaining <= 5 ? 'text-rose-600 dark:text-rose-400' : 'text-[#C8102E]'
                  }`}
                />
                <span>Sisa Waktu: {formatTime(secondsRemaining)}</span>
              </div>
            </div>

            <ScaleProgressBar
              value={currentQuestionIndex + 1}
              max={activeQuestions.length}
              ariaLabel="Progres simulasi ujian JLPT"
              trackClassName="w-full h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden"
              fillClassName="h-full w-full rounded-full bg-[#C8102E]"
            />
          </div>

          <div
            key={currentQ.id}
            className={`space-y-5 transition-[transform,opacity] duration-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              questionTransitioning
                ? slideDirection === 'next'
                  ? 'opacity-0 -translate-x-4'
                  : 'opacity-0 translate-x-4'
                : slideDirection === 'next'
                ? 'animate-quiz-enter-right motion-reduce:animate-none'
                : 'animate-quiz-enter-left motion-reduce:animate-none'
            }`}
          >
          {/* Stepper info */}
          <div className="text-xs text-stone-400 font-mono">
            Soal {currentQuestionIndex + 1} dari {activeQuestions.length}
          </div>

          {/* Reading Passage or Listening Script if applicable */}
          {currentQ.readingPassage && (
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 text-xs font-jp text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line animate-fade-in">
              <span className="font-bold text-stone-400 block uppercase mb-1 text-[10px]">
                Teks Bacaan (Dokkai):
              </span>
              {currentQ.readingPassage}
            </div>
          )}

          {currentQ.listeningScript && (
            <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-blue-900 dark:text-blue-300">
                  Transkrip Audio Menyimak:
                </span>
                <AudioButton text={currentQ.listeningScript} size="sm" />
              </div>
              <div className="text-xs font-jp text-stone-800 dark:text-stone-200 whitespace-pre-line leading-relaxed">
                {currentQ.listeningScript}
              </div>
            </div>
          )}

          {/* Prompt */}
          <div className="text-base font-bold text-stone-900 dark:text-white font-jp leading-relaxed whitespace-pre-line animate-fade-in">
            {renderPromptWithUnderline(currentQ.prompt)}
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const selectedForCurrent = userAnswers[currentQuestionIndex];
              const isSelected = selectedForCurrent === optIdx;
              const isDimmed = selectedForCurrent !== undefined && !isSelected;

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(optIdx)}
                  style={{ animationDelay: `${optIdx * 60}ms` }}
                  className={`w-full p-3.5 text-xs sm:text-sm text-left rounded-xl border transition-all duration-300 ease-out flex items-center justify-between hover:-translate-y-0.5 active:scale-95 animate-slide-up-reveal motion-reduce:transition-none motion-reduce:animate-none ${
                    isSelected
                      ? 'bg-[#0F1D38] text-white border-[#0F1D38] font-semibold shadow-xs'
                      : `bg-white dark:bg-[#18233C] text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 ${
                          isDimmed ? 'opacity-60 hover:opacity-100' : ''
                        }`
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-transform duration-300 ease-out ${
                        isSelected
                          ? 'bg-white text-[#0F1D38] scale-110'
                          : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {optIdx + 1}
                    </span>
                    <span className="font-jp">{opt}</span>
                  </div>
                </button>
              );
            })}
          </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentQuestionIndex === 0 || questionTransitioning}
              onClick={() => navigateQuestion(currentQuestionIndex - 1, 'prev')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 disabled:opacity-30 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none"
            >
              <ArrowLeft size={14} />
              <span>Sebelumnya</span>
            </button>

            {currentQuestionIndex + 1 < activeQuestions.length ? (
              <button
                type="button"
                disabled={questionTransitioning}
                onClick={() => navigateQuestion(currentQuestionIndex + 1, 'next')}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F1D38] hover:bg-[#0A1224] rounded-lg transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishTest}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#C8102E] hover:bg-[#A00C24] rounded-lg shadow-sm transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none"
              >
                Selesaikan Ujian & Nilai
              </button>
            )}
          </div>
        </div>
      )}

      {/* Test Results & Answer Review */}
      {testResult && (
        <div className="max-w-3xl mx-auto space-y-6 animate-modal-pop motion-reduce:animate-none">
          {/* Summary Card */}
          <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-6 md:p-8 border border-stone-200 dark:border-stone-800 shadow-sm text-center space-y-4 card-hover-effect">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center animate-check-appear motion-reduce:animate-none ${
                testResult.percentage >= 70
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                  : 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
              }`}
            >
              <Award size={36} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white">
                {testResult.percentage >= 70 ? 'Selamat! Anda Lulus Simulasi' : 'Belum Mencapai Nilai Ambang Lulus'}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                Hasil evaluasi simulasi resmi JLPT {selectedLevel}
              </p>
            </div>

            <div className="text-4xl font-extrabold text-[#C8102E] font-mono">
              <CountUpNumber target={testResult.percentage} durationMs={800} suffix="%" />
              <span className="text-xs text-stone-500 dark:text-stone-400 block font-normal mt-1">
                <CountUpNumber target={testResult.score} durationMs={800} /> dari {testResult.total} Soal Benar
              </span>
            </div>

            {/* Performance by category */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3 max-w-md mx-auto text-xs">
              {Object.entries(testResult.categoryScores).map(([cat, score], catIdx) => (
                <div
                  key={cat}
                  style={{ animationDelay: `${catIdx * 60}ms` }}
                  className="p-3 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700 text-center card-hover-effect animate-slide-up-reveal motion-reduce:animate-none"
                >
                  <span className="text-stone-500 dark:text-stone-400 font-medium capitalize block text-[11px] truncate">
                    {cat}
                  </span>
                  <strong className="text-stone-900 dark:text-white font-mono text-sm">
                    {score.correct}/{score.total}
                  </strong>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleStartTest}
              className="flex items-center gap-2 mx-auto px-5 py-2.5 text-xs font-semibold text-white bg-[#0F1D38] rounded-xl hover:bg-[#0A1224] transition-all duration-300 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none"
            >
              <RotateCcw size={14} />
              <span>Coba Ujian Lagi</span>
            </button>
          </div>

          {/* Detailed Incorrect/Correct Review */}
          <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-5 animate-fade-in-up">
            <h3 className="text-base font-bold text-stone-900 dark:text-white">
              Pembahasan Lengkap & Kunci Jawaban
            </h3>

            <div className="space-y-4">
              {activeQuestions.map((q, idx) => {
                const userAns = userAnswers[idx];
                const isCorrect = userAns === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border space-y-2 card-hover-effect ${
                      isCorrect
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-bold text-stone-900 dark:text-white">
                        Soal {idx + 1} ({q.category.toUpperCase()})
                      </div>
                      <span className={`text-[11px] font-semibold flex items-center gap-1 ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                      }`}>
                        {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        <span>{isCorrect ? 'Benar' : 'Salah'}</span>
                      </span>
                    </div>

                    <div className="text-xs font-jp text-stone-800 dark:text-stone-200 whitespace-pre-line leading-relaxed">
                      {renderPromptWithUnderline(q.prompt)}
                    </div>

                    <div className="text-xs space-y-1 pt-1">
                      <div>
                        <span className="text-stone-500 dark:text-stone-400">Jawaban Anda: </span>
                        <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                          {userAns !== undefined ? q.options[userAns] : 'Tidak dijawab'}
                        </strong>
                      </div>
                      {!isCorrect && (
                        <div>
                          <span className="text-stone-500 dark:text-stone-400">Kunci Jawaban yang Benar: </span>
                          <strong className="text-emerald-700 dark:text-emerald-400">
                            {q.options[q.correctIndex]}
                          </strong>
                        </div>
                      )}
                    </div>

                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#18233C] border border-stone-200/80 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300 leading-relaxed mt-2">
                      <strong>Penjelasan:</strong> {q.explanationId}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
