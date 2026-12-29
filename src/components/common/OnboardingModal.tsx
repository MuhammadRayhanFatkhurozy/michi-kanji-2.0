/**
 * 2-Step Onboarding Modal for Kanji Michi
 * Shown once when `km_onboarding_done` is not set in localStorage.
 * Top-right "Lewati" button saves default N5 preferences and closes immediately.
 */

import React, { useState } from 'react';
import { JLPTLevel } from '../../types';
import {
  OnboardingGoal,
  OnboardingLevel,
  OnboardingPreferences,
  saveOnboardingPrefs,
  skipOnboarding,
} from '../../utils/onboarding';
import { ModalPortal } from './ModalPortal';
import {
  Sparkles,
  BookOpen,
  Compass,
  Briefcase,
  Award,
  Plane,
  ArrowRight,
  ArrowLeft,
  Check,
} from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (prefs: OnboardingPreferences) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedLevel, setSelectedLevel] = useState<OnboardingLevel>('kana_ready');
  const [selectedGoal, setSelectedGoal] = useState<OnboardingGoal>('jlpt');
  const [targetLevel, setTargetLevel] = useState<JLPTLevel>('N5');

  if (!isOpen) return null;

  const handleSkip = () => {
    const saved = skipOnboarding();
    onComplete(saved);
  };

  const handleSelectLevel = (lvl: OnboardingLevel) => {
    setSelectedLevel(lvl);
    if (lvl === 'N4') setTargetLevel('N4');
    else if (lvl === 'N3') setTargetLevel('N3');
    else setTargetLevel('N5');
  };

  const handleFinish = () => {
    const defaultFilterLevel: 'ALL' | JLPTLevel =
      selectedLevel === 'N4'
        ? 'N4'
        : selectedLevel === 'N3'
        ? 'N3'
        : 'N5';

    const saved = saveOnboardingPrefs({
      level: selectedLevel,
      goal: selectedGoal,
      targetLevel,
      defaultFilterLevel,
      completedAt: new Date().toISOString(),
    });
    onComplete(saved);
  };

  const levelOptions: {
    id: OnboardingLevel;
    title: string;
    desc: string;
    badge: string;
  }[] = [
    {
      id: 'beginner',
      title: 'Baru mulai dari nol',
      desc: 'Fokus awal ke pengenalan huruf Hiragana & bacaan dasar.',
      badge: 'Hiragana',
    },
    {
      id: 'kana_ready',
      title: 'Sudah hafal Hiragana / Katakana',
      desc: 'Langsung masuk ke Kanji N5 & Kosakata N5 inti.',
      badge: 'N5',
    },
    {
      id: 'N4',
      title: 'Siap lanjut JLPT N4',
      desc: 'Set filter materi default ke level N4.',
      badge: 'N4',
    },
    {
      id: 'N3',
      title: 'Siap lanjut JLPT N3',
      desc: 'Set filter materi default ke level N3.',
      badge: 'N3',
    },
  ];

  const goalOptions: {
    id: OnboardingGoal;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'jlpt',
      title: 'Lulus JLPT',
      desc: 'Atur target roadmap ke N5, N4, atau N3 secara terstruktur.',
      icon: <Award size={18} className="text-amber-500" />,
    },
    {
      id: 'work_kaigo',
      title: 'Kerja / Kaigo di Jepang',
      desc: 'Prioritaskan kosakata dunia kerja, keperawatan lansia, & kaiwa.',
      icon: <Briefcase size={18} className="text-sky-500" />,
    },
    {
      id: 'hobby_travel',
      title: 'Hobi / Wisata',
      desc: 'Prioritaskan Percakapan Harian & Situasi Nyata saat di Jepang.',
      icon: <Plane size={18} className="text-emerald-500" />,
    },
  ];

  return (
    <ModalPortal>
      <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
        <div className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#2B4370] text-stone-900 dark:text-[#F4F1EB] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 animate-modal-pop">
          {/* Top Bar: Step Indicator + Skip */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FDF2F4] dark:bg-[#D5103B]/20 text-[#C8102E] dark:text-[#F18BAE]">
                <Sparkles size={12} />
                <span>Langkah {step} dari 2</span>
              </span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[38px] px-3 text-xs font-medium text-stone-500 dark:text-[#9AAAC5] hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              Lewati
            </button>
          </div>

          {/* Progress Dots */}
          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-[#D5103B]" />
            <div
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                step === 2 ? 'bg-[#D5103B]' : 'bg-stone-200 dark:bg-[#243963]'
              }`}
            />
          </div>

          {step === 1 ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#0F1D38] dark:text-[#F4F1EB]">
                  <BookOpen size={20} className="text-[#D5103B]" />
                  <h2 className="text-lg sm:text-xl font-bold">
                    Level bahasamu saat ini?
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-[#9AAAC5]">
                  Kami akan menyesuaikan rekomendasi utama di Beranda dan filter awal materi untukmu.
                </p>
              </div>

              <div className="space-y-2.5">
                {levelOptions.map((opt) => {
                  const active = selectedLevel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectLevel(opt.id)}
                      className={`w-full min-h-[60px] p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FDF2F4] dark:bg-[#D5103B]/15 border-[#D5103B] ring-1 ring-[#D5103B]/30'
                          : 'bg-stone-50 dark:bg-[#101E3A] border-stone-200 dark:border-[#243963] hover:border-stone-300 dark:hover:border-[#395790]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#0F1D38] dark:text-[#F4F1EB]">
                            {opt.title}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#2B4370] text-[#C8102E] dark:text-[#F3D8A1]">
                            {opt.badge}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 dark:text-[#9AAAC5] mt-0.5">
                          {opt.desc}
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#D5103B] border-[#D5103B] text-white'
                            : 'border-stone-300 dark:border-[#3B568E]'
                        }`}
                      >
                        {active && <Check size={12} strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full min-h-[46px] py-2.5 px-5 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Lanjut ke Langkah 2</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#0F1D38] dark:text-[#F4F1EB]">
                  <Compass size={20} className="text-[#D5103B]" />
                  <h2 className="text-lg sm:text-xl font-bold">
                    Apa tujuan belajarmu?
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-[#9AAAC5]">
                  Pilih fokus utama agar kartu Belajar Hari Ini & Roadmap lebih relevan.
                </p>
              </div>

              <div className="space-y-2.5">
                {goalOptions.map((opt) => {
                  const active = selectedGoal === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedGoal(opt.id)}
                      className={`w-full min-h-[64px] p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FDF2F4] dark:bg-[#D5103B]/15 border-[#D5103B] ring-1 ring-[#D5103B]/30'
                          : 'bg-stone-50 dark:bg-[#101E3A] border-stone-200 dark:border-[#243963] hover:border-stone-300 dark:hover:border-[#395790]'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#142443] border border-stone-200 dark:border-[#243963] flex items-center justify-center shrink-0">
                        {opt.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#0F1D38] dark:text-[#F4F1EB]">
                          {opt.title}
                        </div>
                        <p className="text-xs text-stone-500 dark:text-[#9AAAC5] mt-0.5">
                          {opt.desc}
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#D5103B] border-[#D5103B] text-white'
                            : 'border-stone-300 dark:border-[#3B568E]'
                        }`}
                      >
                        {active && <Check size={12} strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Target JLPT selector when goal is JLPT */}
              {selectedGoal === 'jlpt' && (
                <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-[#101E3A] border border-stone-200 dark:border-[#243963] space-y-2">
                  <div className="text-xs font-semibold text-stone-700 dark:text-[#CBD5E1]">
                    Target Roadmap JLPT:
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['N5', 'N4', 'N3'] as JLPTLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setTargetLevel(lvl)}
                        className={`min-h-[40px] rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          targetLevel === lvl
                            ? 'bg-[#0F1D38] dark:bg-[#D5103B] text-white border-[#0F1D38] dark:border-[#D5103B]'
                            : 'bg-white dark:bg-[#142443] text-stone-700 dark:text-[#CBD5E1] border-stone-200 dark:border-[#2B4370]'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[46px] px-4 rounded-full bg-stone-100 dark:bg-[#182848] border border-stone-200 dark:border-[#2B4370] text-stone-700 dark:text-[#F4F1EB] font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft size={15} />
                  <span>Kembali</span>
                </button>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="flex-1 min-h-[46px] py-2.5 px-5 rounded-full bg-[#D5103B] hover:bg-[#BC0E34] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Mulai Belajar</span>
                  <Check size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};
