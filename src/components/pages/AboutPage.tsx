/**
 * About Page Component
 * Overview of Kanji Michi (漢字道) — Japanese Learning Platform
 * Designed for Indonesian learners mastering Japanese from basics through JLPT N3 and living/working in Japan.
 */

import React from 'react';
import { PageId } from '../../types';
import {
  GraduationCap,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  Heart,
  Globe2,
  Compass,
  ArrowRight,
  ShieldCheck,
  Languages,
  Headphones,
} from 'lucide-react';
import logoImg from '../../assets/logo.png';
import { ScrollReveal } from '../common/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenDailyRoutine: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenDailyRoutine }) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Hero Banner */}
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0F1D38] via-[#142344] to-[#0A1224] text-white p-6 sm:p-10 shadow-sm border border-stone-200/20">
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#C8102E] text-white uppercase tracking-wider">
                Tentang Kanji Michi
              </span>
              <span className="text-xs text-stone-300 font-mono">v1.2.0 · Platform Terintegrasi</span>
            </div>

            <div className="flex items-center gap-3.5">
              <img
                src={logoImg}
                alt="Kanji Michi Official Logo"
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover border border-white/25 shadow-lg hover:scale-105 transition-transform duration-300 shrink-0"
              />
              <div>
                <div className="text-lg sm:text-xl font-extrabold tracking-wide text-white">KANJI MICHI</div>
                <div className="font-jp text-xs sm:text-sm text-amber-200/90 font-semibold">漢字の道 · Jalan Penguasaan Kanji</div>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Belajar Bahasa Jepang Bertahap Menuju Jepang.
            </h1>

            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              <strong>Kanji Michi (漢字道)</strong> adalah platform pembelajaran bahasa Jepang terstruktur
              yang didesain khusus untuk pembelajar Indonesia: mulai dari aksara dasar (Hiragana &amp; Katakana),
              tata bahasa bertahap N5–N3, modul percakapan praktis <strong>Situasi Nyata</strong>, hingga
              kesiapan kerja di Jepang (Tokutei Ginou / Kaigo) dan simulasi ujian JLPT N5, N4, dan N3.
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A00C24] hover:scale-105 active:scale-95 rounded-xl shadow-md transition-all duration-300 ease-out"
              >
                <Compass size={16} />
                <span>Jelajahi Dashboard</span>
              </button>
              <button
                type="button"
                onClick={onOpenDailyRoutine}
                className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-200 bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 rounded-xl transition-all duration-300 ease-out"
              >
                <Sparkles size={16} />
                <span>Mulai Rutinitas Harian</span>
              </button>
            </div>
          </div>

          {/* Decorative background watermark */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 pointer-events-none hidden md:flex items-center justify-end pr-8">
            <img src={logoImg} alt="Watermark" className="h-52 w-52 rounded-3xl object-cover shadow-xl" />
          </div>
        </div>
      </ScrollReveal>

      {/* 3 Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ScrollReveal staggerIndex={0}>
          <div className="p-5 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-2.5 card-hover-effect h-full">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-transform duration-300 ease-out hover:scale-110">
              <GraduationCap size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-white">Belajar Lewat Situasi Nyata</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Menggabungkan penguasaan tata bahasa bertahap dengan latihan dialog kehidupan sehari-hari di Jepang yang natural dan kontekstual.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal staggerIndex={1}>
          <div className="p-5 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-2.5 card-hover-effect h-full">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center transition-transform duration-300 ease-out hover:scale-110">
              <Languages size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-white">Audio & Kanvas Goresan</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Audio penutur asli bahasa Jepang (ja-JP) untuk Onyomi & Kunyomi, kanvas tulis bergaris Tian Zi Ge (田字格), dan perekam suara mikrofon.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal staggerIndex={2}>
          <div className="p-5 bg-white dark:bg-[#131B2E] rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-2.5 card-hover-effect h-full">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center transition-transform duration-300 ease-out hover:scale-110">
              <Award size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-white">Simulasi JLPT N5–N3 & SRS</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Bank soal ujian resmi dengan batasan waktu, ulasan pembahasan mendalam, serta flashcards Spaced Repetition (SRS).
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Feature Matrix & Guide */}
      <ScrollReveal staggerIndex={1}>
        <div className="bg-white dark:bg-[#131B2E] rounded-2xl p-6 border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[#C8102E]" />
            <span>Fitur-Fitur Utama Kanji Michi</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700/80 card-hover-effect">
              <strong className="text-stone-900 dark:text-white block font-semibold mb-1">
                ✓ Hiragana & Katakana Interaktif
              </strong>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Lengkap 46 huruf gojuon, dakuten, aturan konsonan rangkap (sokuon), vokal panjang, dan pembeda visual huruf mirip (シ/ツ, ソ/ン).
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700/80 card-hover-effect">
              <strong className="text-stone-900 dark:text-white block font-semibold mb-1">
                ✓ 1.020+ Bank Kosakata Praktis
              </strong>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Terbagi dalam domain kehidupan, stasiun kereta, perbelanjaan, kantor bisnis, hingga istilah khusus caregiver lansia (Kaigo).
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700/80 card-hover-effect">
              <strong className="text-stone-900 dark:text-white block font-semibold mb-1">
                ✓ 600 Kanji N5, N4, N3 Terverifikasi
              </strong>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                200 karakter per level lengkap dengan audio Onyomi, Kunyomi, kosakata, & kalimat yang senada, plus kanvas latihan urutan goresan.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 dark:bg-[#18233C] rounded-xl border border-stone-200 dark:border-stone-700/80 card-hover-effect">
              <strong className="text-stone-900 dark:text-white block font-semibold mb-1">
                ✓ Latihan Shadowing & Bicara (Speaking)
              </strong>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Kontrol kecepatan audio 0.5x, 0.75x, 1.0x, rekam suara via mikrofon, serta Speech Recognition untuk melatih pelafalan asli.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Developer & Dedication Notice */}
      <ScrollReveal staggerIndex={2}>
        <div className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#18233C]/60 border border-stone-200 dark:border-stone-700 text-xs text-stone-600 dark:text-stone-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-bold text-stone-900 dark:text-white flex items-center gap-1.5">
              <Heart size={14} className="text-[#C8102E] fill-[#C8102E]" />
              <span>Didedikasikan untuk Pembelajar Bahasa Jepang di Indonesia</span>
            </div>
            <p className="leading-relaxed">
              Dirancang dengan metodologi bertahap agar siapa pun dapat menguasai bahasa Jepang secara mandiri, efisien, dan percaya diri.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="px-4 py-2 text-xs font-semibold text-stone-800 dark:text-white bg-white dark:bg-stone-700 hover:bg-stone-100 dark:hover:bg-stone-600 hover:scale-105 active:scale-95 rounded-xl border border-stone-200 dark:border-stone-600 shrink-0 transition-all duration-300 ease-out shadow-xs"
          >
            Buka Pengaturan →
          </button>
        </div>
      </ScrollReveal>
    </div>
  );
};
