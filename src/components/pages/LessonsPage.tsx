/**
 * Lessons Curriculum Module
 * Integrates Minna no Nihongo Shokyu I (25 Lessons) and Irodori Practical Japanese
 * (Starter A1, Elementary 1-2 A2, Pre-Intermediate A2/B1) based on the official study guide.
 */

import React, { useState } from 'react';
import { LessonItem, CurriculumTrack, UserProgress } from '../../types';
import { AudioButton } from '../common/AudioButton';
import { ModalPortal } from '../common/ModalPortal';
import { storageService } from '../../services/storageService';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Compass,
  MessageSquare,
  HelpCircle,
  X,
  Volume2,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ScrollReveal } from '../common/MotionPrimitives';

interface LessonsPageProps {
  lessonsList: LessonItem[];
  progress: UserProgress;
  onProgressUpdated: (newProgress: UserProgress) => void;
  showRomajiDefault?: boolean;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({
  lessonsList,
  progress,
  onProgressUpdated,
  showRomajiDefault = true,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<CurriculumTrack | 'all'>('all');
  const [activeLesson, setActiveLesson] = useState<LessonItem | null>(null);
  const [showRomaji, setShowRomaji] = useState(showRomajiDefault);
  const [quizSelectedAnswers, setQuizSelectedAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null);

  const filteredLessons = lessonsList.filter((l) => {
    if (selectedTrack !== 'all' && l.track !== selectedTrack) return false;
    return true;
  });

  const handleOpenLesson = (lesson: LessonItem) => {
    setActiveLesson(lesson);
    setQuizSelectedAnswers({});
    setIsQuizSubmitted(false);
  };

  const handleToggleComplete = (lessonId: string) => {
    const isAlreadyCompleted = progress.completedLessons.includes(lessonId);
    let updated: UserProgress;

    if (isAlreadyCompleted) {
      updated = {
        ...progress,
        completedLessons: progress.completedLessons.filter((id) => id !== lessonId),
      };
    } else {
      updated = {
        ...progress,
        completedLessons: [...progress.completedLessons, lessonId],
        totalStudyMinutes: progress.totalStudyMinutes + 25,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          minutesSpent: (progress.dailyTodayStats?.minutesSpent || 0) + 25,
        },
      };
      setJustCompletedId(lessonId);
      setTimeout(() => {
        setJustCompletedId((curr) => (curr === lessonId ? null : curr));
      }, 3500);
      try {
        confetti({ particleCount: 60, spread: 65 });
      } catch {}
    }

    storageService.saveProgress(updated);
    onProgressUpdated(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#18233C] text-white">
                Kurikulum Terpadu
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                Minna no Nihongo & Irodori Can-Do
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D38] dark:text-white mt-1">
              Jalur Belajar Terstruktur Menuju Jepang
            </h1>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-2xl leading-relaxed">
              Gunakan Minna no Nihongo sebagai tulang punggung tata bahasa & pola kalimat, dan gunakan Irodori untuk melatih kemampuan komunikasi nyata dalam kehidupan serta pekerjaan di Jepang.
            </p>
          </div>

          {/* Track selector */}
          <div className="w-full md:w-auto overflow-x-auto pb-1 -mb-1 scrollbar-none">
            <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800 rounded-xl min-w-max">
              <button
                type="button"
                onClick={() => setSelectedTrack('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  selectedTrack === 'all'
                    ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                Semua Jalur
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack('minna')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  selectedTrack === 'minna'
                    ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                Minna no Nihongo
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack('irodori')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  selectedTrack === 'irodori'
                    ? 'bg-white dark:bg-[#131B2E] text-[#0F1D38] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                Irodori Practical
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Comparison Guide Banner (From PDF Summary) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[#0F1D38] text-white space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-300">
              Jalur 1: Minna no Nihongo Shokyu I
            </span>
            <span className="text-[10px] text-stone-300 font-mono shrink-0">25 Pelajaran</span>
          </div>
          <h3 className="text-sm font-bold text-white">Fondasi Pola Kalimat Sistematis</h3>
          <p className="text-[11px] sm:text-xs text-stone-300 leading-relaxed">
            Menyajikan penguasaan bertingkat dari Sentence Patterns, Contoh Kalimat, Percakapan (Kaiwa), hingga Latihan A-B-C untuk membangun ketepatan bentuk kalimat bahasa Jepang.
          </p>
        </div>

        <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white dark:bg-[#131B2E] border border-stone-200 dark:border-stone-800 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#C8102E] dark:text-[#FB7185]">
              Jalur 2: Irodori Practical Japanese
            </span>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-mono shrink-0">A1 – A2/B1</span>
          </div>
          <h3 className="text-sm font-bold text-[#0F1D38] dark:text-white">Target Komunikasi Nyata (Can-Do)</h3>
          <p className="text-[11px] sm:text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            Fokus kebutuhan langsung hidup dan bekerja di Jepang: perkenalan tim, memesan makanan, belanja, stasiun, hingga komunikasi caregiver (Kaigo) dengan penutur asli.
          </p>
        </div>
      </div>

      {/* Lessons List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredLessons.map((item, idx) => {
          const isCompleted = progress.completedLessons.includes(item.id);
          const wasJustCompleted = justCompletedId === item.id;

          return (
            <ScrollReveal key={item.id} staggerIndex={idx % 9}>
            <div
              onClick={() => handleOpenLesson(item)}
              className={`h-full bg-white dark:bg-[#131B2E] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border shadow-xs card-hover-effect active:scale-95 transition-all duration-300 ease-out cursor-pointer flex flex-col justify-between group space-y-2.5 sm:space-y-4 motion-reduce:transition-none ${
                isCompleted
                  ? 'border-emerald-200/90 dark:border-emerald-800/80 bg-linear-to-b from-emerald-50/20 to-white dark:from-emerald-950/20 dark:to-[#131B2E]'
                  : 'border-stone-200/90 dark:border-stone-800'
              } ${wasJustCompleted ? 'animate-quiz-correct-pulse ring-2 ring-emerald-400/50' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded transition-colors duration-300 ${
                      item.track === 'minna'
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800'
                        : 'bg-[#FDF2F4] dark:bg-[#C8102E]/15 text-[#C8102E] dark:text-[#FB7185] border border-[#FCE7EB] dark:border-[#C8102E]/30'
                    }`}
                  >
                    {item.level}
                  </span>

                  {isCompleted && (
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200/70 dark:border-emerald-800 animate-check-pop">
                      <CheckCircle2 size={13} className="fill-emerald-100 dark:fill-emerald-900 text-emerald-600 dark:text-emerald-400" />
                      <span>Selesai</span>
                    </span>
                  )}
                </div>

                <div className="mt-2 sm:mt-2.5">
                  <div className="text-[11px] text-stone-400 font-jp">{item.titleJp}</div>
                  <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white group-hover:text-[#C8102E] transition-colors mt-0.5">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[11px] sm:text-xs text-stone-600 dark:text-stone-300 mt-1.5 sm:mt-2 leading-relaxed line-clamp-2">
                  {item.descriptionId}
                </p>

                <div className="mt-2 sm:mt-3 p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-stone-50 dark:bg-[#18233C] border border-stone-200/80 dark:border-stone-700 text-[11px] text-stone-700 dark:text-stone-300">
                  <strong className="text-stone-900 dark:text-white font-semibold">Can-Do:</strong> {item.canDoObjective}
                </div>
              </div>

              <div className="pt-2.5 sm:pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] sm:text-xs font-semibold text-[#0F1D38] dark:text-stone-200 group-hover:text-[#C8102E]">
                <span>Buka Pelajaran & Dialog</span>
                <ArrowRight size={14} className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </div>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Lesson Detail Modal */}
      {activeLesson && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in motion-reduce:animate-none"
            onClick={() => setActiveLesson(null)}
          >
            <div
              className="bg-white dark:bg-[#131B2E] rounded-2xl shadow-2xl w-full max-w-[94vw] sm:max-w-3xl max-h-[85dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-stone-200 dark:border-stone-700 animate-modal-pop motion-reduce:animate-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-3.5 sm:p-5 border-b border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-[#18233C] flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#0F1D38] text-white">
                    {activeLesson.level}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                    {activeLesson.track === 'minna' ? 'Minna no Nihongo Shokyu I' : 'Irodori Practical'}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-[#0F1D38] dark:text-white mt-1">
                  {activeLesson.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-lg shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-4 sm:space-y-6">
              {/* Dynamic Progress & Completion Banner */}
              {progress.completedLessons.includes(activeLesson.id) && (
                <div
                  className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 transition-all duration-500 ease-out ${
                    justCompletedId === activeLesson.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100 animate-check-pop animate-glow-emerald shadow-xs'
                      : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950 shrink-0" />
                    <div className="min-w-0">
                      <strong className="font-semibold block text-emerald-900 dark:text-emerald-200">Pelajaran Berhasil Diselesaikan!</strong>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-300/90 mt-0.5">
                        Waktu belajar bertambah +25 menit dan tercatat pada laporan progres dashboard.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold bg-emerald-200/80 dark:bg-emerald-900/70 text-emerald-950 dark:text-emerald-100 px-2.5 py-1 rounded-lg shrink-0">
                    +25m
                  </span>
                </div>
              )}

              {/* Can Do Objective */}
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-emerald-950 dark:text-emerald-100">
                  <Sparkles size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Target Kemampuan (Can-Do Objective):</span>
                </div>
                <p className="leading-relaxed font-medium">{activeLesson.canDoObjective}</p>
              </div>

              {/* Dialogue (Percakapan / Kaiwa) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare size={15} className="text-[#C8102E]" />
                    <span>Percakapan Kontekstual (会話 - Kaiwa):</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowRomaji(!showRomaji)}
                    className="text-[11px] text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white font-medium"
                  >
                    {showRomaji ? 'Sembunyikan Romaji' : 'Tampilkan Romaji'}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {activeLesson.dialogue.map((line, idx) => (
                    <div
                      key={idx}
                      className="p-3 sm:p-3.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#18233C] flex items-start justify-between gap-3 shadow-2xs"
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-[11px] font-bold text-stone-500 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded shrink-0">
                            {line.speaker}
                          </span>
                          <span className="font-semibold text-stone-900 dark:text-white font-jp text-sm break-words">
                            {line.japanese}
                          </span>
                        </div>
                        {showRomaji && (
                          <div className="text-xs text-stone-400 font-mono break-words">
                            {line.romaji}
                          </div>
                        )}
                        <div className="text-xs text-stone-700 dark:text-stone-300 font-medium">
                          {line.indonesian}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <AudioButton text={line.japanese} size="sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cultural or Workplace Note */}
              {activeLesson.culturalNote && (
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-stone-700 dark:text-amber-100/90 space-y-1">
                  <span className="font-bold text-amber-900 dark:text-amber-200">
                    Catatan Budaya & Etika Jepang:
                  </span>
                  <p className="leading-relaxed">{activeLesson.culturalNote}</p>
                </div>
              )}

              {/* Comprehension Quiz */}
              {activeLesson.quiz && activeLesson.quiz.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle size={15} className="text-[#0F1D38] dark:text-blue-400" />
                    <span>Kuis Pemahaman Pelajaran:</span>
                  </h3>

                  <div className="space-y-3">
                    {activeLesson.quiz.map((q, qIdx) => {
                      const selectedAns = quizSelectedAnswers[qIdx];
                      const isAnswered = selectedAns !== undefined;
                      const isCorrect = selectedAns === q.answerIndex;

                      return (
                        <div
                          key={qIdx}
                          className="p-3.5 sm:p-4 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#18233C] space-y-2.5"
                        >
                          <div className="text-xs font-semibold text-stone-900 dark:text-white">
                            {qIdx + 1}. {q.question}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isChosen = selectedAns === optIdx;
                              const isRightOpt = optIdx === q.answerIndex;
                              let style = 'bg-white dark:bg-[#131B2E] text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 hover:-translate-y-0.5';
                              if (isAnswered) {
                                if (isRightOpt) {
                                  style = 'bg-emerald-600 text-white border-emerald-600 font-semibold animate-quiz-correct-pulse motion-reduce:animate-none';
                                } else if (isChosen) {
                                  style = 'bg-rose-600 text-white border-rose-600 animate-quiz-shake motion-reduce:animate-none';
                                } else {
                                  style = 'bg-white dark:bg-[#131B2E] text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-700 opacity-60';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={isAnswered}
                                  onClick={() => {
                                    setQuizSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                                  }}
                                  className={`px-3 py-2 text-xs rounded-lg text-left transition-all duration-300 ease-out border active:scale-95 flex items-center justify-between gap-2 motion-reduce:transition-none ${style}`}
                                >
                                  <span>{opt}</span>
                                  {isAnswered && isRightOpt && (
                                    <Check size={14} className="shrink-0 animate-check-appear motion-reduce:animate-none" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {isAnswered && (
                            <div className={`p-2.5 rounded-lg text-xs leading-relaxed border animate-slide-up-reveal motion-reduce:animate-none ${
                              isCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                            }`}>
                              <strong>{isCorrect ? 'Benar!' : 'Kurang Tepat:'}</strong> {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3.5 sm:p-4 border-t border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-[#18233C] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleToggleComplete(activeLesson.id)}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-300 ease-out active:scale-95 shadow-xs ${
                  progress.completedLessons.includes(activeLesson.id)
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 ring-2 ring-emerald-400/20'
                    : 'bg-[#C8102E] text-white hover:bg-[#A00C24] hover:shadow-md'
                } ${justCompletedId === activeLesson.id ? 'animate-progress-pulse' : ''}`}
              >
                <CheckCircle2
                  size={16}
                  className={`transition-transform duration-300 ${
                    progress.completedLessons.includes(activeLesson.id)
                      ? 'scale-110 text-emerald-700 dark:text-emerald-400 animate-check-pop'
                      : ''
                  }`}
                />
                <span>
                  {progress.completedLessons.includes(activeLesson.id)
                    ? '✓ Pelajaran Sudah Selesai'
                    : 'Tandai Selesai & Tambah Waktu (+25m)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                className="px-4 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-white dark:bg-[#131B2E] hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg transition-colors"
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
