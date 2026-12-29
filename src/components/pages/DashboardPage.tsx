/**
 * Kanji Michi — Premium Japanese Learning Dashboard
 * Closely follows the dark-navy visual reference with live progress tracking,
 * dynamic daily study goals, actual JLPT mastery roadmap, and dynamic Japanese Corner.
 */

import React, { useState } from 'react';
import { UserProgress, PageId, VocabItem, KanjiItem, GrammarPoint, SituasiItem } from '../../types';
import { CULTURAL_FACTS } from '../../data/culturalFactsData';
import { AudioButton } from '../common/AudioButton';
import { ModalPortal } from '../common/ModalPortal';
import {
  Flame,
  Clock,
  BookOpen,
  Target,
  ArrowRight,
  Play,
  Star,
  Lightbulb,
  X,
  RefreshCw,
  Zap,
} from 'lucide-react';
import heroFujiImg from '../../assets/images/hero_fuji_pagoda_sakura_1796012226073.jpg';
import mascotGif from '../../assets/ai_sensei_mascot.gif';
import { ScrollReveal, ScaleProgressBar } from '../common/MotionPrimitives';
import { computeJlptRoadmapProgress } from '../../utils/progressMetrics';
import { OnboardingPreferences } from '../../utils/onboarding';

interface DashboardPageProps {
  progress: UserProgress;
  onNavigate: (page: PageId) => void;
  onOpenDailyRoutine: () => void;
  onOpenQuickSession?: () => void;
  onboardingPrefs?: OnboardingPreferences | null;
  vocabList: VocabItem[];
  kanjiList: KanjiItem[];
  grammarList: GrammarPoint[];
  situasiList: SituasiItem[];
}

const SakuraFlowerIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3.5C17.8 3.5 19.3 6.2 18.6 9.1C18.1 11.1 17 12.6 16 13.5C15 12.6 13.9 11.1 13.4 9.1C12.7 6.2 14.2 3.5 16 3.5Z"
      fill="#F18BAE"
    />
    <path
      d="M27.8 11.9C28.4 13.6 26.2 15.9 23.3 16.2C21.3 16.4 19.5 15.8 18.4 15.1C19 13.9 20.1 12.4 21.8 11.3C24.3 9.7 27.2 10.2 27.8 11.9Z"
      fill="#EC6E9B"
    />
    <path
      d="M23.4 26.2C21.9 27.3 19.1 25.9 17.9 23.2C17.1 21.4 17.1 19.5 17.5 18.2C18.8 18.4 20.6 18.9 22.1 20.2C24.4 22.1 24.9 25.1 23.4 26.2Z"
      fill="#F18BAE"
    />
    <path
      d="M8.6 26.2C7.1 25.1 7.6 22.1 9.9 20.2C11.4 18.9 13.2 18.4 14.5 18.2C14.9 19.5 14.9 21.4 14.1 23.2C12.9 25.9 10.1 27.3 8.6 26.2Z"
      fill="#EC6E9B"
    />
    <path
      d="M4.2 11.9C4.8 10.2 7.7 9.7 10.2 11.3C11.9 12.4 13 13.9 13.6 15.1C12.5 15.8 10.7 16.4 8.7 16.2C5.8 15.9 3.6 13.6 4.2 11.9Z"
      fill="#F18BAE"
    />
    <circle cx="16" cy="15.8" r="2.1" fill="#F3D8A1" />
  </svg>
);

const MiniPetalSvg: React.FC<{ className?: string }> = ({ className = 'w-3 h-3' }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 1C11 3.5 13 7 11.5 11.5C10.5 14 8.8 15 8 15C7.2 15 5.5 14 4.5 11.5C3 7 5 3.5 8 1Z"
      fill="#F18BAE"
    />
  </svg>
);

const ToriiGateIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3 6.5C7 8 17 8 21 6.5"
      stroke="#D5103B"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path d="M5 10.5H19" stroke="#D5103B" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M7.5 7.5V20" stroke="#D5103B" strokeWidth="2" strokeLinecap="round" />
    <path d="M16.5 7.5V20" stroke="#D5103B" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 7.5V10.5" stroke="#D5103B" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const OverviewBarsIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="13" width="4" height="7" rx="1.2" fill="#D5103B" />
    <rect x="10" y="6" width="4" height="14" rx="1.2" fill="#F18BAE" />
    <rect x="16" y="10" width="4" height="10" rx="1.2" fill="#E34F73" />
  </svg>
);

const FujiSilhouetteSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 150"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="fujiBodyGrad" x1="180" y1="18" x2="180" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B568E" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#142443" stopOpacity="0.06" />
      </linearGradient>
      <linearGradient id="fujiSnowGrad" x1="180" y1="18" x2="180" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D7E4FA" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#6D88C0" stopOpacity="0.08" />
      </linearGradient>
    </defs>
    <path
      d="M15 150C78 134 128 84 156 26C161 19 199 19 204 26C232 84 282 134 345 150H15Z"
      fill="url(#fujiBodyGrad)"
    />
    <path
      d="M156 26C161 19 199 19 204 26C213 42 221 55 231 67C220 62 212 69 203 61C195 54 188 67 179 62C170 57 161 69 152 62C145 56 138 63 130 67C139 55 148 42 156 26Z"
      fill="url(#fujiSnowGrad)"
    />
  </svg>
);

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  onNavigate,
  onOpenDailyRoutine,
  onOpenQuickSession,
  onboardingPrefs,
  vocabList,
  kanjiList,
  grammarList,
  situasiList,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [factIndex, setFactIndex] = useState<number>(0);
  const [isFactModalOpen, setIsFactModalOpen] = useState<boolean>(false);

  const currentFact = CULTURAL_FACTS[factIndex] || CULTURAL_FACTS[0];

  // --- 1. Daily Learning Goals (3 Pillars from real tracked data) ---
  const vocabGoal = progress.dailyGoal?.vocabTarget || 10;
  const vocabToday = progress.dailyTodayStats?.vocabLearned || 0;
  const minutesGoal = progress.dailyGoal?.studyMinutesTarget || 30;
  const minutesToday = progress.dailyTodayStats?.minutesSpent || 0;
  const quizzesToday = progress.dailyTodayStats?.quizzesCompleted || 0;
  const shadowingDone = Boolean(progress.dailyTodayStats?.shadowingDone);

  const dailyStep1Done = vocabToday >= vocabGoal;
  const dailyStep2Done = minutesToday >= minutesGoal;
  const dailyStep3Done = shadowingDone || quizzesToday >= 1;
  const dailyCompletedCount =
    (dailyStep1Done ? 1 : 0) + (dailyStep2Done ? 1 : 0) + (dailyStep3Done ? 1 : 0);

  // Circular SVG Ring Geometry
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringRatio = dailyCompletedCount / 3;
  const ringStrokeDashoffset = ringCircumference * (1 - ringRatio);

  // --- 2. Dynamic Next Learning Recommendation from actual mastery ---
  const n5Kanji = kanjiList.filter((k) => k.level === 'N5');
  const n4Kanji = kanjiList.filter((k) => k.level === 'N4');
  const n3Kanji = kanjiList.filter((k) => k.level === 'N3');

  const n5Mastered = n5Kanji.filter((k) => progress.masteredKanji.includes(k.id)).length;
  const n4Mastered = n4Kanji.filter((k) => progress.masteredKanji.includes(k.id)).length;
  const n3Mastered = n3Kanji.filter((k) => progress.masteredKanji.includes(k.id)).length;

  const n5Remaining = Math.max(0, n5Kanji.length - n5Mastered);
  const n4Remaining = Math.max(0, n4Kanji.length - n4Mastered);
  const n3Remaining = Math.max(0, n3Kanji.length - n3Mastered);

  const nextIncompleteSituasi = situasiList.find(
    (s) => !progress.situasiProgress?.[s.id]?.quizCompleted
  );

  let recommendedTitle = 'Kanji N5';
  let recommendedSubtitle = 'Pelajari 5 kanji baru hari ini!';
  let recommendedTarget: PageId = 'kanji';

  const roadmapTarget = onboardingPrefs?.targetLevel || 'N3';

  if (onboardingPrefs?.level === 'beginner' && !progress.hiraganaQuizPassed) {
    recommendedTitle = 'Hiragana Dasar';
    recommendedSubtitle = 'Mulai dari nol — kuasai huruf Hiragana!';
    recommendedTarget = 'hiragana';
  } else if (onboardingPrefs?.goal === 'work_kaigo') {
    recommendedTitle = 'Kosakata Kerja & Kaigo';
    recommendedSubtitle = 'Prioritaskan kosakata kerja & kaiwa harian!';
    recommendedTarget = 'vocabulary';
  } else if (onboardingPrefs?.goal === 'hobby_travel' && nextIncompleteSituasi) {
    recommendedTitle = `Situasi ${nextIncompleteSituasi.order}`;
    recommendedSubtitle = nextIncompleteSituasi.title;
    recommendedTarget = 'situasi';
  } else if (onboardingPrefs?.level === 'N4' && n4Remaining > 0) {
    recommendedTitle = 'Kanji N4';
    recommendedSubtitle = `Pelajari ${Math.min(5, n4Remaining)} kanji baru hari ini!`;
    recommendedTarget = 'kanji';
  } else if (onboardingPrefs?.level === 'N3' && n3Remaining > 0) {
    recommendedTitle = 'Kanji N3';
    recommendedSubtitle = `Pelajari ${Math.min(5, n3Remaining)} kanji baru hari ini!`;
    recommendedTarget = 'kanji';
  } else if (n5Remaining > 0) {
    recommendedTitle = 'Kanji N5';
    recommendedSubtitle = `Pelajari ${Math.min(5, n5Remaining)} kanji baru hari ini!`;
    recommendedTarget = 'kanji';
  } else if (n4Remaining > 0) {
    recommendedTitle = 'Kanji N4';
    recommendedSubtitle = `Pelajari ${Math.min(5, n4Remaining)} kanji baru hari ini!`;
    recommendedTarget = 'kanji';
  } else if (n3Remaining > 0) {
    recommendedTitle = 'Kanji N3';
    recommendedSubtitle = `Pelajari ${Math.min(5, n3Remaining)} kanji baru hari ini!`;
    recommendedTarget = 'kanji';
  } else if (nextIncompleteSituasi) {
    recommendedTitle = `Situasi ${nextIncompleteSituasi.order}`;
    recommendedSubtitle = nextIncompleteSituasi.title;
    recommendedTarget = 'situasi';
  } else {
    recommendedTitle = `Simulasi JLPT ${roadmapTarget}`;
    recommendedSubtitle = 'Uji kesiapan materi N5–N3 hari ini!';
    recommendedTarget = 'jlpt';
  }

  // --- 3. Learning Overview Live Metrics ---
  const kanjiMasteredCount = progress.masteredKanji.length;

  // --- 4. JLPT Roadmap Progress shared across Beranda, Sidebar, and Progres ---
  const roadmapSummary = computeJlptRoadmapProgress(progress, {
    kanji: kanjiList.length,
    vocab: vocabList.length,
    grammar: grammarList.length,
    situasi: situasiList.length,
  });
  const roadmapPctLabel = roadmapSummary.percent.label;
  const visualRoadmapWidth = roadmapSummary.visualWidth;

  // Compute true current JLPT tier from N5/N4 mastery
  const n5Vocab = vocabList.filter((v) => v.level === 'N5');
  const n4Vocab = vocabList.filter((v) => v.level === 'N4');
  const n5VocabMastered = n5Vocab.filter((v) => progress.masteredVocab.includes(v.id)).length;
  const n4VocabMastered = n4Vocab.filter((v) => progress.masteredVocab.includes(v.id)).length;

  const n5MasteryRatio =
    ((n5Mastered / Math.max(1, n5Kanji.length)) +
      (n5VocabMastered / Math.max(1, n5Vocab.length))) /
    2;
  const n4MasteryRatio =
    ((n4Mastered / Math.max(1, n4Kanji.length)) +
      (n4VocabMastered / Math.max(1, n4Vocab.length))) /
    2;

  const computedCurrentLevel =
    n5MasteryRatio >= 0.7 && n4MasteryRatio >= 0.7
      ? 'N3'
      : n5MasteryRatio >= 0.7
      ? 'N4'
      : progress.userLevel || 'N5';

  const handleNextFact = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFactIndex((prev) => (prev + 1) % CULTURAL_FACTS.length);
  };

  return (
    <div className="space-y-4 sm:space-y-6 text-[#F4F1EB]">
      {/* 1. WELCOME HERO BANNER */}
      <ScrollReveal as="section">
      <div
        aria-label="Sambutan Kanji Michi"
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0D1C38] border border-white/10 min-h-[164px] sm:min-h-[205px] lg:min-h-[224px] flex items-center shadow-[0_14px_34px_-12px_rgba(3,8,22,0.75)]"
      >
        {/* Fuji + Pagoda + Sakura Illustration Backdrop */}
        {!heroImgFailed ? (
          <img
            src={heroFujiImg}
            alt="Pemandangan Gunung Fuji, pagoda, dan bunga sakura di Kanji Michi"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-right select-none pointer-events-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0B1730] via-[#172B52] to-[#271F3F]"
          />
        )}

        {/* Measured Navy Gradient Scrim for 7:1+ text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081329]/95 via-[#0B1936]/75 to-[#0B1936]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#081329]/55 to-transparent"
        />

        {/* Subtle Drifting Sakura Petals */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="animate-sakura-drift absolute top-5 right-[38%] opacity-80">
            <MiniPetalSvg className="w-3 h-3" />
          </div>
          <div
            className="animate-sakura-drift absolute top-14 right-[26%] opacity-70"
            style={{ animationDelay: '1.6s' }}
          >
            <MiniPetalSvg className="w-2.5 h-2.5 rotate-45" />
          </div>
          <div
            className="animate-sakura-drift absolute bottom-8 right-[42%] opacity-75"
            style={{ animationDelay: '2.8s' }}
          >
            <MiniPetalSvg className="w-3 h-3 -rotate-12" />
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 w-full px-5 py-5 sm:px-8 sm:py-7 flex flex-col justify-between min-h-[164px] sm:min-h-[205px] lg:min-h-[224px]">
          <div className="max-w-[66%] sm:max-w-md space-y-2.5">
            <h1 className="text-[19px] sm:text-3xl font-semibold tracking-tight text-[#F4F1EB] leading-[1.22] text-balance">
              Selamat Datang di
              <br />
              <span className="font-bold">Kanji Michi!</span>
            </h1>
            <p className="text-xs sm:text-[15px] italic text-[#CBD6EA] leading-relaxed max-w-[230px] sm:max-w-sm">
              &ldquo;Langkah kecil hari ini, menuju kefasihan Jepang.&rdquo;
            </p>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <SakuraFlowerIcon className="w-5 h-5 sm:w-6 sm:h-6 opacity-95" />
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* DESKTOP BALANCED MIDDLE GRID: Daily Card (Left) + Overview & Roadmap (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* 2. DAILY LEARNING CARD (Belajar Hari Ini) */}
        <ScrollReveal as="section" staggerIndex={1} staggerMs={70} className="lg:col-span-5 flex">
        <div
          aria-labelledby="daily-learning-heading"
          className="w-full bg-[#142443] border border-[#243963] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_12px_28px_-14px_rgba(3,8,20,0.65)] card-hover-effect"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <SakuraFlowerIcon className="w-5 h-5 shrink-0" />
              <h2
                id="daily-learning-heading"
                className="text-[15px] sm:text-base font-semibold text-[#F4F1EB] truncate"
              >
                Belajar Hari Ini
              </h2>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1E4B45] border border-[#2C685E] text-[#C8EAD8] text-[11px] font-medium shrink-0">
              <Star size={12} className="text-[#F5C542] fill-[#F5C542]" />
              <span>Prioritas</span>
            </span>
          </div>

          {/* Card Body: Progress Circle + Recommendation */}
          <div className="flex items-center gap-4 sm:gap-5 py-1">
            <button
              type="button"
              onClick={onOpenDailyRoutine}
              className="relative w-[92px] h-[92px] sm:w-[100px] sm:h-[100px] shrink-0 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
              title="Buka detail target rutinitas harian"
              aria-label={`Progres harian ${dailyCompletedCount} dari 3 target selesai. Ketuk untuk membuka rutinitas harian.`}
            >
              <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r={ringRadius}
                  fill="none"
                  stroke="#21355C"
                  strokeWidth="8"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={ringRadius}
                  fill="none"
                  stroke="#D5103B"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringStrokeDashoffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <BookOpen size={20} className="text-[#F4F1EB] mb-0.5" strokeWidth={2} />
                <span className="text-xs font-semibold font-mono tabular-nums text-[#F4F1EB]">
                  {dailyCompletedCount} / 3
                </span>
              </div>
            </button>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="text-xs text-[#9AAAC5]">Lanjutkan belajar:</div>
              <div className="text-xl sm:text-2xl font-bold text-[#F4F1EB] tracking-tight leading-snug truncate">
                {recommendedTitle}
              </div>
              <p className="text-xs sm:text-[13px] text-[#B7C4DB] leading-relaxed">
                {recommendedSubtitle}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate(recommendedTarget)}
              className="w-full min-h-[44px] py-2.5 px-5 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] hover:scale-[1.02] active:scale-95 text-[#F4F1EB] font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_8px_22px_-6px_rgba(213,16,59,0.65)] transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F18BAE] motion-reduce:transition-none"
            >
              <Play size={14} className="fill-current" />
              <span>Lanjutkan Belajar</span>
              <ArrowRight size={15} />
            </button>
            {onOpenQuickSession && (
              <button
                type="button"
                onClick={onOpenQuickSession}
                className="w-full min-h-[44px] py-2 px-4 rounded-full bg-[#1C3159] hover:bg-[#243E6E] border border-[#32518A] text-[#F4F1EB] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8A1]"
              >
                <Zap size={14} className="text-[#F5C542] fill-[#F5C542]" />
                <span>Sesi 3 Menit</span>
              </button>
            )}
          </div>
        </div>
        </ScrollReveal>

        {/* RIGHT COLUMN ON DESKTOP: Ringkasan Belajar + JLPT Roadmap */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
          {/* 3. LEARNING OVERVIEW (Ringkasan Belajar) */}
          <ScrollReveal as="section" staggerIndex={2} staggerMs={70}>
          <div aria-labelledby="learning-overview-heading" className="space-y-3">
            <div className="flex items-center gap-2">
              <OverviewBarsIcon className="w-5 h-5 shrink-0" />
              <h2
                id="learning-overview-heading"
                className="text-[15px] sm:text-base font-semibold text-[#0F1D38] dark:text-[#F4F1EB]"
              >
                Ringkasan Belajar
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {/* Card 1: Streak Belajar */}
              <ScrollReveal staggerIndex={0} staggerMs={70}>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="w-full h-full bg-[#142443] border border-[#243963] hover:border-[#395790] rounded-2xl px-2 py-3.5 sm:p-4 text-center flex flex-col items-center justify-between gap-2 transition-all duration-300 ease-out card-hover-effect active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] motion-reduce:transition-none"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500/12 flex items-center justify-center">
                  <Flame size={19} className="text-[#FF9E2C] fill-[#FF8811]" />
                </div>
                <div className="text-[11px] sm:text-xs text-[#9AAAC5] leading-tight whitespace-nowrap">
                  Streak Belajar
                </div>
                <div className="flex items-baseline justify-center gap-1 whitespace-nowrap">
                  <span className="text-lg sm:text-2xl font-semibold text-[#F4F1EB] tabular-nums">
                    {progress.streakDays}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#9AAAC5]">Hari</span>
                </div>
              </button>
              </ScrollReveal>

              {/* Card 2: Total Waktu */}
              <ScrollReveal staggerIndex={1} staggerMs={70}>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="w-full h-full bg-[#142443] border border-[#243963] hover:border-[#395790] rounded-2xl px-2 py-3.5 sm:p-4 text-center flex flex-col items-center justify-between gap-2 transition-all duration-300 ease-out card-hover-effect active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] motion-reduce:transition-none"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-400/12 flex items-center justify-center">
                  <Clock size={19} className="text-[#88A2E8]" />
                </div>
                <div className="text-[11px] sm:text-xs text-[#9AAAC5] leading-tight whitespace-nowrap">
                  Total Waktu
                </div>
                <div className="flex items-baseline justify-center gap-1 whitespace-nowrap">
                  <span className="text-lg sm:text-2xl font-semibold text-[#F4F1EB] tabular-nums">
                    {progress.totalStudyMinutes}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#9AAAC5]">Menit</span>
                </div>
              </button>
              </ScrollReveal>

              {/* Card 3: Kanji Dikuasai */}
              <ScrollReveal staggerIndex={2} staggerMs={70}>
              <button
                type="button"
                onClick={() => onNavigate('kanji')}
                className="w-full h-full bg-[#142443] border border-[#243963] hover:border-[#395790] rounded-2xl px-2 py-3.5 sm:p-4 text-center flex flex-col items-center justify-between gap-2 transition-all duration-300 ease-out card-hover-effect active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] motion-reduce:transition-none"
              >
                <div className="w-8 h-8 rounded-xl bg-[#243A68]/70 border border-white/10 flex items-center justify-center">
                  <span className="font-kanji text-sm sm:text-base font-bold text-[#F4F1EB] leading-none">
                    覚
                  </span>
                </div>
                <div className="text-[11px] sm:text-xs text-[#9AAAC5] leading-tight whitespace-nowrap">
                  Kanji Dikuasai
                </div>
                <div className="flex items-baseline justify-center gap-1 whitespace-nowrap">
                  <span className="text-lg sm:text-2xl font-semibold text-[#F4F1EB] tabular-nums">
                    {kanjiMasteredCount}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#9AAAC5] tabular-nums">
                    / {kanjiList.length}
                  </span>
                </div>
              </button>
              </ScrollReveal>
            </div>
          </div>
          </ScrollReveal>

          {/* 4. JLPT ROADMAP CARD */}
          <ScrollReveal as="section" staggerIndex={3} staggerMs={70}>
          <div aria-labelledby="jlpt-roadmap-heading">
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="w-full relative overflow-hidden bg-[#142443] border border-[#243963] hover:border-[#395790] rounded-2xl p-4 sm:p-5 text-left transition-all duration-300 ease-out card-hover-effect active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] shadow-[0_12px_28px_-14px_rgba(3,8,20,0.65)] motion-reduce:transition-none"
            >
              {/* Subtle Mt. Fuji Decoration */}
              <FujiSilhouetteSvg className="absolute right-0 bottom-0 w-3/5 sm:w-1/2 h-full pointer-events-none" />

              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Target size={19} className="text-[#F18BAE] shrink-0" />
                    <h2
                      id="jlpt-roadmap-heading"
                      className="text-[15px] sm:text-base font-semibold text-[#F4F1EB] truncate"
                    >
                      JLPT Roadmap
                    </h2>
                  </div>

                  <span className="px-3 py-0.5 rounded-full bg-[#F3D8A1] text-[#17130C] text-[11px] font-semibold shrink-0">
                    Target: {roadmapTarget}
                  </span>
                </div>

                {/* Progress Bar (GPU scaleX) */}
                <ScaleProgressBar
                  value={visualRoadmapWidth}
                  max={100}
                  ariaLabel={`Progres JLPT Roadmap menuju ${roadmapTarget}`}
                  trackClassName="w-full h-2.5 rounded-full bg-[#24375E] overflow-hidden"
                  fillClassName="h-full w-full rounded-full bg-gradient-to-r from-[#D5103B] to-[#EE4B6A]"
                />

                {/* Bottom Info Row */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#9AAAC5]">
                    Level Saat Ini:{' '}
                    <strong className="text-[#F4F1EB] font-semibold">
                      {computedCurrentLevel}
                    </strong>
                    <span className="hidden sm:inline text-[#7F93B6] ml-1.5 font-mono tabular-nums">
                      ({roadmapPctLabel})
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#F4F1EB] shrink-0">
                    <span>Menuju {roadmapTarget}</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </button>
          </div>
          </ScrollReveal>
        </div>
      </div>

      {/* 5. JAPANESE CORNER */}
      <ScrollReveal as="section" staggerIndex={4} staggerMs={70}>
      <div aria-labelledby="japanese-corner-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <ToriiGateIcon className="w-5 h-5 shrink-0" />
            <h2
              id="japanese-corner-heading"
              className="text-[15px] sm:text-base font-semibold text-[#0F1D38] dark:text-[#F4F1EB] truncate"
            >
              Japanese Corner
            </h2>
          </div>

          <button
            type="button"
            onClick={handleNextFact}
            className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-[#9AAAC5] hover:text-stone-900 dark:hover:text-[#F4F1EB] transition-colors py-1 px-2 -mr-2 rounded-lg cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>Lihat Lainnya</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Featured Cultural Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsFactModalOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFactModalOpen(true);
            }
          }}
          className="relative overflow-hidden bg-gradient-to-r from-[#142443] via-[#162749] to-[#1D2448] border border-[#243963] hover:border-[#3B568E] rounded-2xl px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 sm:gap-6 cursor-pointer transition-all duration-300 ease-out card-hover-effect active:scale-95 shadow-[0_12px_28px_-14px_rgba(3,8,20,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F18BAE] motion-reduce:transition-none"
          aria-label="Baca detail Fakta Unik Jepang"
        >
          {/* Left Cultural Info */}
          <div className="relative z-10 flex-1 min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#F5C542]/12 flex items-center justify-center shrink-0">
                <Lightbulb
                  size={17}
                  className="text-[#F5C542] drop-shadow-[0_0_8px_rgba(245,197,66,0.5)]"
                />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-[#F4F1EB] truncate">
                Fakta Unik Jepang
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#D1DCED] leading-relaxed line-clamp-3 sm:line-clamp-2 max-w-2xl">
              {currentFact.shortSummary || currentFact.fact}
            </p>

            <div className="hidden sm:flex items-center gap-2 text-[11px] text-[#9AAAC5]">
              <span className="font-jp text-[#F18BAE] font-medium">{currentFact.titleJapanese}</span>
              <span aria-hidden="true">·</span>
              <span>{currentFact.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F3D8A1]">Ketuk untuk selengkapnya</span>
            </div>
          </div>

          {/* Right Chibi Female Sensei + Sakura Decorations */}
          <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-1 rounded-full bg-[#F18BAE]/20 blur-xl pointer-events-none"
            />
            <div aria-hidden="true" className="animate-sakura-drift absolute -top-0.5 left-1 pointer-events-none">
              <MiniPetalSvg className="w-3 h-3 rotate-12" />
            </div>
            <div
              aria-hidden="true"
              className="animate-sakura-drift absolute bottom-2 -left-2 pointer-events-none"
              style={{ animationDelay: '1.2s' }}
            >
              <SakuraFlowerIcon className="w-4 h-4 opacity-90" />
            </div>
            <div
              aria-hidden="true"
              className="animate-sakura-drift absolute top-2 right-0 pointer-events-none"
              style={{ animationDelay: '2.1s' }}
            >
              <MiniPetalSvg className="w-2.5 h-2.5 -rotate-45" />
            </div>
            <img
              src={mascotGif}
              alt="Sensei Kanji Michi"
              className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] pointer-events-none select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* CULTURAL FACT DETAIL MODAL */}
      {isFactModalOpen && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[75] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in motion-reduce:animate-none"
            onClick={() => setIsFactModalOpen(false)}
          >
            <div
              className="w-full max-w-md bg-[#142443] border border-[#2B4370] text-[#F4F1EB] rounded-2xl p-5 shadow-2xl space-y-4 animate-modal-pop motion-reduce:animate-none"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-2xl shrink-0">{currentFact.iconTag}</span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[#F18BAE]">
                      {currentFact.category}
                    </div>
                    <h3 className="text-base font-bold text-[#F4F1EB] truncate">
                      {currentFact.titleId}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFactModalOpen(false)}
                  className="p-1.5 rounded-lg text-[#9AAAC5] hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  aria-label="Tutup detail fakta"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#101E3A] border border-white/10">
                <div className="min-w-0">
                  <div className="font-jp text-sm font-semibold text-[#F3D8A1] truncate">
                    {currentFact.titleJapanese}
                  </div>
                  <div className="text-[11px] font-mono text-[#9AAAC5]">
                    {currentFact.titleRomaji}
                  </div>
                </div>
                <AudioButton text={currentFact.titleJapanese.split('(')[0].trim()} size="sm" />
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#D1DCED] leading-relaxed">
                <p>{currentFact.fact}</p>
                <p className="text-xs text-[#F3D8A1]/90 bg-[#101E3A]/80 border border-white/5 rounded-xl p-3">
                  {currentFact.detailId}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-mono text-[#9AAAC5] tabular-nums">
                  {factIndex + 1} / {CULTURAL_FACTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleNextFact()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RefreshCw size={13} />
                  <span>Fakta Berikutnya</span>
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
};
