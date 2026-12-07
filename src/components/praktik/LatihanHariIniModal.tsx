import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  Mic,
  Play,
  Sparkles,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress } from '../../types';
import { LISTENING_DATA } from '../../data/listeningData';
import { SPEAKING_DATA } from '../../data/speakingData';
import { KANJI_DATA } from '../../data/kanjiData';
import { VOCABULARY_DATA } from '../../data/vocabularyData';
import { SITUASI_DATA } from '../../data/situasiData';
import { HIRAGANA_DATA, KATAKANA_DATA } from '../../data/kanaData';
import { buildQuiz, fisherYatesShuffle, pickDistractors, recordQuizAnswer } from '../../utils/quizEngine';
import { storageService } from '../../services/storageService';
import { audioService } from '../../services/audioService';
import { AudioButton } from '../common/AudioButton';
import { ModalPortal } from '../common/ModalPortal';

interface LatihanHariIniModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onProgressUpdated: (newProgress: UserProgress) => void;
}

interface QuickQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LatihanHariIniModal: React.FC<LatihanHariIniModalProps> = ({
  isOpen,
  onClose,
  progress,
  onProgressUpdated,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [sessionSeed, setSessionSeed] = useState(0);

  // Step 1: Listening
  const [isPlayingDialog, setIsPlayingDialog] = useState(false);
  const [listenAnswer, setListenAnswer] = useState<number | null>(null);
  const playQueueRef = useRef<boolean>(false);
  const playTimerRef = useRef<number | null>(null);

  // Step 2: Speaking
  const [speakingConfirmed, setSpeakingConfirmed] = useState(false);

  // Step 3: Quick quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const finishLockRef = useRef<boolean>(false);

  const stopAudio = () => {
    playQueueRef.current = false;
    if (playTimerRef.current !== null) {
      window.clearTimeout(playTimerRef.current);
      playTimerRef.current = null;
    }
    setIsPlayingDialog(false);
    audioService.stop();
  };

  useEffect(() => {
    if (isOpen) {
      stopAudio();
      finishLockRef.current = false;
      setStep(1);
      setListenAnswer(null);
      setSpeakingConfirmed(false);
      setQuizAnswers({});
      setQuizSubmitted(false);
      setQuizScore(0);
      setSessionSeed((s) => s + 1);
    } else {
      stopAudio();
    }
    return () => {
      stopAudio();
    };
  }, [isOpen]);

  const sessionData = useMemo(() => {
    if (!isOpen) {
      return {
        listeningItem: LISTENING_DATA[0],
        listeningQuestion: LISTENING_DATA[0].questions[0],
        speakingItem: SPEAKING_DATA[0],
        quickQuiz: [] as QuickQuizItem[],
        focusLabel: 'Campuran N5–N3',
      };
    }

    const levelPool =
      progress.userLevel === 'N3'
        ? ['N3', 'N4', 'N5']
        : progress.userLevel === 'N4'
        ? ['N4', 'N5']
        : ['N5'];

    const listeningCandidates = LISTENING_DATA.filter((l) =>
      levelPool.includes(String(l.level))
    );
    const listeningItem =
      fisherYatesShuffle(
        listeningCandidates.length > 0 ? listeningCandidates : LISTENING_DATA
      )[0] || LISTENING_DATA[0];
    const listeningQuestion =
      fisherYatesShuffle(listeningItem.questions)[0] || listeningItem.questions[0];

    const speakingCandidates = SPEAKING_DATA.filter((s) =>
      levelPool.includes(String(s.level))
    );
    const speakingItem =
      fisherYatesShuffle(
        speakingCandidates.length > 0 ? speakingCandidates : SPEAKING_DATA
      )[0] || SPEAKING_DATA[0];

    // Tailor quick 4-question quiz to lastStudiedModule
    const lastMod = progress.lastStudiedModule;
    let quickQuiz: QuickQuizItem[] = [];
    let focusLabel = `Level ${progress.userLevel}`;

    if (lastMod === 'hiragana' || lastMod === 'katakana') {
      focusLabel = lastMod === 'hiragana' ? 'Hiragana' : 'Katakana';
      const built = buildQuiz({
        bank: lastMod,
        count: 4,
        allowedTypes: ['char-to-meaning-or-romaji', 'romaji-to-char'],
      });
      quickQuiz = built.questions
        .filter((q) => Array.isArray(q.options) && q.correctIndex !== undefined)
        .map((q) => ({
          id: q.itemId,
          question: `${q.promptTitle}: "${q.promptMain}"`,
          options: q.options!,
          correctIndex: q.correctIndex!,
          explanation: q.explanation,
        }));
    } else if (lastMod === 'situasi') {
      focusLabel = 'Situasi Nyata';
      const mcQuestions: QuickQuizItem[] = [];
      for (const sit of fisherYatesShuffle(SITUASI_DATA)) {
        for (const q of sit.quiz) {
          if (q.type === 'multiple-choice') {
            mcQuestions.push({
              id: `${sit.id}-${mcQuestions.length}`,
              question: `[${sit.title}] ${q.question}`,
              options: q.options,
              correctIndex: q.answerIndex,
              explanation: q.explanation,
            });
          }
        }
      }
      quickQuiz = fisherYatesShuffle(mcQuestions).slice(0, 4);
    } else if (lastMod === 'kanji') {
      focusLabel = 'Kanji';
      const built = buildQuiz({
        bank: 'kanji',
        count: 4,
        level: progress.userLevel,
        favoriteIds: progress.bookmarkedKanji,
        masteredIds: progress.masteredKanji,
        kanjiList: KANJI_DATA,
        allowedTypes: ['char-to-meaning-or-romaji', 'kanji-reading', 'romaji-to-char'],
      });
      quickQuiz = built.questions
        .filter((q) => Array.isArray(q.options) && q.correctIndex !== undefined)
        .map((q) => ({
          id: q.itemId,
          question: `${q.promptTitle}: "${q.promptMain}"`,
          options: q.options!,
          correctIndex: q.correctIndex!,
          explanation: q.explanation,
        }));
    } else {
      focusLabel = lastMod === 'vocabulary' ? 'Kotoba' : `Campuran ${progress.userLevel}`;
      const kanjiBuilt = buildQuiz({
        bank: 'kanji',
        count: 2,
        favoriteIds: progress.bookmarkedKanji,
        masteredIds: progress.masteredKanji,
        kanjiList: KANJI_DATA,
        allowedTypes: ['char-to-meaning-or-romaji', 'kanji-reading'],
      });
      const kanjiQs: QuickQuizItem[] = kanjiBuilt.questions
        .filter((q) => Array.isArray(q.options) && q.correctIndex !== undefined)
        .map((q) => ({
          id: q.itemId,
          question: `${q.promptTitle}: "${q.promptMain}"`,
          options: q.options!,
          correctIndex: q.correctIndex!,
          explanation: q.explanation,
        }));

      const vocabCandidates = fisherYatesShuffle(VOCABULARY_DATA).slice(0, 2);
      const vocabQs: QuickQuizItem[] = vocabCandidates.map((v) => {
        const wrong = pickDistractors({
          correctValue: v.meaningId,
          fullBank: VOCABULARY_DATA,
          extractValue: (item) => item.meaningId,
          count: 3,
        });
        const opts = fisherYatesShuffle([v.meaningId, ...wrong]);
        return {
          id: v.id,
          question: `Arti kata "${v.kanji ? `${v.kanji} (${v.hiragana})` : v.hiragana}" adalah...`,
          options: opts,
          correctIndex: opts.indexOf(v.meaningId),
          explanation: `${v.kanji || v.hiragana} (${v.romaji}) berarti "${v.meaningId}".`,
        };
      });
      quickQuiz = fisherYatesShuffle([...kanjiQs, ...vocabQs]);
    }

    if (quickQuiz.length === 0) {
      const fallbackKana = HIRAGANA_DATA.slice(0, 4);
      quickQuiz = fallbackKana.map((k) => {
        const wrong = pickDistractors({
          correctValue: k.romaji,
          fullBank: [...HIRAGANA_DATA, ...KATAKANA_DATA],
          extractValue: (item) => item.romaji,
          count: 3,
        });
        const opts = fisherYatesShuffle([k.romaji, ...wrong]);
        return {
          id: k.char,
          question: `Bacaan romaji untuk huruf "${k.char}" adalah...`,
          options: opts,
          correctIndex: opts.indexOf(k.romaji),
          explanation: `${k.char} dibaca "${k.romaji}" (${k.exampleWord}).`,
        };
      });
    }

    return {
      listeningItem,
      listeningQuestion,
      speakingItem,
      quickQuiz,
      focusLabel,
    };
  }, [isOpen, sessionSeed, progress.lastStudiedModule, progress.userLevel]);

  if (!isOpen) return null;

  const handlePlayShortDialogue = () => {
    if (isPlayingDialog) {
      stopAudio();
      return;
    }
    const lines = sessionData.listeningItem.dialogue.slice(0, 3);
    if (!lines.length) return;
    stopAudio();
    playQueueRef.current = true;
    setIsPlayingDialog(true);

    let idx = 0;
    const playNext = () => {
      if (!playQueueRef.current || idx >= lines.length) {
        const finishedAll = playQueueRef.current && idx >= lines.length;
        stopAudio();
        if (finishedAll) {
          const updated = storageService.recordDailyMissionEvent(
            'listen',
            1,
            `listen:${sessionData.listeningItem.id}`
          );
          onProgressUpdated(updated);
        }
        return;
      }
      audioService.speak(lines[idx].japanese, {
        rate: 0.95,
        onEnd: () => {
          if (!playQueueRef.current) return;
          idx += 1;
          playTimerRef.current = window.setTimeout(playNext, 450);
        },
        onError: () => {
          stopAudio();
        },
      });
    };
    playNext();
  };

  const handleFinishSession = () => {
    if (finishLockRef.current || quizSubmitted) return;
    finishLockRef.current = true;

    let correct = 0;
    sessionData.quickQuiz.forEach((q, idx) => {
      const isRight = quizAnswers[idx] === q.correctIndex;
      if (isRight) correct += 1;
      recordQuizAnswer(q.id, isRight);
    });

    setQuizScore(correct);
    setQuizSubmitted(true);

    const qCount = Math.max(1, sessionData.quickQuiz.length);
    const totalActivities = 2 + qCount;
    storageService.recordLearningActivity(totalActivities, 10);
    storageService.updateProgress((latest) => ({
      ...latest,
      dailyTodayStats: {
        ...latest.dailyTodayStats,
        quizzesCompleted: (latest.dailyTodayStats?.quizzesCompleted || 0) + 1,
        shadowingDone: true,
      },
    }));
    const quizKey = `latihan-quiz:${sessionData.quickQuiz.map((q) => q.id).join(',')}`;
    const updated = storageService.recordDailyMissionEvent('quiz', qCount, quizKey);
    onProgressUpdated(updated);

    try {
      confetti({ particleCount: 55, spread: 70 });
    } catch {}
  };

  const stepMeta = [
    { num: 1, label: '1. Menyimak (~3 mnt)' },
    { num: 2, label: '2. Bicara (~3 mnt)' },
    { num: 3, label: '3. Kuis Singkat (~4 mnt)' },
  ];

  const allQuickAnswered =
    sessionData.quickQuiz.length > 0 &&
    sessionData.quickQuiz.every((_, idx) => typeof quizAnswers[idx] === 'number');

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in motion-reduce:animate-none"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="latihan-hari-ini-title"
          className="w-full max-w-lg max-h-[88dvh] bg-[#16264a] border border-[#2a3d6b] text-[#F4F1EB] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-modal-pop motion-reduce:animate-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#0f1a33] border-b border-[#2a3d6b] flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#e6c36a]">
                Sesi ~10 Menit · Fokus {sessionData.focusLabel}
              </div>
              <h2
                id="latihan-hari-ini-title"
                className="text-base sm:text-lg font-bold text-[#F4F1EB] mt-0.5"
              >
                Latihan Hari Ini
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup sesi latihan hari ini"
              className="min-w-[44px] min-h-[44px] -mr-2 -mt-1 flex items-center justify-center rounded-xl text-[#9AAAC5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* 3-Step Indicator Bar */}
          <div className="px-4 sm:px-5 pt-3 pb-2 bg-[#0f1a33]/60 border-b border-[#2a3d6b] flex items-center gap-2 overflow-x-auto">
            {stepMeta.map((s) => {
              const active = step === s.num;
              const done = step > s.num || (s.num === 3 && quizSubmitted);
              return (
                <div
                  key={s.num}
                  className={`text-[11px] font-medium whitespace-nowrap px-2.5 py-1 rounded-lg border ${
                    active
                      ? 'bg-[#e5365a]/15 border-[#e5365a] text-[#F4F1EB]'
                      : done
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-[#0f1a33] border-[#2a3d6b] text-[#8DA2C4]'
                  }`}
                >
                  {s.label}
                </div>
              );
            })}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* STEP 1: LISTENING */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#e5365a]/15 border border-[#e5365a]/30 text-[#e5365a] flex items-center justify-center shrink-0">
                      <Headphones size={18} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#F4F1EB] truncate">
                        {sessionData.listeningItem.title}
                      </h3>
                      <p className="text-[11px] text-[#9AAAC5] truncate">
                        Dengarkan dialog singkat lalu jawab pertanyaan di bawah
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handlePlayShortDialogue}
                    className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                      isPlayingDialog
                        ? 'bg-[#0f1a33] border border-[#e5365a] text-white'
                        : 'bg-[#e5365a] hover:bg-[#d1294c] text-white'
                    }`}
                  >
                    {isPlayingDialog ? (
                      <Square size={14} />
                    ) : (
                      <Play size={14} className="fill-current" />
                    )}
                    <span>{isPlayingDialog ? 'Stop' : 'Putar'}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {sessionData.listeningItem.dialogue.slice(0, 3).map((line, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] flex items-start justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-[11px] font-semibold text-[#e6c36a]">
                          {line.speaker}
                        </div>
                        <div className="font-jp text-sm text-[#F4F1EB]">{line.japanese}</div>
                        <div className="text-xs text-[#9AAAC5]">{line.indonesian}</div>
                      </div>
                      <AudioButton text={line.japanese} size="sm" />
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] space-y-2.5">
                  <div className="text-xs font-semibold text-[#F4F1EB]">
                    Cek Pemahaman: {sessionData.listeningQuestion.question}
                  </div>
                  <div className="space-y-2">
                    {sessionData.listeningQuestion.options.map((opt, idx) => {
                      const chosen = listenAnswer === idx;
                      const isRight = idx === sessionData.listeningQuestion.correctIndex;
                      let cls =
                        'bg-[#16264a] border-[#2a3d6b] text-[#E2E8F0] hover:border-[#e5365a]/60';
                      if (listenAnswer !== null) {
                        if (isRight) {
                          cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                        } else if (chosen) {
                          cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={listenAnswer !== null}
                          onClick={() => setListenAnswer(idx)}
                          className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {listenAnswer !== null && (
                    <p className="text-[11px] text-[#CBD5E1] pt-1">
                      {sessionData.listeningQuestion.explanation}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 2: SPEAKING */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#e6c36a]/15 border border-[#e6c36a]/30 text-[#e6c36a] flex items-center justify-center shrink-0">
                    <Mic size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F4F1EB]">
                      Latihan Ucap & Shadowing
                    </h3>
                    <p className="text-[11px] text-[#9AAAC5]">
                      Putar audio referensi lalu ucapkan kalimat ini dengan lantang
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#0f1a33] border border-[#2a3d6b] text-center space-y-2.5">
                  <div className="text-[11px] font-mono text-[#e6c36a]">
                    {sessionData.speakingItem.category} · {sessionData.speakingItem.level}
                  </div>
                  <div className="font-jp text-xl sm:text-2xl font-bold text-[#F4F1EB] leading-relaxed">
                    {sessionData.speakingItem.sentence}
                  </div>
                  <div className="font-jp text-xs text-[#9AAAC5]">
                    {sessionData.speakingItem.furigana}
                  </div>
                  <div className="text-xs font-mono text-[#8DA2C4]">
                    {sessionData.speakingItem.romaji}
                  </div>
                  <div className="text-xs font-semibold text-[#F4F1EB] pt-1">
                    &ldquo;{sessionData.speakingItem.meaningId}&rdquo;
                  </div>

                  <div className="pt-2 flex justify-center">
                    <AudioButton
                      text={sessionData.speakingItem.sentence}
                      spokenText={sessionData.speakingItem.furigana}
                      size="lg"
                      showSpeedControl
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] text-xs text-[#CBD5E1]">
                  <strong className="text-[#e6c36a] block mb-1">Tips Pelafalan:</strong>
                  {sessionData.speakingItem.pronunciationNotes}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (speakingConfirmed) return;
                    setSpeakingConfirmed(true);
                    const updated = storageService.recordDailyMissionEvent(
                      'speak',
                      1,
                      `speak:${sessionData.speakingItem.id}`
                    );
                    onProgressUpdated(updated);
                  }}
                  className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    speakingConfirmed
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#0f1a33] border-[#2a3d6b] hover:border-[#e6c36a]/70 text-[#F4F1EB]'
                  }`}
                >
                  <CheckCircle2 size={16} />
                  <span>
                    {speakingConfirmed
                      ? 'Latihan bicara selesai!'
                      : 'Tandai sudah diucapkan'}
                  </span>
                </button>
              </div>
            )}

            {/* STEP 3: QUICK QUIZ */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#e5365a]/15 border border-[#e5365a]/30 text-[#e5365a] flex items-center justify-center shrink-0">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#F4F1EB]">
                        Kuis Singkat ({sessionData.quickQuiz.length} Soal)
                      </h3>
                      <p className="text-[11px] text-[#9AAAC5]">
                        Evaluasi cepat sesuai progres belajarmu
                      </p>
                    </div>
                  </div>
                  {quizSubmitted && (
                    <span className="text-xs font-mono font-bold text-[#e6c36a] tabular-nums">
                      {quizScore} / {sessionData.quickQuiz.length} Benar
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {sessionData.quickQuiz.map((q, qIdx) => {
                    const isRight = quizSubmitted && quizAnswers[qIdx] === q.correctIndex;
                    return (
                      <div
                        key={qIdx}
                        className="p-3.5 rounded-xl bg-[#0f1a33] border border-[#2a3d6b] space-y-2.5"
                      >
                        <div className="text-xs font-semibold text-[#F4F1EB] leading-relaxed">
                          {qIdx + 1}. {q.question}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const selected = quizAnswers[qIdx] === optIdx;
                            const rightOpt = q.correctIndex === optIdx;
                            let btnCls =
                              'bg-[#16264a] border-[#2a3d6b] text-[#E2E8F0] hover:border-[#e5365a]/60';
                            if (quizSubmitted) {
                              if (rightOpt) {
                                btnCls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                              } else if (selected) {
                                btnCls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                              }
                            } else if (selected) {
                              btnCls = 'bg-[#e5365a]/20 border-[#e5365a] text-white';
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                                }
                                className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${btnCls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {quizSubmitted && (
                          <div
                            className={`flex items-start gap-1.5 text-[11px] pt-1 ${
                              isRight ? 'text-emerald-300' : 'text-rose-300'
                            }`}
                          >
                            {isRight ? (
                              <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                            ) : (
                              <XCircle size={14} className="shrink-0 mt-0.5" />
                            )}
                            <span>{q.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 bg-[#0f1a33] border-t border-[#2a3d6b] flex items-center justify-between gap-3">
            {step > 1 && !quizSubmitted ? (
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setStep((s) => (s === 3 ? 2 : 1));
                }}
                className="min-h-[44px] px-4 rounded-xl border border-[#2a3d6b] text-xs font-semibold text-[#CBD5E1] hover:bg-[#16264a] cursor-pointer"
              >
                Kembali
              </button>
            ) : (
              <span className="text-[11px] text-[#9AAAC5]">
                Langkah {step} dari 3
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setStep((s) => (s === 1 ? 2 : 3));
                }}
                className="min-h-[44px] px-4 rounded-xl bg-[#e5365a] hover:bg-[#d1294c] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Lanjut</span>
                <ArrowRight size={14} />
              </button>
            ) : !quizSubmitted ? (
              <button
                type="button"
                disabled={!allQuickAnswered}
                onClick={handleFinishSession}
                className="min-h-[44px] px-5 rounded-xl bg-[#e5365a] hover:bg-[#d1294c] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                Selesaikan Latihan
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Selesai & Simpan
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};
