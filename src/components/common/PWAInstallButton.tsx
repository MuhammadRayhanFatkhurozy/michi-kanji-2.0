import React, { useState } from 'react';
import { Download, Smartphone, Share, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { ModalPortal } from './ModalPortal';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Suppress button when already running in standalone mode
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          variant === 'full'
            ? 'w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1D38] hover:bg-[#192D52] text-white text-xs font-semibold shadow-xs transition-all active:scale-95'
            : 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#0F1D38] hover:bg-[#192D52] dark:bg-[#1E2E52] dark:hover:bg-[#273B68] text-white text-xs font-semibold shadow-2xs transition-all active:scale-95 shrink-0 whitespace-nowrap'
        }
        title="Pasang Kanji Michi sebagai aplikasi"
      >
        <Download size={14} />
        <span>{variant === 'full' ? 'Pasang Aplikasi Kanji Michi' : 'Pasang App'}</span>
      </button>
    );
  }

  // iOS Safari flow (beforeinstallprompt is not supported by WebKit)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'full'
              ? 'w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-800 dark:text-stone-100 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-stone-700 transition-all duration-300 ease-out active:scale-95'
              : 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-stone-700 transition-all duration-300 ease-out hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap'
          }
        >
          <Smartphone size={14} />
          <span>{variant === 'full' ? 'Pasang di iPhone / iPad' : 'Pasang iOS'}</span>
        </button>

        {showIOSGuide && (
          <ModalPortal>
            <div
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-fade-in motion-reduce:animate-none"
              onClick={() => setShowIOSGuide(false)}
            >
              <div
                className="w-full max-w-[92vw] sm:max-w-sm max-h-[85dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131B2E] border border-stone-200 dark:border-stone-700 p-4 sm:p-6 shadow-xl space-y-4 animate-modal-pop motion-reduce:animate-none"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/apple-touch-icon.png"
                    alt="Kanji Michi Icon"
                    className="w-11 h-11 rounded-xl border border-stone-200 dark:border-stone-700 object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                      Pasang Kanji Michi di iOS
                    </h3>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">
                      Tambahkan ke Layar Utama Safari
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-lg"
                  aria-label="Tutup panduan"
                >
                  <X size={18} />
                </button>
              </div>

              <ol className="text-xs text-stone-600 dark:text-stone-300 space-y-2 list-decimal list-inside leading-relaxed">
                <li>
                  Ketuk tombol <strong className="inline-flex items-center gap-1 text-stone-900 dark:text-white"><Share size={12} /> Bagikan (Share)</strong> pada bilah bawah atau atas Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih <strong className="text-stone-900 dark:text-white">Tambah ke Layar Utama (Add to Home Screen)</strong>.
                </li>
                <li>
                  Ketuk <strong className="text-stone-900 dark:text-white">Tambah (Add)</strong> untuk memasang ikon resmi Kanji Michi.
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-xl bg-[#0F1D38] hover:bg-[#192D52] py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Mengerti
              </button>
            </div>
          </div>
          </ModalPortal>
        )}
      </>
    );
  }

  return null;
};
