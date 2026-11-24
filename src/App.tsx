/**
 * Kanji Michi (漢字道) — Japanese Learning Platform
 * Learn Japanese. Step by Step.
 * Designed for Indonesian speakers mastering Japanese through JLPT N3 and workplace readiness.
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageId, UserProgress } from './types';
import { storageService, AppSettings } from './services/storageService';
import { KANJI_DATA } from './data/kanjiData';
import { VOCABULARY_DATA } from './data/vocabularyData';
import { GRAMMAR_DATA } from './data/grammarData';
import { LESSONS_DATA } from './data/lessonsData';

import { Sidebar } from './components/common/Sidebar';
import { DailyRoutineModal } from './components/common/DailyRoutineModal';
import { DraggableFloatingAiButton } from './components/common/DraggableFloatingAiButton';

import { DashboardPage } from './components/pages/DashboardPage';
import { HiraganaPage } from './components/pages/HiraganaPage';
import { KatakanaPage } from './components/pages/KatakanaPage';
import { KanjiPage } from './components/pages/KanjiPage';
import { VocabularyPage } from './components/pages/VocabularyPage';
import { GrammarPage } from './components/pages/GrammarPage';
import { LessonsPage } from './components/pages/LessonsPage';
import { ListeningPage } from './components/pages/ListeningPage';
import { SpeakingPage } from './components/pages/SpeakingPage';
import { JlptPracticePage } from './components/pages/JlptPracticePage';
import { FlashcardsPage } from './components/pages/FlashcardsPage';
import { ProgressPage } from './components/pages/ProgressPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { AboutPage } from './components/pages/AboutPage';

import {
  Home,
  Info,
  Settings,
  Menu,
  X,
  Flame,
  ChevronDown,
  BookA,
  BookOpen,
  Library,
  Award,
  Clock,
  MoreVertical,
} from 'lucide-react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, migrateOrMergeProgress, subscribeToRemoteProgress } from './services/firebase';
import { AuthWidget } from './components/common/AuthWidget';
import { PWAInstallButton } from './components/common/PWAInstallButton';
import logoImg from './assets/logo.png';

/**
 * Responsive Navigation Bar Component with Home, About, Settings links,
 * quick curriculum dropdown, and Google Account Login.
 */
