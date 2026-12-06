'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, Home } from 'lucide-react';

export default function OfflinePage() {
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      window.location.href = '/';
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  const handleRetry = () => {
    setChecking(true);
    setTimeout(() => {
      if (navigator.onLine) {
        window.location.href = '/';
      } else {
        setChecking(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[var(--bg-main)] text-[var(--text-primary)] px-5 sm:px-8 py-8 sm:py-12 transition-colors">
      {/* HEADER BAR */}
      <div className="max-w-5xl w-full mx-auto pb-4 border-b-2 border-[var(--rule-strong)] flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-main)] flex flex-col items-center justify-center">
            <span className="font-serif-display font-bold text-sm leading-none">UY</span>
            <span className="w-4 h-[2.5px] rounded-full bg-[var(--accent)] mt-0.5 -rotate-3" />
          </div>
          <span className="font-grotesk font-bold text-xl tracking-[-0.02em]">
            UYNovel
          </span>
        </Link>
        <span className="eyebrow-label">Mode Luar Jaringan</span>
      </div>

      {/* EDITORIAL OFFLINE STATEMENT */}
      <main className="max-w-5xl w-full mx-auto py-12 sm:py-16">
        <span className="eyebrow-label">Status Koneksi</span>

        <h1 className="editorial-display text-[clamp(56px,16vw,148px)] leading-[0.9] mt-2">
          Offline.
        </h1>

        <p className="font-hand font-bold text-[clamp(26px,3.8vw,38px)] text-[var(--accent-ink)] -rotate-3 origin-left mt-2">
          koneksi internet sedang istirahat sebentar
        </p>

        <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Perangkatmu saat ini belum terhubung ke jaringan internet. UYNovel tetap dapat dibuka, dan seluruh riwayat baca maupun daftar simpananmu tetap aman di memori perangkat.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={handleRetry}
            disabled={checking}
            className="btn-ink disabled:opacity-60"
          >
            <span className="dot" aria-hidden="true" />
            <RotateCcw size={16} className={checking ? 'animate-spin' : ''} />
            <span>{checking ? 'Memeriksa Jaringan...' : 'Coba Muat Ulang'}</span>
          </button>

          <Link href="/" className="btn-paper">
            <Home size={16} />
            <span>Ke Beranda</span>
          </Link>
        </div>

        {/* EDITORIAL SUMMARY BOX */}
        <div className="mt-10 max-w-xl border-2 border-[var(--rule-strong)] rounded-xl p-5 sm:p-6 bg-[var(--bg-surface)]">
          <span className="eyebrow-label mb-3 block">Catatan Mode Offline</span>
          <ul className="space-y-2.5 text-sm text-[var(--text-primary)]">
            <li className="relative pl-5">
              <span className="absolute left-0 top-2.5 w-2.5 h-[2px] bg-[var(--accent)]" />
              Halaman yang pernah dibuka sebelumnya tetap tersimpan di cache aplikasi.
            </li>
            <li className="relative pl-5">
              <span className="absolute left-0 top-2.5 w-2.5 h-[2px] bg-[var(--accent)]" />
              Daftar seri tersimpan (Bookmark) dan riwayat bab aman di penyimpanan lokalmu.
            </li>
          </ul>
        </div>
      </main>

      {/* FOOTER ATTRIBUTION */}
      <footer className="max-w-5xl w-full mx-auto pt-4 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span>© 2026 UYNovel · Dibuat oleh Akbar Iqbnu Prayoga</span>
        <span className="mono-meta text-[10.5px]">PROGRESSIVE WEB APP</span>
      </footer>
    </div>
  );
}
