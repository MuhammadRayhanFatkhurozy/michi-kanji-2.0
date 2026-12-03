/**
 * AuthWidget Component
 * Provides responsive Google Login button and Authenticated User profile dropdown
 * with real-time Firestore sync status indicator, built for mobile & desktop.
 */

import React, { useState, useRef, useEffect } from 'react';
import { User } from 'firebase/auth';
import { signInWithGoogle, signOutUser } from '../../services/firebase';
import {
  LogIn,
  LogOut,
  User as UserIcon,
  CloudCheck,
  AlertCircle,
  Loader2,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

interface AuthWidgetProps {
  user: User | null;
  isLoading: boolean;
  onLoginSuccess?: () => void;
  compactOnMobile?: boolean;
}

export const AuthWidget: React.FC<AuthWidgetProps> = ({
  user,
  isLoading,
  onLoginSuccess,
  compactOnMobile = true,
}) => {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogin = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
      if (onLoginSuccess) onLoginSuccess();
    } catch (err: any) {
      setAuthError(err?.message || 'Gagal masuk dengan Google. Coba lagi.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    setIsDropdownOpen(false);
    try {
      await signOutUser();
    } catch (err: any) {
      console.warn('Sign out error:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-400 text-xs">
        <Loader2 size={14} className="animate-spin text-stone-500" />
        <span className="hidden sm:inline">Memuat...</span>
      </div>
    );
  }

  // Not Logged In -> Show Google Sign In Button
  if (!user) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={handleLogin}
          disabled={isSigningIn}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-stone-800 dark:text-stone-100 bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 rounded-xl shadow-2xs hover:shadow-xs active:scale-95 transition-all duration-200 shrink-0"
          title="Masuk dengan Google untuk simpan progres belajar di Cloud"
        >
          {isSigningIn ? (
            <Loader2 size={14} className="animate-spin text-[#C8102E]" />
          ) : (
            // Clean Google "G" Logo SVG
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          )}
          <span className={compactOnMobile ? 'hidden sm:inline' : 'inline'}>
            {isSigningIn ? 'Menghubungkan...' : 'Masuk Akun'}
          </span>
          <span className={compactOnMobile ? 'sm:hidden' : 'hidden'}>
            {isSigningIn ? '...' : 'Masuk'}
          </span>
        </button>

        {authError && (
          <div className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] p-3 bg-rose-50 dark:bg-rose-950/95 border border-rose-200 dark:border-rose-800 rounded-xl shadow-xl text-[11px] text-rose-700 dark:text-rose-300 z-50 animate-modal-pop origin-top-right motion-reduce:animate-none">
            <div className="flex items-start gap-2">
              <AlertCircle size={15} className="text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-rose-800 dark:text-rose-200">Info Autentikasi:</p>
                <p className="mt-0.5 leading-relaxed break-words">{authError}</p>
                <button
                  type="button"
                  onClick={() => setAuthError(null)}
                  className="mt-2 text-[10px] font-bold text-rose-700 dark:text-rose-300 underline hover:no-underline"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Logged In -> Show Profile Avatar & Dropdown Menu
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700 transition-all duration-200 active:scale-95 shadow-2xs group"
        title="Menu Akun & Sinkronisasi Cloud"
        aria-label="Menu Akun Google"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName || 'Akun'}
            className="w-7 h-7 rounded-full object-cover border border-emerald-400"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs font-bold font-mono">
            {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
          </div>
        )}

        <div className="hidden lg:block text-left text-xs">
          <div className="font-semibold text-stone-800 dark:text-white truncate max-w-[110px] leading-tight">
            {user.displayName || 'Siswa'}
          </div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 leading-tight font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Cloud Firestore
          </div>
        </div>

        <ChevronDown
          size={14}
          className={`text-stone-400 group-hover:text-stone-600 transition-transform duration-300 ease-out hidden sm:block ${
            isDropdownOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Profile & Cloud Sync Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-[#18233C] rounded-2xl shadow-xl border border-stone-200 dark:border-stone-700 p-3 space-y-3 animate-modal-pop origin-top-right motion-reduce:animate-none z-50">
          {/* User Details */}
          <div className="flex items-center gap-3 pb-3 border-b border-stone-100 dark:border-stone-800">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || ''}
                className="w-10 h-10 rounded-full object-cover border border-emerald-400"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold">
                {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
            <div className="overflow-hidden">
              <div className="text-sm font-bold text-stone-900 dark:text-white truncate">
                {user.displayName || 'Pengguna Kanji Michi'}
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate font-mono">
                {user.email}
              </div>
            </div>
          </div>

          {/* Sync Status Info */}
          <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-xs text-emerald-800 dark:text-emerald-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <CloudCheck size={15} className="text-emerald-600 dark:text-emerald-400" />
              <span>Sinkronisasi Cloud Aktif</span>
            </div>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-normal">
              Progres kanji, kosakata, pola tata bahasa, dan waktu belajar Anda tersimpan otomatis di Firebase Firestore.
            </p>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
          >
            <LogOut size={14} />
            <span>Keluar Akun (Logout)</span>
          </button>
        </div>
      )}
    </div>
  );
};