interface NavigationBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  streakDays: number;
  todayMinutes: number;
  user: User | null;
  isAuthLoading: boolean;
  onToggleMobileSidebar: () => void;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentPage,
  onNavigate,
  streakDays,
  todayMinutes,
  user,
  isAuthLoading,
  onToggleMobileSidebar,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModulesDropdownOpen, setIsModulesDropdownOpen] = useState(false);
  const modulesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modulesDropdownRef.current && !modulesDropdownRef.current.contains(event.target as Node)) {
        setIsModulesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on navigation
  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setIsModulesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#131B2E]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Brand Section */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-1.5 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 shrink-0"
            aria-label="Buka menu modul"
            title="Menu Modul"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2 sm:gap-2.5 text-left group min-w-0"
          >
            <img
              src={logoImg}
              alt="Kanji Michi Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl object-cover border border-stone-200/80 dark:border-stone-700/80 shadow-2xs transition-transform group-hover:scale-105 shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[13px] sm:text-sm font-bold tracking-tight text-[#0F1D38] dark:text-white block leading-tight truncate">
                Kanji Michi <span className="font-jp text-[11px] sm:text-xs text-[#C8102E] font-semibold">漢字道</span>
              </span>
              <span className="hidden sm:block text-[10px] text-stone-400 dark:text-stone-400 leading-tight font-normal">
                Belajar Bahasa Jepang Bertahap
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links: Home, About, Settings + Quick Modules Dropdown */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium">
          {/* Home Link */}
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              currentPage === 'dashboard'
                ? 'bg-[#FDF2F4] dark:bg-[#C8102E]/15 text-[#C8102E] dark:text-[#FB7185] font-semibold'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Home size={15} />
            <span>Home</span>
          </button>

          {/* About Link */}
          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              currentPage === 'about'
                ? 'bg-[#FDF2F4] dark:bg-[#C8102E]/15 text-[#C8102E] dark:text-[#FB7185] font-semibold'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Info size={15} />
            <span>About</span>
          </button>

          {/* Settings Link */}
          <button
            type="button"
            onClick={() => handleNavClick('settings')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              currentPage === 'settings'
                ? 'bg-[#FDF2F4] dark:bg-[#C8102E]/15 text-[#C8102E] dark:text-[#FB7185] font-semibold'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Settings size={15} />
            <span>Settings</span>
          </button>

          {/* Quick Modules Dropdown */}
          <div className="relative" ref={modulesDropdownRef}>
            <button
              type="button"
              onClick={() => setIsModulesDropdownOpen(!isModulesDropdownOpen)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800 transition-all text-sm font-medium"
            >
              <span>Modul Belajar</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${isModulesDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isModulesDropdownOpen && (
              <div
                className="absolute left-0 mt-2 w-56 bg-white dark:bg-[#18233C] rounded-2xl shadow-xl border border-stone-200 dark:border-stone-700 p-2 space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50"
                onClick={() => setIsModulesDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('kanji')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700/60 rounded-xl text-left"
                >
                  <BookA size={14} className="text-[#C8102E]" />
                  <span>Kanji (N5–N3 · {KANJI_DATA.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('vocabulary')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700/60 rounded-xl text-left"
                >
                  <BookOpen size={14} className="text-emerald-600" />
                  <span>Kosakata (1.020+ Kata)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('grammar')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700/60 rounded-xl text-left"
                >
                  <Library size={14} className="text-blue-600" />
                  <span>Tata Bahasa Minna</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('jlpt')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700/60 rounded-xl text-left"
                >
                  <Award size={14} className="text-amber-500" />
                  <span>Simulasi Ujian JLPT</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Right Section: Streak + Daily Minutes + PWA Install + Auth + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Streak indicator badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 rounded-full border border-amber-200/80 dark:border-amber-800/80 hover:scale-105 transition-transform duration-200 cursor-default" title="Streak Belajar Beruntun">
            <Flame size={14} className="text-amber-500 fill-amber-500 animate-pulse" />
            <span className="font-mono tabular-nums">{streakDays} Hari</span>
          </div>

          {/* Daily Study Minutes badge */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 rounded-full border border-blue-200/80 dark:border-blue-800/80 hover:scale-105 transition-transform duration-200 cursor-default" title="Waktu belajar hari ini">
            <Clock size={13} className="text-blue-500" />
            <span className="font-mono tabular-nums">{todayMinutes}m Hari Ini</span>
          </div>

          {/* Install App Button (Desktop/Tablet) */}
          <div className="hidden md:block shrink-0">
            <PWAInstallButton variant="compact" />
          </div>

          {/* Google Sign-in / User Profile Widget */}
          <AuthWidget user={user} isLoading={isAuthLoading} />

          {/* Mobile Navigation Dropdown Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            aria-label="Buka menu cepat"
            title="Menu Cepat & Akun"
          >
            {isMobileMenuOpen ? <X size={20} className="animate-scale-up" /> : <MoreVertical size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Responsive Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#131B2E] px-4 py-3 space-y-2.5 shadow-lg animate-in slide-in-from-top-2 duration-150">
          {/* Quick stats row for small mobile screens */}
          <div className="sm:hidden flex items-center gap-2 pb-1">
            <div className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200/80 dark:border-amber-800/80">
              <Flame size={14} className="text-amber-500 fill-amber-500" />
              <span className="font-mono tabular-nums">{streakDays} Hari Streak</span>
            </div>
            <div className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200/80 dark:border-blue-800/80">
              <Clock size={13} className="text-blue-500" />
              <span className="font-mono tabular-nums">{todayMinutes}m Hari Ini</span>
            </div>
          </div>

          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-2">
            Navigasi Utama
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
              currentPage === 'dashboard'
                ? 'bg-[#C8102E] text-white'
                : 'text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Home size={15} />
            <span>Home (Dashboard)</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
              currentPage === 'about'
                ? 'bg-[#C8102E] text-white'
                : 'text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Info size={15} />
            <span>About (Tentang Kanji Michi)</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('settings')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
              currentPage === 'settings'
                ? 'bg-[#C8102E] text-white'
                : 'text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Settings size={15} />
            <span>Settings (Pengaturan)</span>
          </button>

          {/* Account & Cloud Sync Section inside Mobile Menu */}
          <div className="pt-2 border-t border-stone-100 dark:border-stone-800 px-2 space-y-2">
            <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
              Akun & Sinkronisasi Cloud
            </div>
            <AuthWidget user={user} isLoading={isAuthLoading} compactOnMobile={false} />
            <PWAInstallButton variant="full" />
          </div>
        </div>
      )}
    </header>
  );
};

const VALID_PAGES: PageId[] = [
  'dashboard',
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'lessons',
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
  if (VALID_PAGES.includes(rawHash as PageId)) {
    return rawHash as PageId;
  }
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(rawPath as PageId)) {
    return rawPath as PageId;
  }
  return 'dashboard';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parsePageFromLocation());
  const [progress, setProgress] = useState<UserProgress>(() => storageService.getProgress());
  const [settings, setSettings] = useState<AppSettings>(() => storageService.getSettings());
  const [isDailyRoutineOpen, setIsDailyRoutineOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  const navigateToPage = (page: PageId) => {
    setCurrentPage(page);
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
      setCurrentPage(parsePageFromLocation());
    };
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
          // Preserve local guest progress by uploading or merging with cloud
          const currentLocal = storageService.getProgress();
          const { progress: merged } = await migrateOrMergeProgress(currentUser, currentLocal);
          setProgress(merged);
          storageService.saveProgress(merged);

          // Real-time bidirectional listener for multi-device sync
          unsubscribeRemote = subscribeToRemoteProgress(currentUser.uid, (remoteProgress) => {
            setProgress(remoteProgress);
            try {
              localStorage.setItem('kanjimichi_user_progress_v1', JSON.stringify(remoteProgress));
            } catch {}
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

  // Dark Mode state with localStorage persistence
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kanjimichi_dark_mode');
      if (saved !== null) {
        return saved === 'true';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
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
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090D16] text-[#1E293B] dark:text-[#F8FAFC] flex flex-col font-sans transition-colors duration-200">
      {/* Responsive Navigation Bar with Home, About, Settings and Google Login */}
      <NavigationBar
        currentPage={currentPage}
        onNavigate={navigateToPage}
        streakDays={progress.streakDays}
        todayMinutes={progress.dailyTodayStats?.minutesSpent || 0}
        user={user}
        isAuthLoading={isAuthLoading}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main Layout: Persistent Sidebar + Content Viewport */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Sidebar */}
        <Sidebar
          currentPage={currentPage}
          onNavigate={navigateToPage}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          progress={progress}
          totalCounts={{
            kanji: KANJI_DATA.length,
            vocab: VOCABULARY_DATA.length,
            grammar: GRAMMAR_DATA.length,
            lessons: LESSONS_DATA.length,
          }}
        />

        {/* Viewport Content Area with smooth entrance animation */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 overflow-x-hidden animate-fade-in" key={currentPage}>
          {currentPage === 'dashboard' && (
            <DashboardPage
              progress={progress}
              onNavigate={navigateToPage}
              onOpenDailyRoutine={() => setIsDailyRoutineOpen(true)}
              vocabList={VOCABULARY_DATA}
              kanjiList={KANJI_DATA}
              grammarList={GRAMMAR_DATA}
              lessonsList={LESSONS_DATA}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              onNavigate={navigateToPage}
              onOpenDailyRoutine={() => setIsDailyRoutineOpen(true)}
            />
          )}

          {currentPage === 'hiragana' && (
            <HiraganaPage onNavigateToKatakana={() => navigateToPage('katakana')} />
          )}

          {currentPage === 'katakana' && (
            <KatakanaPage onNavigateToHiragana={() => navigateToPage('hiragana')} />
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

          {currentPage === 'lessons' && (
            <LessonsPage
              lessonsList={LESSONS_DATA}
              progress={progress}
              onProgressUpdated={setProgress}
              showRomajiDefault={settings.showRomaji}
            />
          )}

          {currentPage === 'listening' && (
            <ListeningPage onProgressUpdated={setProgress} />
          )}

          {currentPage === 'speaking' && (
            <SpeakingPage onProgressUpdated={setProgress} />
          )}

          {currentPage === 'jlpt' && (
            <JlptPracticePage
              progress={progress}
              onProgressUpdated={setProgress}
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
            />
          )}
        </main>
      </div>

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

      {/* Draggable Floating AI Sensei Mascot & Chat Panel */}
      <DraggableFloatingAiButton isSidebarOpenMobile={isMobileSidebarOpen} />
    </div>
  );
}
