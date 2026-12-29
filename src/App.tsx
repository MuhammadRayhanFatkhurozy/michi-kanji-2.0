/**
 * Kanji Michi (漢字道) — Japanese Learning Platform
 * Learn Japanese. Step by Step.
 * Designed for Indonesian speakers mastering Japanese through JLPT N3 and workplace readiness.
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageId, PracticeResumeRequest, StudyModuleId, UserProgress } from './types';
import {
  storageService,
  AppSettings,
  normalizeProgress,
  hasPendingCloudSync,
  clearPendingCloudSync,
} from './services/storageService';
import { getLocalDateKey } from './utils/activityHistory';
import { KANJI_DATA } from './data/kanjiData';
import { VOCABULARY_DATA } from './data/vocabularyData';
import { GRAMMAR_DATA } from './data/grammarData';
import { SITUASI_DATA } from './data/situasiData';

import { Sidebar } from './components/common/Sidebar';
import { DailyRoutineModal } from './components/common/DailyRoutineModal';
import { QuickSessionModal } from './components/common/QuickSessionModal';
import { OnboardingModal } from './components/common/OnboardingModal';
import {
  OnboardingPreferences,
  getOnboardingPrefs,
  isOnboardingDone,
} from './utils/onboarding';
import { DraggableFloatingAiButton } from './components/common/DraggableFloatingAiButton';
import { SakuraWind } from './components/SakuraWind';

import { DashboardPage } from './components/pages/DashboardPage';
import { HiraganaPage } from './components/pages/HiraganaPage';
import { KatakanaPage } from './components/pages/KatakanaPage';
import { KanjiPage } from './components/pages/KanjiPage';
import { VocabularyPage } from './components/pages/VocabularyPage';
import { GrammarPage } from './components/pages/GrammarPage';
import { SituasiPage } from './components/pages/SituasiPage';
import { ListeningPage } from './components/pages/ListeningPage';
import { SpeakingPage } from './components/pages/SpeakingPage';
import { JlptPracticePage } from './components/pages/JlptPracticePage';
import { FlashcardsPage } from './components/pages/FlashcardsPage';
import { ProgressPage } from './components/pages/ProgressPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { AboutPage } from './components/pages/AboutPage';
import { MenuHubPage } from './components/pages/MenuHubPage';
import {
  BELAJAR_PAGE_IDS,
  PRAKTIK_PAGE_IDS,
  PROFIL_PAGE_IDS,
} from './config/menuItems';

import {
  Home,
  BookOpen,
  Sparkles,
  ChartNoAxesCombined,
  UserRound,
  Bell,
  LogIn,
  LogOut,
  CloudCheck,
  Settings,
  Info,
  Layers,
  Loader2,
} from 'lucide-react';
import { User, onAuthStateChanged } from 'firebase/auth';
import {
  auth,
  signInWithGoogle,
  signOutUser,
  migrateOrMergeProgress,
  mergeUserProgress,
  subscribeToRemoteProgress,
} from './services/firebase';
import { PWAInstallButton } from './components/common/PWAInstallButton';
import logoImg from './assets/logo.png';

interface NavigationBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenDailyRoutine: () => void;
  progress: UserProgress;
  userName: string;
  user: User | null;
  isAuthLoading: boolean;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentPage,
  onNavigate,
  onOpenDailyRoutine,
  progress,
  userName,
  user,
  isAuthLoading,
}) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setIsNotifOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogin = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
      setIsProfileOpen(false);
    } catch (err: any) {
      setAuthError(err?.message || 'Gagal masuk dengan Google.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    setIsProfileOpen(false);
    try {
      await signOutUser();
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  };

  // Compute live notifications from progress & SRS flashcards
  const vocabToday = progress.dailyTodayStats?.vocabLearned || 0;
  const vocabGoal = progress.dailyGoal?.vocabTarget || 10;
  const minutesToday = progress.dailyTodayStats?.minutesSpent || 0;
  const minutesGoal = progress.dailyGoal?.studyMinutesTarget || 30;
  const todayStr = getLocalDateKey(new Date());
  const dueFlashcards = storageService
    .getFlashcards()
    .filter((c) => c.nextReviewDate <= todayStr || c.status === 'new').length;
  const hasUnreadReminder = vocabToday < vocabGoal || minutesToday < minutesGoal || dueFlashcards > 0;

  const avatarInitial =
    user?.displayName?.trim().charAt(0).toUpperCase() ||
    (userName && userName !== 'Pembelajar Bahasa Jepang'
      ? userName.trim().charAt(0).toUpperCase()
      : 'M');

  const desktopLinks: { label: string; target: PageId; isActive: boolean }[] = [
    { label: 'Beranda', target: 'dashboard', isActive: currentPage === 'dashboard' },
    { label: 'Belajar', target: 'belajar', isActive: BELAJAR_PAGE_IDS.includes(currentPage) },
    { label: 'Praktik', target: 'praktik', isActive: PRAKTIK_PAGE_IDS.includes(currentPage) },
    { label: 'Progres', target: 'progress', isActive: currentPage === 'progress' },
    { label: 'Profil', target: 'settings', isActive: PROFIL_PAGE_IDS.includes(currentPage) },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A162D]/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Kanji Michi Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2.5 text-left group min-w-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] rounded-xl"
          >
            <img
              src={logoImg}
              alt="Kanji Michi Logo"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-cover border border-white/15 shadow-sm transition-transform group-hover:scale-105 shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[14px] sm:text-[15px] font-semibold text-[#F4F1EB] block leading-tight truncate">
                Kanji Michi{' '}
                <span className="font-jp text-[12px] sm:text-[13px] text-[#D5103B] font-semibold">
                  漢字道
                </span>
              </span>
              <span className="block text-[10.5px] sm:text-[11px] text-[#9AAAC5] leading-tight truncate">
                Belajar Bahasa Jepang
              </span>
            </div>
          </button>
        </div>

        {/* Center: Clean Single-Line Desktop Navigation (>= 768px) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium"
        >
          {desktopLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link.target)}
              aria-current={link.isActive ? 'page' : undefined}
              className={`relative min-h-[44px] px-1 flex items-center whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] rounded-lg ${
                link.isActive
                  ? 'text-[#F4F1EB] font-semibold'
                  : 'text-[#9AAAC5] hover:text-[#F4F1EB]'
              }`}
            >
              {link.label}
              {link.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-[#D5103B]"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right: Notification Bell + User Profile Avatar */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setIsNotifOpen((prev) => !prev);
                setIsProfileOpen(false);
              }}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#F4F1EB] hover:bg-white/[0.08] hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5103B] motion-reduce:transition-none"
              aria-label="Notifikasi belajar"
              title="Pengingat & Target Hari Ini"
            >
              <Bell size={20} strokeWidth={1.9} />
              {hasUnreadReminder && (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#D5103B] ring-2 ring-[#0A162D]"
                />
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-[#142443] border border-[#243963] text-[#F4F1EB] rounded-2xl shadow-2xl p-3.5 space-y-3 z-50 animate-modal-pop origin-top-right motion-reduce:animate-none">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-semibold text-[#F4F1EB]">
                    Pengingat Hari Ini
                  </span>
                  <span className="text-[11px] font-mono text-[#F3D8A1] tabular-nums">
                    Streak {progress.streakDays} Hari
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#101E3A] border border-white/[0.07] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[#9AAAC5]">Target Kosakata</span>
                      <span className="font-mono font-semibold tabular-nums text-[#F4F1EB]">
                        {vocabToday} / {vocabGoal}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#9AAAC5]">Waktu Belajar</span>
                      <span className="font-mono font-semibold tabular-nums text-[#F4F1EB]">
                        {minutesToday} / {minutesGoal} mnt
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      onOpenDailyRoutine();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#D5103B] hover:bg-[#BC0E34] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Buka Rutinitas Harian
                  </button>

                  {dueFlashcards > 0 && (
                    <button
                      type="button"
                      onClick={() => handleNavClick('flashcards')}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#101E3A] hover:bg-[#192D55] border border-white/[0.08] text-xs transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5 text-[#F18BAE]">
                        <Layers size={14} />
                        <span>Flashcard SRS Siap</span>
                      </span>
                      <span className="font-mono font-semibold text-[#F4F1EB] tabular-nums">
                        {dueFlashcards} kartu
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setIsProfileOpen((prev) => !prev);
                setIsNotifOpen(false);
              }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#4B3F9E] hover:bg-[#594BB8] border border-white/15 text-[#F4F1EB] font-semibold text-sm flex items-center justify-center overflow-hidden shadow-sm hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F18BAE] motion-reduce:transition-none"
              aria-label="Menu Profil & Akun"
              title={user ? user.displayName || 'Akun Google' : 'Profil & Akun'}
            >
              {isAuthLoading ? (
                <Loader2 size={15} className="animate-spin text-[#F4F1EB]" />
              ) : user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Profil Pengguna'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{avatarInitial}</span>
              )}
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-[#142443] border border-[#243963] text-[#F4F1EB] rounded-2xl shadow-2xl p-3.5 space-y-3 z-50 animate-modal-pop origin-top-right motion-reduce:animate-none">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 pb-2.5 border-b border-white/10">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || ''}
                          className="w-10 h-10 rounded-full object-cover border border-emerald-400/70 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#4B3F9E] text-white flex items-center justify-center font-bold shrink-0">
                          {avatarInitial}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#F4F1EB] truncate">
                          {user.displayName || 'Pengguna Kanji Michi'}
                        </div>
                        <div className="text-[11px] font-mono text-[#9AAAC5] truncate">
                          {user.email}
                        </div>
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-[11px] text-emerald-300 flex items-center gap-1.5">
                      <CloudCheck size={14} className="shrink-0" />
                      <span>Sinkronisasi Cloud Firestore aktif</span>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2 pb-2.5 border-b border-white/10">
                    <div className="text-xs font-semibold text-[#F4F1EB]">
                      Mode Tamu ({progress.userLevel})
                    </div>
                    <p className="text-[11px] text-[#9AAAC5] leading-relaxed">
                      Masuk dengan Google agar progres kanji dan streak tersimpan di cloud.
                    </p>
                    <button
                      type="button"
                      onClick={handleLogin}
                      disabled={isSigningIn}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white text-[#081329] hover:bg-stone-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isSigningIn ? (
                        <Loader2 size={14} className="animate-spin text-[#D5103B]" />
                      ) : (
                        <LogIn size={14} />
                      )}
                      <span>{isSigningIn ? 'Menghubungkan...' : 'Masuk dengan Google'}</span>
                    </button>
                    {authError && (
                      <p className="text-[11px] text-rose-300 break-words">{authError}</p>
                    )}
                  </div>
                )}

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick('settings')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#F4F1EB] hover:bg-white/[0.08] transition-colors text-left cursor-pointer"
                  >
                    <Settings size={14} className="text-[#9AAAC5]" />
                    <span>Pengaturan & Preferensi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('about')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#F4F1EB] hover:bg-white/[0.08] transition-colors text-left cursor-pointer"
                  >
                    <Info size={14} className="text-[#9AAAC5]" />
                    <span>Tentang Kanji Michi</span>
                  </button>
                  <PWAInstallButton variant="full" />
                  {user && (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-colors text-left cursor-pointer"
                    >
                      <LogOut size={14} />
                      <span>Keluar Akun</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

interface BottomNavBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentPage, onNavigate }) => {
  const navItems: {
    id: string;
    label: string;
    target: PageId;
    isActive: boolean;
    icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  }[] = [
    {
      id: 'beranda',
      label: 'Beranda',
      target: 'dashboard',
      isActive: currentPage === 'dashboard',
      icon: Home,
    },
    {
      id: 'belajar',
      label: 'Belajar',
      target: 'belajar',
      isActive: BELAJAR_PAGE_IDS.includes(currentPage),
      icon: BookOpen,
    },
    {
      id: 'praktik',
      label: 'Praktik',
      target: 'praktik',
      isActive: PRAKTIK_PAGE_IDS.includes(currentPage),
      icon: Sparkles,
    },
    {
      id: 'progres',
      label: 'Progres',
      target: 'progress',
      isActive: currentPage === 'progress',
      icon: ChartNoAxesCombined,
    },
    {
      id: 'profil',
      label: 'Profil',
      target: 'settings',
      isActive: PROFIL_PAGE_IDS.includes(currentPage),
      icon: UserRound,
    },
  ];

  return (
    <nav
      aria-label="Navigasi Bawah"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#0A162D]/95 backdrop-blur-md border-t border-white/[0.08] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.target)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] min-w-[44px] transition-all duration-300 ease-out active:scale-95 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D5103B] motion-reduce:transition-none ${
                item.isActive
                  ? 'text-[#EF233C]'
                  : 'text-[#9AAAC5] hover:text-[#F4F1EB]'
              }`}
            >
              {/* Top Red Active Indicator Bar */}
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-b-full bg-[#D5103B]"
                />
              )}
              <Icon
                size={20}
                strokeWidth={item.isActive ? 2.2 : 1.8}
                className="shrink-0"
              />
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  item.isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const VALID_PAGES: PageId[] = [
  'dashboard',
  'belajar',
  'praktik',
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'situasi',
  'listening',
  'speaking',
  'jlpt',
  'flashcards',
  'progress',
  'settings',
  'about',
];

function parsePageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'dashboard';
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (rawHash === 'lessons') {
    return 'situasi';
  }
  if (VALID_PAGES.includes(rawHash as PageId)) {
    return rawHash as PageId;
  }
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (rawPath === 'lessons') {
    return 'situasi';
  }
  if (VALID_PAGES.includes(rawPath as PageId)) {
    return rawPath as PageId;
  }
  return 'dashboard';
}

const STUDY_MODULE_IDS: StudyModuleId[] = [
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'situasi',
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parsePageFromLocation());
  const [progress, setProgress] = useState<UserProgress>(() => storageService.getProgress());
  const [settings, setSettings] = useState<AppSettings>(() => storageService.getSettings());
  const [isDailyRoutineOpen, setIsDailyRoutineOpen] = useState<boolean>(false);
  const [isQuickSessionOpen, setIsQuickSessionOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(() => !isOnboardingDone());
  const [onboardingPrefs, setOnboardingPrefs] = useState<OnboardingPreferences | null>(() =>
    getOnboardingPrefs()
  );
  const [practiceResumeRequest, setPracticeResumeRequest] =
    useState<PracticeResumeRequest | null>(null);

  const navigateToPage = (page: PageId, resumeReq: PracticeResumeRequest | null = null) => {
    setPracticeResumeRequest(resumeReq);
    setCurrentPage(page);
    if (STUDY_MODULE_IDS.includes(page as StudyModuleId)) {
      const updated = storageService.recordStudyModuleVisit(page as StudyModuleId);
      setProgress(updated);
    }
    if (typeof window !== 'undefined') {
      const targetUrl = page === 'dashboard' ? window.location.pathname || '/' : `#${page}`;
      const currentHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const alreadyAtTarget =
        (page === 'dashboard' && !currentHash) || currentHash === page;
      if (!alreadyAtTarget) {
        window.history.pushState({ page }, '', targetUrl);
      }
    }
  };

  useEffect(() => {
    const syncFromBrowser = () => {
      const next = parsePageFromLocation();
      setPracticeResumeRequest(null);
      setCurrentPage(next);
      if (window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() === 'lessons') {
        window.history.replaceState({ page: 'situasi' }, '', '#situasi');
      }
    };
    if (typeof window !== 'undefined' && window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() === 'lessons') {
      window.history.replaceState({ page: 'situasi' }, '', '#situasi');
    }
    window.addEventListener('popstate', syncFromBrowser);
    window.addEventListener('hashchange', syncFromBrowser);
    return () => {
      window.removeEventListener('popstate', syncFromBrowser);
      window.removeEventListener('hashchange', syncFromBrowser);
    };
  }, []);

  // Firebase Authentication & User State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  // Monitor Firebase Authentication and sync cloud progress
  useEffect(() => {
    let unsubscribeRemote: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);

      if (currentUser) {
        try {
          // Preserve local guest/offline progress by merging with cloud
          const currentLocal = storageService.getProgress();
          const { progress: merged } = await migrateOrMergeProgress(currentUser, currentLocal);
          const normalizedMerged = normalizeProgress(merged);
          setProgress(normalizedMerged);
          storageService.saveProgress(normalizedMerged, { skipCloudSync: true });
          clearPendingCloudSync();

          // Real-time bidirectional listener for multi-device sync without overwriting offline queue
          unsubscribeRemote = subscribeToRemoteProgress(currentUser.uid, (remoteProgress) => {
            if (hasPendingCloudSync()) {
              const mergedOffline = normalizeProgress(
                mergeUserProgress(storageService.getProgress(), remoteProgress)
              );
              setProgress(mergedOffline);
              storageService.saveProgress(mergedOffline);
            } else {
              const normalizedRemote = normalizeProgress(remoteProgress);
              setProgress(normalizedRemote);
              storageService.saveProgress(normalizedRemote, { skipCloudSync: true });
            }
          });
        } catch (err) {
          console.warn('Cloud sync error on auth change:', err);
        }
      } else {
        if (unsubscribeRemote) {
          unsubscribeRemote();
          unsubscribeRemote = null;
        }
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeRemote) unsubscribeRemote();
    };
  }, []);

  // Re-normalize on midnight rollover & flush pending offline sync on reconnect/visibility change
  useEffect(() => {
    const syncLifecycle = () => {
      setProgress(storageService.getProgress());
      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        void storageService.flushPendingCloudSync();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncLifecycle();
      } else {
        void storageService.flushPendingCloudSync();
      }
    };

    window.addEventListener('online', syncLifecycle);
    window.addEventListener('pagehide', syncLifecycle);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('online', syncLifecycle);
      window.removeEventListener('pagehide', syncLifecycle);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Dark Mode state with localStorage persistence (defaults to Dark Navy theme)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kanjimichi_dark_mode');
      if (saved !== null) {
        return saved === 'true';
      }
      return true;
    }
    return true;
  });

  // Sync dark class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('kanjimichi_dark_mode', String(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    if (STUDY_MODULE_IDS.includes(currentPage as StudyModuleId)) {
      const updated = storageService.recordStudyModuleVisit(currentPage as StudyModuleId);
      setProgress(updated);
    } else {
      setProgress(storageService.getProgress());
    }
    // Scroll to top on navigation (Belajar roadmap handles scrolling to active node when needed)
    if (currentPage !== 'belajar') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPage]);

  // Active Real-time Study Tracker:
  // Automatically tracks study minutes while user is on the site
  useEffect(() => {
    // Initial 1-minute boost upon opening the app
    const initialTimer = setTimeout(() => {
      const updated = storageService.incrementStudyMinutes(1);
      setProgress(updated);
    }, 15000); // 15 seconds after opening

    // Then increment every 60 seconds of active learning
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        const updated = storageService.incrementStudyMinutes(1);
        setProgress(updated);
      }
    }, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const handleResetProgress = () => {
    storageService.resetAllProgress();
    const freshProgress = storageService.getProgress();
    storageService.saveProgress(freshProgress);
    setProgress(freshProgress);
    navigateToPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#081329] text-[#1E293B] dark:text-[#F4F1EB] flex flex-col font-sans transition-colors duration-200">
      {/* Top Header Navigation Bar */}
      <NavigationBar
        currentPage={currentPage}
        onNavigate={navigateToPage}
        onOpenDailyRoutine={() => setIsDailyRoutineOpen(true)}
        progress={progress}
        userName={settings.userName}
        user={user}
        isAuthLoading={isAuthLoading}
      />

      {/* Main Layout: Desktop Persistent Sidebar (>= 768px) + Content Viewport */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Desktop Sidebar */}
        <Sidebar
          currentPage={currentPage}
          onNavigate={navigateToPage}
          progress={progress}
          totalCounts={{
            kanji: KANJI_DATA.length,
            vocab: VOCABULARY_DATA.length,
            grammar: GRAMMAR_DATA.length,
            situasi: SITUASI_DATA.length,
          }}
        />

        {/* Viewport Content Area with bottom clearance above mobile bottom navigation */}
        <main
          className="flex-1 min-w-0 px-3.5 pt-4 pb-24 md:p-6 lg:p-8 md:pb-10 overflow-x-hidden animate-page-fade motion-reduce:animate-none"
          key={currentPage}
        >
          {currentPage === 'dashboard' && (
            <DashboardPage
              progress={progress}
              onNavigate={navigateToPage}
              onOpenDailyRoutine={() => setIsDailyRoutineOpen(true)}
              onOpenQuickSession={() => setIsQuickSessionOpen(true)}
              onboardingPrefs={onboardingPrefs}
              vocabList={VOCABULARY_DATA}
              kanjiList={KANJI_DATA}
              grammarList={GRAMMAR_DATA}
              situasiList={SITUASI_DATA}
            />
          )}

          {(currentPage === 'belajar' || currentPage === 'praktik') && (
            <MenuHubPage
              key={currentPage}
              mode={currentPage}
              onNavigate={(page) => navigateToPage(page)}
              onResumePractice={(item) =>
                navigateToPage(item.pageId, {
                  requestId: Date.now(),
                  type: item.type,
                  resumeMeta: item.resumeMeta,
                })
              }
              progress={progress}
              onProgressUpdated={setProgress}
              totalCounts={{
                kanji: KANJI_DATA.length,
                vocab: VOCABULARY_DATA.length,
                grammar: GRAMMAR_DATA.length,
                situasi: SITUASI_DATA.length,
              }}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              onNavigate={navigateToPage}
              onOpenDailyRoutine={() => setIsDailyRoutineOpen(true)}
            />
          )}

          {currentPage === 'hiragana' && (
            <HiraganaPage
              onNavigateToKatakana={() => navigateToPage('katakana')}
              onProgressUpdated={setProgress}
            />
          )}

          {currentPage === 'katakana' && (
            <KatakanaPage
              onNavigateToHiragana={() => navigateToPage('hiragana')}
              onProgressUpdated={setProgress}
            />
          )}

          {currentPage === 'kanji' && (
            <KanjiPage
              kanjiList={KANJI_DATA}
              progress={progress}
              onProgressUpdated={setProgress}
              showRomajiDefault={settings.showRomaji}
            />
          )}

          {currentPage === 'vocabulary' && (
            <VocabularyPage
              vocabList={VOCABULARY_DATA}
              progress={progress}
              onProgressUpdated={setProgress}
              showRomajiDefault={settings.showRomaji}
            />
          )}

          {currentPage === 'grammar' && (
            <GrammarPage
              grammarList={GRAMMAR_DATA}
              progress={progress}
              onProgressUpdated={setProgress}
              showRomajiDefault={settings.showRomaji}
            />
          )}

          {currentPage === 'situasi' && (
            <SituasiPage
              situasiList={SITUASI_DATA}
              progress={progress}
              onProgressUpdated={setProgress}
              onNavigate={navigateToPage}
              showRomajiDefault={settings.showRomaji}
              showFuriganaDefault={settings.showFurigana}
              resumeRequest={practiceResumeRequest}
            />
          )}

          {currentPage === 'listening' && (
            <ListeningPage
              onProgressUpdated={setProgress}
              resumeRequest={practiceResumeRequest}
            />
          )}

          {currentPage === 'speaking' && (
            <SpeakingPage
              onProgressUpdated={setProgress}
              resumeRequest={practiceResumeRequest}
            />
          )}

          {currentPage === 'jlpt' && (
            <JlptPracticePage
              progress={progress}
              onProgressUpdated={setProgress}
              resumeRequest={practiceResumeRequest}
            />
          )}

          {currentPage === 'flashcards' && (
            <FlashcardsPage onProgressUpdated={setProgress} />
          )}

          {currentPage === 'progress' && (
            <ProgressPage
              progress={progress}
              kanjiList={KANJI_DATA}
              vocabList={VOCABULARY_DATA}
              grammarList={GRAMMAR_DATA}
              totalSituasiCount={SITUASI_DATA.length}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage
              settings={settings}
              onSettingsUpdated={setSettings}
              onResetProgress={handleResetProgress}
              user={user}
              isDarkMode={isDarkMode}
              onToggleDarkMode={toggleDarkMode}
              onNavigateAbout={() => navigateToPage('about')}
            />
          )}
        </main>
      </div>

      {/* Sakura Wind Transition Overlay */}
      <SakuraWind currentPage={currentPage} />

      {/* Fixed Mobile Bottom Navigation Bar */}
      <BottomNavBar currentPage={currentPage} onNavigate={navigateToPage} />

      {/* Daily Study Routine Modal */}
      <DailyRoutineModal
        isOpen={isDailyRoutineOpen}
        onClose={() => setIsDailyRoutineOpen(false)}
        progress={progress}
        onProgressUpdated={setProgress}
        vocabList={VOCABULARY_DATA}
        kanjiList={KANJI_DATA}
        grammarList={GRAMMAR_DATA}
      />

      {/* Quick Session ("Sesi 3 Menit") Modal */}
      <QuickSessionModal
        isOpen={isQuickSessionOpen}
        progress={progress}
        onClose={() => setIsQuickSessionOpen(false)}
        onProgressUpdated={setProgress}
      />

      {/* 2-Step Onboarding Modal (shown once when km_onboarding_done is absent) */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={(prefs) => {
          setOnboardingPrefs(prefs);
          setIsOnboardingOpen(false);
        }}
      />

      {/* Draggable Floating AI Sensei Mascot & Chat Panel */}
      <DraggableFloatingAiButton />
    </div>
  );
}
