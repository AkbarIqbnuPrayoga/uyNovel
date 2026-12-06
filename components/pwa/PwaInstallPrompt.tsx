'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Download, X, Share, PlusSquare, CheckCircle2, MoreVertical } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __uynovelDeferredPrompt?: BeforeInstallPromptEvent | null;
  }
}

export function PwaInstallPrompt() {
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const [guideMode, setGuideMode] = useState<'ios' | 'manual' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    const timer = setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      document.referrer.includes('android-app://');

    const ua = window.navigator.userAgent;
    const isIosDevice =
      /iPad|iPhone|iPod/.test(ua) &&
      !(window as unknown as { MSStream?: boolean }).MSStream;

    // Pick up any prompt captured early before React hydration
    if (window.__uynovelDeferredPrompt) {
      deferredPromptRef.current = window.__uynovelDeferredPrompt;
    }

    // Silently store install event without showing any automatic banner/pop-up
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      deferredPromptRef.current = promptEvent;
      window.__uynovelDeferredPrompt = promptEvent;
    };

    const handleAppInstalled = () => {
      deferredPromptRef.current = null;
      window.__uynovelDeferredPrompt = null;
      setGuideMode(null);
      showToast('UYNovel berhasil dipasang! Buka langsung dari layar utama Anda.');
    };

    const handleManualTrigger = async () => {
      if (checkStandalone()) {
        showToast('UYNovel sudah terpasang di perangkat Anda.');
        return;
      }

      const promptEvent =
        deferredPromptRef.current || window.__uynovelDeferredPrompt || null;

      if (promptEvent) {
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          if (choice.outcome === 'accepted') {
            showToast('UYNovel berhasil dipasang! Buka langsung dari layar utama Anda.');
          }
        } catch (err) {
          console.error('Error triggering PWA install:', err);
        } finally {
          deferredPromptRef.current = null;
          window.__uynovelDeferredPrompt = null;
        }
        return;
      }

      // Fallback guide ONLY when user explicitly clicks "Pasang Aplikasi"
      if (isIosDevice) {
        setGuideMode('ios');
      } else {
        setGuideMode('manual');
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('uynovel-open-install-prompt', handleManualTrigger);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('uynovel-open-install-prompt', handleManualTrigger);
    };
  }, [showToast]);

  return (
    <>
      {/* STATUS TOAST (ONLY AFTER USER INSTALLS OR CLICKS WHEN ALREADY INSTALLED) */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 bg-[var(--text-primary)] text-[var(--bg-main)] rounded-full shadow-2xl border-2 border-[var(--accent)] max-w-[92vw]">
          <CheckCircle2 size={18} className="text-[var(--accent)] shrink-0" />
          <span className="font-grotesk text-xs sm:text-sm font-semibold">
            {toastMessage}
          </span>
        </div>
      )}

      {/* ON-DEMAND GUIDE MODAL (SHOWN ONLY WHEN USER CLICKS INSTALL & NATIVE PROMPT IS UNAVAILABLE) */}
      {guideMode && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div
            className="w-full max-w-sm bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] rounded-2xl p-6 shadow-2xl relative text-[var(--text-primary)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setGuideMode(null)}
              aria-label="Tutup panduan"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-pointer"
            >
              <X size={18} />
            </button>

            {guideMode === 'ios' ? (
              <>
                <span className="eyebrow-label">Panduan iPhone / iPad</span>
                <h3 className="font-serif-display text-2xl font-semibold mt-1 mb-2">
                  Simpan ke Layar Utama.
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mb-5 leading-relaxed">
                  Ikuti tiga langkah singkat di Safari untuk memasang UYNovel seperti aplikasi bawaan:
                </p>

                <ol className="flex flex-col divide-y divide-[var(--border-color)] border-t-2 border-b border-[var(--rule-strong)] mb-6">
                  <li className="py-3 flex items-start gap-3">
                    <span className="font-mono-label text-xs text-[var(--accent-ink)] pt-0.5">
                      01
                    </span>
                    <div className="text-xs">
                      <span className="font-grotesk font-semibold block text-sm">
                        Ketuk tombol Bagikan
                      </span>
                      <span className="text-[var(--text-secondary)] inline-flex items-center gap-1 mt-0.5">
                        Pilih ikon <Share size={13} className="text-[var(--accent)]" /> di bilah bawah Safari.
                      </span>
                    </div>
                  </li>
                  <li className="py-3 flex items-start gap-3">
                    <span className="font-mono-label text-xs text-[var(--accent-ink)] pt-0.5">
                      02
                    </span>
                    <div className="text-xs">
                      <span className="font-grotesk font-semibold block text-sm">
                        Pilih &ldquo;Tambah ke Layar Utama&rdquo;
                      </span>
                      <span className="text-[var(--text-secondary)] inline-flex items-center gap-1 mt-0.5">
                        Menu <PlusSquare size={13} className="text-[var(--accent)]" /> Add to Home Screen.
                      </span>
                    </div>
                  </li>
                  <li className="py-3 flex items-start gap-3">
                    <span className="font-mono-label text-xs text-[var(--accent-ink)] pt-0.5">
                      03
                    </span>
                    <div className="text-xs">
                      <span className="font-grotesk font-semibold block text-sm">
                        Ketuk &ldquo;Tambah&rdquo;
                      </span>
                      <span className="text-[var(--text-secondary)] block mt-0.5">
                        UYNovel siap dibuka kapan saja dalam layar penuh.
                      </span>
                    </div>
                  </li>
                </ol>
              </>
            ) : (
              <>
                <span className="eyebrow-label">Pasang Aplikasi</span>
                <h3 className="font-serif-display text-2xl font-semibold mt-1 mb-2">
                  Pasang lewat Peramban.
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mb-5 leading-relaxed">
                  Untuk memasang UYNovel di perangkat ini secara langsung:
                </p>

                <ol className="flex flex-col divide-y divide-[var(--border-color)] border-t-2 border-b border-[var(--rule-strong)] mb-6">
                  <li className="py-3 flex items-start gap-3">
                    <span className="font-mono-label text-xs text-[var(--accent-ink)] pt-0.5">
                      01
                    </span>
                    <div className="text-xs">
                      <span className="font-grotesk font-semibold block text-sm">
                        Buka menu peramban
                      </span>
                      <span className="text-[var(--text-secondary)] inline-flex items-center gap-1 mt-0.5">
                        Klik ikon menu <MoreVertical size={13} className="text-[var(--accent)]" /> di pojok kanan atas.
                      </span>
                    </div>
                  </li>
                  <li className="py-3 flex items-start gap-3">
                    <span className="font-mono-label text-xs text-[var(--accent-ink)] pt-0.5">
                      02
                    </span>
                    <div className="text-xs">
                      <span className="font-grotesk font-semibold block text-sm">
                        Pilih &ldquo;Install Aplikasi&rdquo;
                      </span>
                      <span className="text-[var(--text-secondary)] block mt-0.5">
                        Atau ketuk &ldquo;Tambahkan ke Layar Utama&rdquo; pada ponsel Android.
                      </span>
                    </div>
                  </li>
                </ol>
              </>
            )}

            <button
              type="button"
              onClick={() => setGuideMode(null)}
              className="btn-ink w-full justify-center text-sm"
            >
              <span className="dot" aria-hidden="true" />
              <span>Mengerti</span>
            </button>
          </div>
          <div className="fixed inset-0 -z-10" onClick={() => setGuideMode(null)} />
        </div>
      )}
    </>
  );
}

export function InstallAppButton({ className = '' }: { className?: string }) {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent('uynovel-open-install-prompt'));
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className={className || 'btn-paper text-sm'}
    >
      <Download size={15} />
      <span>Pasang Aplikasi</span>
    </button>
  );
}
