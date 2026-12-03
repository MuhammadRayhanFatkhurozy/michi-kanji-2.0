/**
 * Progress & Analytics Page
 * Detailed breakdown of JLPT readiness, streak tracking, study time,
 * mastery counts, and historical test performances.
 */

import React from 'react';
import { UserProgress, KanjiItem, VocabItem, GrammarPoint } from '../../types';
import {
  BarChart3,
  TrendingUp,
  Award,
  Clock,
  Flame,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ScrollReveal, ScaleProgressBar } from '../common/MotionPrimitives';

interface ProgressPageProps {
  progress: UserProgress;
  kanjiList: KanjiItem[];
  vocabList: VocabItem[];
  grammarList: GrammarPoint[];
  totalLessonsCount?: number;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  progress,
  kanjiList,
  vocabList,
  grammarList,
  totalLessonsCount = 16,
}) => {
  const kanjiPct = Math.min(100, Math.round((progress.masteredKanji.length / kanjiList.length) * 100));
  const vocabPct = Math.min(100, Math.round((progress.masteredVocab.length / vocabList.length) * 100));
  const grammarPct = Math.min(100, Math.round((progress.completedGrammar.length / grammarList.length) * 100));

  const totalUnits = kanjiList.length + vocabList.length + grammarList.length + totalLessonsCount;
  const completedUnits =
    progress.masteredKanji.length +
    progress.masteredVocab.length +
    progress.completedGrammar.length +
    progress.completedLessons.length;
  const overallRoadmapPct =
    totalUnits > 0 ? Math.min(100, Math.round((completedUnits / totalUnits) * 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <ScrollReveal>
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0F1D38] dark:bg-[#18233C] text-white">
            Analisis Progres Belajar
          </span>
          <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">Statistik & Kesiapan Ujian</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D38] dark:text-white mt-1">
          Laporan Kemajuan Bahasa Jepang
        </h1>
        <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 max-w-2xl leading-relaxed">
          Pantau penguasaan materi menuju target JLPT N3 dan kesiapan komunikasi dunia kerja di Jepang berdasarkan data waktu belajar nyata.
        </p>
      </div>
      </ScrollReveal>

      {/* Roadmap Target Card for Mobile (< 768px) replacing removed mobile drawer footer */}
      <ScrollReveal staggerIndex={1}>
      <section
        aria-label="Roadmap Target JLPT N3"
        className="md:hidden bg-[#142443] border border-[#243963] rounded-2xl p-4 text-[#F4F1EB] space-y-2.5 shadow-sm card-hover-effect"
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#F4F1EB]">Roadmap Target</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F3D8A1] text-[#17130C] text-[11px] font-semibold font-mono">
            JLPT N3
          </span>
        </div>

        <ScaleProgressBar
          value={overallRoadmapPct}
          max={100}
          minVisibleRatio={completedUnits > 0 ? 0.04 : 0}
          ariaLabel="Progres Roadmap Target JLPT N3"
          trackClassName="w-full h-2 rounded-full bg-[#24375E] overflow-hidden"
          fillClassName="h-full w-full rounded-full bg-[#D5103B]"
        />

        <div className="flex items-center justify-between gap-2 text-xs text-[#9AAAC5]">
          <span>
            {completedUnits} materi dikuasai · Level {progress.userLevel}
          </span>
          <span className="font-mono font-semibold text-[#F4F1EB] tabular-nums">
            {overallRoadmapPct}%
          </span>
        </div>
      </section>
      </ScrollReveal>

      {/* 3 Progress Bars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Kanji Progress */}
        <ScrollReveal staggerIndex={0} staggerMs={75}>
        <div className="h-full p-6 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-3 card-hover-effect">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-stone-700 dark:text-stone-200">Penguasaan Kanji (N5-N3)</span>
            <span className="text-[#C8102E] font-mono">{kanjiPct}%</span>
          </div>
          <ScaleProgressBar
            value={kanjiPct}
            max={100}
            ariaLabel="Progres penguasaan kanji"
            trackClassName="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-2.5 overflow-hidden"
            fillClassName="bg-[#C8102E] h-2.5 w-full rounded-full"
          />
          <div className="text-[11px] text-stone-500 dark:text-stone-400 font-mono">
            {progress.masteredKanji.length} dari {kanjiList.length} aksara dikuasai
          </div>
        </div>
        </ScrollReveal>

        {/* Vocab Progress */}
        <ScrollReveal staggerIndex={1} staggerMs={75}>
        <div className="h-full p-6 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-3 card-hover-effect">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-stone-700 dark:text-stone-200">Bank Kosakata (Kotoba)</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono">{vocabPct}%</span>
          </div>
          <ScaleProgressBar
            value={vocabPct}
            max={100}
            ariaLabel="Progres bank kosakata"
            trackClassName="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-2.5 overflow-hidden"
            fillClassName="bg-emerald-600 h-2.5 w-full rounded-full"
          />
          <div className="text-[11px] text-stone-500 dark:text-stone-400 font-mono">
            {progress.masteredVocab.length} dari {vocabList.length} kata hafal
          </div>
        </div>
        </ScrollReveal>

        {/* Grammar Progress */}
        <ScrollReveal staggerIndex={2} staggerMs={75}>
        <div className="h-full p-6 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-3 card-hover-effect">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-stone-700 dark:text-stone-200">Pola Tata Bahasa (Bunpou)</span>
            <span className="text-blue-600 dark:text-blue-400 font-mono">{grammarPct}%</span>
          </div>
          <ScaleProgressBar
            value={grammarPct}
            max={100}
            ariaLabel="Progres pola tata bahasa"
            trackClassName="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-2.5 overflow-hidden"
            fillClassName="bg-blue-600 h-2.5 w-full rounded-full"
          />
          <div className="text-[11px] text-stone-500 dark:text-stone-400 font-mono">
            {progress.completedGrammar.length} dari {grammarList.length} pola dipahami
          </div>
        </div>
        </ScrollReveal>
      </div>

      {/* Exam Simulation History */}
      <ScrollReveal staggerIndex={3} staggerMs={75}>
      <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-4 sm:p-6 border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-[#C8102E] shrink-0" />
            <h2 className="text-base font-bold text-stone-900 dark:text-white">
              Riwayat Skor Simulasi Ujian JLPT
            </h2>
          </div>
          <span className="text-xs text-stone-400 font-mono">
            {progress.jlptTestHistory.length} kali tes
          </span>
        </div>

        {progress.jlptTestHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[440px]">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-700 text-stone-400 font-mono">
                  <th className="py-2.5 pr-3 font-medium whitespace-nowrap">Tanggal</th>
                  <th className="py-2.5 px-2 font-medium whitespace-nowrap">Tingkat Ujian</th>
                  <th className="py-2.5 px-2 font-medium whitespace-nowrap">Skor Soal</th>
                  <th className="py-2.5 px-2 font-medium whitespace-nowrap">Persentase</th>
                  <th className="py-2.5 pl-2 font-medium text-right whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {progress.jlptTestHistory.map((test) => (
                  <tr key={test.id} className="hover:bg-stone-50/70 dark:hover:bg-[#18233C]/60 transition-colors">
                    <td className="py-3 pr-3 font-mono text-stone-600 dark:text-stone-300 whitespace-nowrap">{test.date}</td>
                    <td className="py-3 px-2 font-semibold text-stone-900 dark:text-white whitespace-nowrap">JLPT {test.level}</td>
                    <td className="py-3 px-2 font-mono text-stone-800 dark:text-stone-200 whitespace-nowrap">
                      {test.score} / {test.total}
                    </td>
                    <td className="py-3 px-2 font-mono font-bold text-stone-900 dark:text-white whitespace-nowrap">
                      {test.percentage}%
                    </td>
                    <td className="py-3 pl-2 text-right whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          test.percentage >= 70
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {test.percentage >= 70 ? 'LULUS' : 'REMEDIAL'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-[#18233C] rounded-xl card-hover-effect">
            Belum ada riwayat simulasi ujian. Buka menu Latihan JLPT untuk mulai tes pertama Anda.
          </div>
        )}
      </div>
      </ScrollReveal>
    </div>
  );
};
