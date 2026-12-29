/**
 * Situasi Nyata Page
 * Original AI-generated real-life Japanese situations (N5 -> N4)
 * featuring static MP3 dialogue/grammar audio, Furigana & translation toggles,
 * vocabulary cards, grammar explanations, and interactive comprehension/word-order quizzes.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  PageId,
  PracticeResumeRequest,
  SituasiItem,
  SituasiQuizQuestion,
  UserProgress,
} from '../../types';
import {
  getCompletedSituasiCount,
  storageService,
} from '../../services/storageService';
import { audioService } from '../../services/audioService';
import { AudioButton } from '../common/AudioButton';
import { ClickableJapaneseText } from '../common/ClickableJapaneseText';
import { ScaleProgressBar, ScrollReveal } from '../common/MotionPrimitives';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  CircleDashed,
  Eye,
  EyeOff,
  Headphones,
  Home,
  Languages,
  MapPin,
  MessageCircle,
  Mic,
  Pause,
  Phone,
  Play,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Square,
  Stethoscope,
  Store,
  TrainFront,
  UserRound,
  Utensils,
  Volume2,
  XCircle,
} from 'lucide-react';

interface SituasiPageProps {
  situasiList: SituasiItem[];
  progress: UserProgress;
  onProgressUpdated: (progress: UserProgress) => void;
  onNavigate?: (page: PageId) => void;
  showRomajiDefault?: boolean;
  showFuriganaDefault?: boolean;
  resumeRequest?: PracticeResumeRequest | null;
}

type DetailTab = 'dialog' | 'vocab' | 'grammar' | 'quiz';

const TAB_STEP_MAP: Record<DetailTab, { pos: number; label: string }> = {
  dialog: { pos: 1, label: 'Bagian 1 dari 4 · Dialog' },
  vocab: { pos: 2, label: 'Bagian 2 dari 4 · Kosakata' },
  grammar: { pos: 3, label: 'Bagian 3 dari 4 · Tata Bahasa' },
  quiz: { pos: 4, label: 'Bagian 4 dari 4 · Latihan' },
};

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'user-round': UserRound,
  'train-front': TrainFront,
  store: Store,
  utensils: Utensils,
  'shopping-bag': ShoppingBag,
  'map-pin': MapPin,
  stethoscope: Stethoscope,
  home: Home,
  briefcase: Briefcase,
  phone: Phone,
};

export const SituasiPage: React.FC<SituasiPageProps> = ({
  situasiList,
  progress,
  onProgressUpdated,
  onNavigate,
  showRomajiDefault = true,
  showFuriganaDefault = true,
  resumeRequest,
}) => {
  const initialTarget =
    resumeRequest?.type === 'situasi' && resumeRequest.resumeMeta.situasiId
      ? situasiList.find((s) => s.id === resumeRequest.resumeMeta.situasiId) || null
      : null;

  const [selectedId, setSelectedId] = useState<string | null>(initialTarget?.id || null);
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'N5' | 'N4'>('ALL');

  // Detail state
  const [activeTab, setActiveTab] = useState<DetailTab>(
    initialTarget && resumeRequest?.resumeMeta.situasiTab
      ? resumeRequest.resumeMeta.situasiTab
      : 'dialog'
  );
  const [showFurigana, setShowFurigana] = useState<boolean>(showFuriganaDefault);
  const [showTranslation, setShowTranslation] = useState<boolean>(true);
  const [audioSpeed, setAudioSpeed] = useState<1 | 0.75>(1);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playAllQueueRef = useRef<{ active: boolean; index: number }>({ active: false, index: -1 });
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<{ key: string; url: string; fallbackText: string } | null>(
    null
  );

  // Quiz state
  const [mcAnswers, setMcAnswers] = useState<Record<number, number>>({});
  const [orderAnswers, setOrderAnswers] = useState<Record<number, number[]>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizResult, setQuizResult] = useState<{ correct: number; total: number } | null>(null);
  const quizSubmitLockRef = useRef<boolean>(false);

  const persistSituasiPractice = (
    item: SituasiItem,
    tab: DetailTab,
    completed: boolean,
    notifyParent: boolean = false
  ) => {
    const meta = TAB_STEP_MAP[tab];
    const updated = storageService.setLastPracticeActivity({
      type: 'situasi',
      itemId: item.id,
      title: `Situasi Nyata: ${item.title}`,
      position: completed ? 4 : meta.pos,
      total: 4,
      positionLabel: completed ? `Selesai · Situasi ${item.order}` : meta.label,
      completed,
      updatedAt: new Date().toISOString(),
      resumeMeta: {
        situasiId: item.id,
        situasiTab: tab,
      },
    });
    if (notifyParent) onProgressUpdated(updated);
  };

  const stopAllAudio = () => {
    playAllQueueRef.current = { active: false, index: -1 };
    setIsPlayingAll(false);
    setActiveAudioKey(null);
    audioService.stop();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
      } catch {}
    }
  };

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  // Apply explicit resume requests (e.g., tapping Lanjutkan)
  useEffect(() => {
    if (!resumeRequest || resumeRequest.type !== 'situasi' || !resumeRequest.resumeMeta.situasiId) {
      return;
    }
    const target = situasiList.find((s) => s.id === resumeRequest.resumeMeta.situasiId);
    if (!target) return;
    stopAllAudio();
    const nextTab: DetailTab = resumeRequest.resumeMeta.situasiTab || 'dialog';
    setSelectedId(target.id);
    setActiveTab(nextTab);
    setMcAnswers({});
    setOrderAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
    quizSubmitLockRef.current = false;
    storageService.markSituasiDialogueRead(target.id);
    const isAlreadyDone = Boolean(progress.situasiProgress?.[target.id]?.quizCompleted);
    persistSituasiPractice(target, nextTab, isAlreadyDone, true);
  }, [resumeRequest?.requestId]);

  const selectedSituasi = situasiList.find((s) => s.id === selectedId) || null;

  const openSituasi = (item: SituasiItem) => {
    stopAllAudio();
    setAudioError(null);
    setSelectedId(item.id);
    setActiveTab('dialog');
    setMcAnswers({});
    setOrderAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
    quizSubmitLockRef.current = false;

    const readProgress = storageService.markSituasiDialogueRead(item.id);
    const isAlreadyDone = Boolean(readProgress.situasiProgress?.[item.id]?.quizCompleted);
    persistSituasiPractice(item, 'dialog', isAlreadyDone, true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeDetail = () => {
    if (selectedSituasi) {
      const isAlreadyDone = Boolean(progress.situasiProgress?.[selectedSituasi.id]?.quizCompleted);
      persistSituasiPractice(selectedSituasi, activeTab, isAlreadyDone, true);
    }
    stopAllAudio();
    setAudioError(null);
    setSelectedId(null);
  };

  const playClip = (
    key: string,
    url: string | undefined,
    fallbackText: string,
    onFinished?: () => void
  ) => {
    setAudioError(null);
    if (activeAudioKey === key && !onFinished) {
      stopAllAudio();
      return;
    }

    if (!onFinished) {
      playAllQueueRef.current = { active: false, index: -1 };
      setIsPlayingAll(false);
    }

    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
      } catch {}
    }

    if (!url) {
      setActiveAudioKey(key);
      audioService.speak(fallbackText, {
        rate: audioSpeed,
        onEnd: () => {
          setActiveAudioKey((prev) => (prev === key ? null : prev));
          onFinished?.();
        },
        onError: () => {
          setActiveAudioKey((prev) => (prev === key ? null : prev));
          onFinished?.();
        },
      });
      return;
    }

    const audio = new Audio(url);
    audio.playbackRate = audioSpeed;
    audioRef.current = audio;
    setActiveAudioKey(key);

    audio.onended = () => {
      setActiveAudioKey((prev) => (prev === key ? null : prev));
      onFinished?.();
    };

    audio.onerror = () => {
      setActiveAudioKey((prev) => (prev === key ? null : prev));
      setIsPlayingAll(false);
      playAllQueueRef.current = { active: false, index: -1 };
      setAudioError({ key, url, fallbackText });
    };

    audio.play().catch(() => {
      setActiveAudioKey((prev) => (prev === key ? null : prev));
      setIsPlayingAll(false);
      playAllQueueRef.current = { active: false, index: -1 };
      setAudioError({ key, url, fallbackText });
    });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = audioSpeed;
    }
  }, [audioSpeed]);

  const handlePlayAllDialogue = (item: SituasiItem) => {
    if (isPlayingAll) {
      stopAllAudio();
      return;
    }
    if (!item.dialogue.length) return;

    setAudioError(null);
    setIsPlayingAll(true);
    playAllQueueRef.current = { active: true, index: 0 };

    const playStep = (idx: number) => {
      if (!playAllQueueRef.current.active || idx >= item.dialogue.length) {
        const finishedAll = idx >= item.dialogue.length && playAllQueueRef.current.active;
        playAllQueueRef.current = { active: false, index: -1 };
        setIsPlayingAll(false);
        setActiveAudioKey(null);
        if (finishedAll) {
          const updated = storageService.recordDailyMissionEvent(
            'listen',
            1,
            `situasi-listen:${item.id}`
          );
          onProgressUpdated(updated);
        }
        return;
      }
      playAllQueueRef.current.index = idx;
      const line = item.dialogue[idx];
      playClip(`line-${idx}`, line.audio, line.kana, () => {
        if (playAllQueueRef.current.active) {
          playStep(idx + 1);
        }
      });
    };

    playStep(0);
  };

  const handleToggleToken = (qIdx: number, tokenIdx: number) => {
    if (quizSubmitted) return;
    setOrderAnswers((prev) => {
      const cur = prev[qIdx] || [];
      if (cur.includes(tokenIdx)) {
        return { ...prev, [qIdx]: cur.filter((idx) => idx !== tokenIdx) };
      }
      return { ...prev, [qIdx]: [...cur, tokenIdx] };
    });
  };

  const handleRemovePlacedToken = (qIdx: number, positionIdx: number) => {
    if (quizSubmitted) return;
    setOrderAnswers((prev) => {
      const cur = prev[qIdx] || [];
      return { ...prev, [qIdx]: cur.filter((_, idx) => idx !== positionIdx) };
    });
  };

  const handleResetOrderQuestion = (qIdx: number) => {
    if (quizSubmitted) return;
    setOrderAnswers((prev) => ({ ...prev, [qIdx]: [] }));
  };

  const isQuestionAnswered = (q: SituasiQuizQuestion, qIdx: number): boolean => {
    if (q.type === 'multiple-choice') {
      return typeof mcAnswers[qIdx] === 'number';
    }
    const chosen = orderAnswers[qIdx] || [];
    return chosen.length === q.correctTokens.length;
  };

  const isQuestionCorrect = (q: SituasiQuizQuestion, qIdx: number): boolean => {
    if (q.type === 'multiple-choice') {
      return mcAnswers[qIdx] === q.answerIndex;
    }
    const chosenIndices = orderAnswers[qIdx] || [];
    const builtSentence = chosenIndices.map((idx) => q.tokens[idx]).join('');
    return builtSentence === q.correctTokens.join('');
  };

  const handleSubmitQuiz = (item: SituasiItem) => {
    if (quizSubmitted || quizSubmitLockRef.current) return;
    quizSubmitLockRef.current = true;
    let correct = 0;
    item.quiz.forEach((q, idx) => {
      if (isQuestionCorrect(q, idx)) correct++;
    });
    setQuizSubmitted(true);
    setQuizResult({ correct, total: item.quiz.length });
    storageService.saveSituasiQuizResult(item.id, correct, item.quiz.length);
    storageService.recordDailyMissionEvent(
      'quiz',
      Math.max(1, item.quiz.length),
      `situasi-quiz:${item.id}`
    );
    persistSituasiPractice(item, 'quiz', true, true);
  };

  const handleResetQuiz = () => {
    quizSubmitLockRef.current = false;
    setMcAnswers({});
    setOrderAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
  };

  const handleToggleCompleted = (itemId: string) => {
    const updated = storageService.toggleSituasiCompleted(itemId);
    onProgressUpdated(updated);
  };

  // =========================================================================
  // DETAIL VIEW
  // =========================================================================
  if (selectedSituasi) {
    const entry = progress.situasiProgress?.[selectedSituasi.id];
    const isCompleted = Boolean(entry?.quizCompleted);
    const IconComp = ICON_MAP[selectedSituasi.icon] || MessageCircle;
    const allAnswered = selectedSituasi.quiz.every((q, idx) => isQuestionAnswered(q, idx));

    const tabs: Array<{ id: DetailTab; label: string }> = [
      { id: 'dialog', label: 'Dialog & Frasa' },
      { id: 'vocab', label: `Kosakata (${selectedSituasi.vocab.length})` },
      { id: 'grammar', label: `Tata Bahasa (${selectedSituasi.grammar.length})` },
      { id: 'quiz', label: `Latihan (${selectedSituasi.quiz.length})` },
    ];

    return (
      <div className="space-y-4 sm:space-y-5">
        {/* Top Header Card */}
        <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeDetail}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 -ml-2 rounded-xl text-xs sm:text-sm font-medium text-stone-700 dark:text-[#CBD5E1] hover:bg-stone-100 dark:hover:bg-[#1C3057] transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Daftar Situasi</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleCompleted(selectedSituasi.id)}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-stone-100 dark:bg-[#182B4E] border-stone-200 dark:border-[#2A3D6B] text-stone-700 dark:text-[#E2E8F0] hover:border-[#D5103B]/60'
              }`}
            >
              <CheckCircle2 size={15} />
              <span>{isCompleted ? 'Selesai' : 'Tandai Selesai'}</span>
            </button>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#D5103B]/12 border border-[#D5103B]/25 text-[#D5103B] dark:text-[#F18BAE] flex items-center justify-center shrink-0">
              <IconComp size={22} />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-stone-500 dark:text-[#9AAAC5]">
                <span>Situasi {String(selectedSituasi.order).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#C8102E] dark:text-[#F3D8A1]">
                  JLPT {selectedSituasi.level}
                </span>
                {typeof entry?.quizScore === 'number' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-300">
                      Skor Latihan {entry.quizScore}%
                    </span>
                  </>
                )}
              </div>
              <h1 className="text-lg sm:text-2xl font-bold text-stone-900 dark:text-[#F4F1EB] leading-snug">
                {selectedSituasi.title}
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-[#CBD5E1] leading-relaxed">
                {selectedSituasi.goal}
              </p>
            </div>
          </div>

          {/* Reading Aids Toggle Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-stone-100 dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => setShowFurigana((v) => !v)}
              aria-pressed={showFurigana}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                showFurigana
                  ? 'bg-[#D5103B]/12 border-[#D5103B]/40 text-[#C8102E] dark:text-[#F8B4C6]'
                  : 'bg-stone-50 dark:bg-[#101E3A] border-stone-200 dark:border-[#243963] text-stone-600 dark:text-[#9AAAC5]'
              }`}
            >
              {showFurigana ? <Eye size={14} /> : <EyeOff size={14} />}
              <span>Kana / Furigana</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              aria-pressed={showTranslation}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                showTranslation
                  ? 'bg-[#D5103B]/12 border-[#D5103B]/40 text-[#C8102E] dark:text-[#F8B4C6]'
                  : 'bg-stone-50 dark:bg-[#101E3A] border-stone-200 dark:border-[#243963] text-stone-600 dark:text-[#9AAAC5]'
              }`}
            >
              <Languages size={14} />
              <span>Terjemahan</span>
            </button>

            <button
              type="button"
              onClick={() => setAudioSpeed((s) => (s === 1 ? 0.75 : 1))}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-xs font-mono font-semibold bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] text-stone-700 dark:text-[#E2E8F0] hover:border-[#395790] transition-colors cursor-pointer whitespace-nowrap"
              aria-label={`Ubah kecepatan audio, saat ini ${audioSpeed}x`}
            >
              <Volume2 size={14} />
              <span>Kecepatan {audioSpeed}x</span>
            </button>
          </div>
        </section>

        {/* Tabs Navigation */}
        <div
          role="tablist"
          aria-label="Bagian Materi Situasi Nyata"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (activeTab !== tab.id) {
                    stopAllAudio();
                    setActiveTab(tab.id);
                    persistSituasiPractice(selectedSituasi, tab.id, isCompleted, true);
                  }
                }}
                className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#D5103B] border-[#D5103B] text-white shadow-sm'
                    : 'bg-white dark:bg-[#142443] border-stone-200 dark:border-[#243963] text-stone-700 dark:text-[#CBD5E1] hover:border-[#D5103B]/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Friendly Audio Error Banner */}
        {audioError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-500/12 border border-amber-200 dark:border-amber-400/30 text-xs text-amber-900 dark:text-amber-200"
          >
            <span>Audio MP3 gagal dimuat saat ini.</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  playClip(audioError.key, audioError.url, audioError.fallbackText)
                }
                className="min-h-[44px] px-3 rounded-xl bg-amber-600 text-white font-semibold cursor-pointer"
              >
                Coba lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  const text = audioError.fallbackText;
                  setAudioError(null);
                  audioService.speak(text, { rate: audioSpeed });
                }}
                className="min-h-[44px] px-3 rounded-xl border border-amber-400/50 font-semibold cursor-pointer"
              >
                Suara Perangkat
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: DIALOG & FRASA */}
        {activeTab === 'dialog' && (
          <div className="space-y-5">
            <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-[#F4F1EB]">
                    Dialog Percakapan
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                    Dengarkan dialog dua pembicara atau ketuk tiap baris.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlayAllDialogue(selectedSituasi)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
                    isPlayingAll
                      ? 'bg-stone-800 dark:bg-[#1E335E] text-white border border-white/15'
                      : 'bg-[#D5103B] hover:bg-[#BC0E34] text-white shadow-sm'
                  }`}
                >
                  {isPlayingAll ? <Square size={14} /> : <Play size={14} className="fill-current" />}
                  <span>{isPlayingAll ? 'Hentikan' : 'Putar Semua'}</span>
                </button>
              </div>

              {/* Chat Bubbles */}
              <div className="space-y-3">
                {selectedSituasi.dialogue.map((line, idx) => {
                  const isB = line.speakerRole === 'B';
                  const isLineActive = activeAudioKey === `line-${idx}`;
                  return (
                    <div
                      key={idx}
                      className={`flex ${isB ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`w-full sm:max-w-[84%] rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 ${
                          isB
                            ? 'bg-stone-50 dark:bg-[#192C52] border-stone-200 dark:border-[#2C4578]'
                            : 'bg-[#FDF2F4]/70 dark:bg-[#101E3A] border-[#FCE7EB] dark:border-[#243963]'
                        } ${
                          isLineActive
                            ? 'ring-2 ring-[#D5103B] border-[#D5103B]/70'
                            : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`text-xs font-semibold truncate ${
                                isB
                                  ? 'text-[#0F1D38] dark:text-[#F3D8A1]'
                                  : 'text-[#C8102E] dark:text-[#F18BAE]'
                              }`}
                            >
                              {line.speaker}
                            </span>
                            <span className="text-[11px] font-mono text-stone-400 dark:text-[#7F95B7]">
                              · {line.speakerRole}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => playClip(`line-${idx}`, line.audio, line.kana)}
                            aria-label={
                              isLineActive
                                ? `Hentikan audio baris ${idx + 1}`
                                : `Putar audio ${line.speaker}: ${line.ja}`
                            }
                            className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                              isLineActive
                                ? 'bg-[#D5103B] border-[#D5103B] text-white'
                                : 'bg-white dark:bg-[#142443] border-stone-200 dark:border-[#2A3D6B] text-stone-700 dark:text-[#E2E8F0] hover:border-[#D5103B]/60'
                            }`}
                          >
                            {isLineActive ? <Pause size={15} /> : <Play size={15} />}
                          </button>
                        </div>

                        <p className="font-jp text-[15px] sm:text-base font-medium text-stone-900 dark:text-[#F4F1EB] leading-relaxed">
                          <ClickableJapaneseText
                            text={line.ja}
                            showRomaji={showRomajiDefault}
                            showFurigana={showFurigana}
                          />
                        </p>

                        {showFurigana && (
                          <div className="mt-1 space-y-0.5">
                            <p className="font-jp text-xs text-stone-600 dark:text-[#9AAAC5] leading-relaxed">
                              {line.kana}
                            </p>
                            {showRomajiDefault && (
                              <p className="text-[11px] font-mono text-stone-500 dark:text-[#7F95B7]">
                                {line.romaji}
                              </p>
                            )}
                          </div>
                        )}

                        {showTranslation && (
                          <p className="mt-2 pt-2 border-t border-stone-200/70 dark:border-white/[0.08] text-xs sm:text-[13px] text-stone-700 dark:text-[#CBD5E1]">
                            {line.id}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Useful Phrases */}
            <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 space-y-3.5">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#D5103B] dark:text-[#F3D8A1] shrink-0" />
                <h2 className="text-base font-bold text-stone-900 dark:text-[#F4F1EB]">
                  Frasa Berguna
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedSituasi.phrases.map((phrase, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="font-jp text-sm sm:text-[15px] font-semibold text-stone-900 dark:text-[#F4F1EB]">
                        {phrase.ja}
                      </p>
                      {showFurigana && (
                        <p className="font-jp text-xs text-stone-500 dark:text-[#9AAAC5]">
                          {phrase.kana}
                          {showRomajiDefault ? ` · ${phrase.romaji}` : ''}
                        </p>
                      )}
                      {showTranslation && (
                        <p className="text-xs text-stone-700 dark:text-[#CBD5E1]">{phrase.id}</p>
                      )}
                    </div>
                    <AudioButton text={phrase.kana} size="sm" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: KOSAKATA */}
        {activeTab === 'vocab' && (
          <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-[#F4F1EB]">
                Kosakata Situasi
              </h2>
              <p className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                {selectedSituasi.vocab.length} kata penting yang muncul dalam situasi ini.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedSituasi.vocab.map((v, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="font-jp text-base sm:text-lg font-bold text-stone-900 dark:text-[#F4F1EB]">
                      {v.kanji}
                    </div>
                    {showFurigana && (
                      <div className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                        <span className="font-jp">{v.kana}</span>
                        {showRomajiDefault && (
                          <span className="font-mono ml-1.5">· {v.romaji}</span>
                        )}
                      </div>
                    )}
                    {showTranslation && (
                      <div className="text-xs sm:text-sm font-medium text-stone-700 dark:text-[#CBD5E1]">
                        {v.id}
                      </div>
                    )}
                  </div>
                  <AudioButton text={v.kana} size="sm" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: TATA BAHASA */}
        {activeTab === 'grammar' && (
          <div className="space-y-4">
            {selectedSituasi.grammar.map((g, gIdx) => (
              <section
                key={gIdx}
                className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono font-semibold text-[#C8102E] dark:text-[#F3D8A1]">
                    Pola Tata Bahasa {gIdx + 1}
                  </div>
                  <h2 className="font-jp text-lg sm:text-xl font-bold text-stone-900 dark:text-[#F4F1EB]">
                    {g.pattern}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-[#CBD5E1] leading-relaxed">
                    {g.explain}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {g.examples.map((ex, eIdx) => {
                    const exKey = `gram-${gIdx}-ex-${eIdx}`;
                    const isPlaying = activeAudioKey === exKey;
                    return (
                      <div
                        key={eIdx}
                        className={`p-3.5 rounded-xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] flex items-start justify-between gap-3 ${
                          isPlaying ? 'ring-2 ring-[#D5103B]' : ''
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <p className="font-jp text-sm sm:text-base font-medium text-stone-900 dark:text-[#F4F1EB]">
                            {ex.ja}
                          </p>
                          {showFurigana && (
                            <p className="font-jp text-xs text-stone-500 dark:text-[#9AAAC5]">
                              {ex.kana}
                            </p>
                          )}
                          {showTranslation && (
                            <p className="text-xs sm:text-[13px] text-stone-700 dark:text-[#CBD5E1]">
                              {ex.id}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => playClip(exKey, ex.audio, ex.kana)}
                          aria-label={isPlaying ? 'Hentikan audio contoh' : `Putar contoh: ${ex.ja}`}
                          className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border transition-colors cursor-pointer shrink-0 ${
                            isPlaying
                              ? 'bg-[#D5103B] border-[#D5103B] text-white'
                              : 'bg-white dark:bg-[#142443] border-stone-200 dark:border-[#2A3D6B] text-stone-700 dark:text-[#E2E8F0] hover:border-[#D5103B]/60'
                          }`}
                        >
                          {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* TAB 4: LATIHAN */}
        {activeTab === 'quiz' && (
          <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-[#F4F1EB]">
                  Latihan Pemahaman
                </h2>
                <p className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                  Jawab seluruh soal berdasarkan dialog di atas untuk menyelesaikan situasi ini.
                </p>
              </div>
              {quizSubmitted && quizResult && (
                <div className="text-xs sm:text-sm font-mono font-bold text-emerald-600 dark:text-emerald-300">
                  Skor: {quizResult.correct} / {quizResult.total} (
                  {Math.round((quizResult.correct / Math.max(1, quizResult.total)) * 100)}%)
                </div>
              )}
            </div>

            <div className="space-y-5">
              {selectedSituasi.quiz.map((q, qIdx) => {
                const correct = quizSubmitted ? isQuestionCorrect(q, qIdx) : false;

                if (q.type === 'multiple-choice') {
                  return (
                    <div
                      key={qIdx}
                      className="p-4 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-[#F4F1EB] leading-relaxed">
                          {qIdx + 1}. {q.question}
                        </h3>
                        <span className="text-[11px] font-mono text-stone-400 dark:text-[#7F95B7] shrink-0">
                          Pilihan Ganda
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = mcAnswers[qIdx] === optIdx;
                          const isRightOpt = q.answerIndex === optIdx;
                          let style =
                            'bg-white dark:bg-[#142443] border-stone-200 dark:border-[#2A3D6B] text-stone-800 dark:text-[#E2E8F0] hover:border-[#D5103B]/60';
                          if (quizSubmitted) {
                            if (isRightOpt) {
                              style =
                                'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                            } else if (isSelected && !isRightOpt) {
                              style =
                                'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200';
                            }
                          } else if (isSelected) {
                            style =
                              'bg-[#D5103B]/12 border-[#D5103B] text-[#C8102E] dark:text-[#F8B4C6]';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setMcAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                              }
                              className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`flex items-start gap-2 p-3 rounded-xl text-xs leading-relaxed ${
                            correct
                              ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                              : 'bg-rose-500/10 text-rose-800 dark:text-rose-200'
                          }`}
                        >
                          {correct ? (
                            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                          ) : (
                            <XCircle size={16} className="shrink-0 mt-0.5" />
                          )}
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                }

                // Sentence Ordering question
                const chosenIndices = orderAnswers[qIdx] || [];
                return (
                  <div
                    key={qIdx}
                    className="p-4 rounded-2xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <h3 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-[#F4F1EB] leading-relaxed">
                          {qIdx + 1}. {q.prompt}
                        </h3>
                        <p className="text-xs text-stone-500 dark:text-[#9AAAC5]">
                          Arti target: &ldquo;{q.translationId}&rdquo;
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-stone-400 dark:text-[#7F95B7] shrink-0">
                        Susun Kalimat
                      </span>
                    </div>

                    {/* Built sentence tray */}
                    <div className="min-h-[56px] p-2.5 rounded-xl bg-white dark:bg-[#142443] border border-dashed border-stone-300 dark:border-[#355188] flex flex-wrap items-center gap-2">
                      {chosenIndices.length === 0 ? (
                        <span className="text-xs text-stone-400 dark:text-[#7F95B7] px-1">
                          Ketuk potongan kata di bawah secara berurutan...
                        </span>
                      ) : (
                        chosenIndices.map((tokenIdx, posIdx) => (
                          <button
                            key={`${tokenIdx}-${posIdx}`}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => handleRemovePlacedToken(qIdx, posIdx)}
                            className="min-h-[44px] px-3 rounded-xl bg-[#D5103B] text-white font-jp text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default"
                          >
                            {q.tokens[tokenIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Available token bank */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {q.tokens.map((token, tokenIdx) => {
                          const used = chosenIndices.includes(tokenIdx);
                          return (
                            <button
                              key={tokenIdx}
                              type="button"
                              disabled={quizSubmitted || used}
                              onClick={() => handleToggleToken(qIdx, tokenIdx)}
                              className={`min-h-[44px] px-3 rounded-xl border font-jp text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default ${
                                used
                                  ? 'bg-stone-200 dark:bg-[#1B2D50] border-stone-300 dark:border-[#2A3D6B] text-stone-500'
                                  : 'bg-white dark:bg-[#142443] border-stone-200 dark:border-[#2A3D6B] text-stone-800 dark:text-[#F4F1EB] hover:border-[#D5103B]/60'
                              }`}
                            >
                              {token}
                            </button>
                          );
                        })}
                      </div>

                      {!quizSubmitted && chosenIndices.length > 0 && (
                        <button
                          type="button"
                          onClick={() => handleResetOrderQuestion(qIdx)}
                          className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-medium text-stone-600 dark:text-[#9AAAC5] hover:bg-stone-200/60 dark:hover:bg-white/10 cursor-pointer"
                        >
                          <RotateCcw size={13} />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    {quizSubmitted && (
                      <div
                        className={`flex items-start gap-2 p-3 rounded-xl text-xs leading-relaxed ${
                          correct
                            ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                            : 'bg-rose-500/10 text-rose-800 dark:text-rose-200'
                        }`}
                      >
                        {correct ? (
                          <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={16} className="shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          {!correct && (
                            <p className="font-jp font-semibold">
                              Jawaban benar: {q.correctTokens.join(' ')}
                            </p>
                          )}
                          <p>{q.explanation}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={() => handleSubmitQuiz(selectedSituasi)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D5103B] hover:bg-[#BC0E34] disabled:opacity-45 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-stone-100 dark:bg-[#1A2D52] border border-stone-200 dark:border-[#2A3D6B] text-stone-800 dark:text-[#F4F1EB] text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Ulangi Latihan</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Cross-link to Practice & AI Transparency Notice */}
        <section className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-[#F4F1EB]">
              Ingin melatih pelafalan &amp; pendengaran lebih lanjut?
            </h3>
            <p className="text-[11px] text-stone-500 dark:text-[#9AAAC5]">
              Konten dan audio dibuat dengan AI
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  stopAllAudio();
                  onNavigate('listening');
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-stone-100 dark:bg-[#101E3A] border border-stone-200 dark:border-[#2A3D6B] text-xs font-semibold text-stone-800 dark:text-[#F4F1EB] hover:border-[#D5103B]/60 cursor-pointer whitespace-nowrap"
              >
                <Headphones size={14} className="text-[#D5103B]" />
                <span>Menyimak</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  stopAllAudio();
                  onNavigate('speaking');
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-stone-100 dark:bg-[#101E3A] border border-stone-200 dark:border-[#2A3D6B] text-xs font-semibold text-stone-800 dark:text-[#F4F1EB] hover:border-[#D5103B]/60 cursor-pointer whitespace-nowrap"
              >
                <Mic size={14} className="text-[#D5103B]" />
                <span>Latihan Berbicara</span>
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // LIST VIEW
  // =========================================================================
  const completedCount = getCompletedSituasiCount(progress);

  const filteredSituasi = situasiList.filter((item) => {
    if (levelFilter !== 'ALL' && item.level !== levelFilter) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <ScrollReveal as="section">
        <div className="bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#D5103B]/15 text-[#D5103B] dark:text-[#F18BAE] flex items-center justify-center shrink-0">
                <span className="font-jp text-xl font-bold leading-none">話</span>
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-stone-900 dark:text-[#F4F1EB]">
                  Situasi Nyata
                </h1>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-[#9AAAC5] mt-0.5">
                  Belajar bahasa Jepang praktis lewat 10 situasi kehidupan sehari-hari di Jepang.
                </p>
              </div>
            </div>

            <div className="text-xs font-mono font-semibold text-[#C8102E] dark:text-[#F3D8A1] tabular-nums">
              {completedCount} / {situasiList.length} Situasi Selesai
            </div>
          </div>

          <ScaleProgressBar
            value={completedCount}
            max={Math.max(1, situasiList.length)}
            minVisibleRatio={completedCount > 0 ? 0.05 : 0}
            ariaLabel="Progres modul Situasi Nyata"
            trackClassName="w-full h-2 rounded-full bg-stone-100 dark:bg-[#24375E] overflow-hidden"
            fillClassName="h-full w-full rounded-full bg-[#D5103B]"
          />

          {/* Level Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {(['ALL', 'N5', 'N4'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  levelFilter === lvl
                    ? 'bg-[#D5103B] border-[#D5103B] text-white'
                    : 'bg-stone-50 dark:bg-[#101E3A] border-stone-200 dark:border-[#243963] text-stone-700 dark:text-[#CBD5E1] hover:border-[#D5103B]/50'
                }`}
              >
                {lvl === 'ALL' ? 'Semua Level' : `Level ${lvl}`}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 10 Situations Grid */}
      {filteredSituasi.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] text-center text-xs sm:text-sm text-stone-500 dark:text-[#9AAAC5]">
          Tidak ada situasi yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {filteredSituasi.map((item, idx) => {
            const entry = progress.situasiProgress?.[item.id];
            const isCompleted = Boolean(entry?.quizCompleted);
            const isRead = Boolean(entry?.dialogueRead);
            const IconComp = ICON_MAP[item.icon] || MessageCircle;

            return (
              <ScrollReveal key={item.id} staggerIndex={idx % 6} staggerMs={45}>
                <button
                  type="button"
                  onClick={() => openSituasi(item)}
                  className="group w-full h-full p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] hover:border-[#D5103B]/70 dark:hover:border-[#E2B957]/60 text-left flex flex-col justify-between gap-3.5 shadow-xs card-hover-effect transition-all duration-300 ease-out active:scale-[0.98] motion-reduce:transition-none cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-[#182B4E] border border-stone-200 dark:border-white/10 text-[#C8102E] dark:text-[#F18BAE] flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-105">
                        <IconComp size={19} />
                      </div>
                      <span className="text-[11px] font-mono text-stone-500 dark:text-[#9AAAC5]">
                        {String(item.order).padStart(2, '0')} · {item.level}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-sm sm:text-base font-bold text-stone-900 dark:text-[#F4F1EB] leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-xs text-stone-600 dark:text-[#9AAAC5] leading-relaxed line-clamp-2">
                        {item.goal}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-stone-100 dark:border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-300">
                        <CheckCircle2 size={14} />
                        <span>
                          Selesai{typeof entry?.quizScore === 'number' ? ` · ${entry.quizScore}%` : ''}
                        </span>
                      </span>
                    ) : isRead ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-amber-600 dark:text-[#F3D8A1]">
                        <BookOpen size={14} />
                        <span>Dialog dibaca</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-stone-500 dark:text-[#8DA2C4]">
                        <CircleDashed size={14} />
                        <span>Belum mulai</span>
                      </span>
                    )}

                    <span className="text-[11px] font-mono text-stone-400 dark:text-[#7F95B7]">
                      {item.dialogue.length} baris
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      )}

      <p className="text-center text-[11px] text-stone-500 dark:text-[#7F95B7]">
        Konten dan audio dibuat dengan AI
      </p>
    </div>
  );
};
