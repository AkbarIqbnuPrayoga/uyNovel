'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-[var(--bg-main)] mt-auto pt-8 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="border-t-2 border-[var(--rule-strong)] pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* BRAND & CREATOR SIGNATURE */}
          <div className="lg:col-span-6 flex flex-col gap-2.5">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <div className="w-9 h-9 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-main)] flex flex-col items-center justify-center shrink-0 group-hover:-rotate-3 transition-transform">
                <span className="font-serif-display font-bold text-sm leading-none tracking-tight">
                  UY
                </span>
                <span className="w-4 h-[2.5px] rounded-full bg-[var(--accent)] mt-0.5 -rotate-3" />
              </div>
              <span className="font-grotesk font-bold text-[22px] tracking-[-0.02em] text-[var(--text-primary)]">
                UYNovel
              </span>
            </Link>

            <p className="text-[15.5px] text-[var(--text-secondary)] max-w-md leading-relaxed mt-1">
              Ruang baca webtoon, manga, dan cerita digital bergaya kertas editorial yang tenang, cepat, dan bebas iklan.
            </p>

            <p className="hand-aside mt-2">
              karya Akbar Iqbnu Prayoga
            </p>
          </div>

          {/* EDITORIAL LINKS */}
          <nav
            aria-label="Tautan kaki halaman"
            className="lg:col-span-6 flex flex-wrap lg:justify-end gap-x-5 gap-y-2"
          >
            <Link
              href="/"
              className="inline-flex items-center min-h-[40px] font-mono-label text-[12.5px] uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--border-color)] hover:decoration-[var(--accent)] decoration-[1.5px] underline-offset-[6px] transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center min-h-[40px] font-mono-label text-[12.5px] uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--border-color)] hover:decoration-[var(--accent)] decoration-[1.5px] underline-offset-[6px] transition-colors"
            >
              Jelajah Cerita
            </Link>
            <Link
              href="/#trending"
              className="inline-flex items-center min-h-[40px] font-mono-label text-[12.5px] uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--border-color)] hover:decoration-[var(--accent)] decoration-[1.5px] underline-offset-[6px] transition-colors"
            >
              Trending
            </Link>
            <Link
              href="/#tentang"
              className="inline-flex items-center min-h-[40px] font-mono-label text-[12.5px] uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--border-color)] hover:decoration-[var(--accent)] decoration-[1.5px] underline-offset-[6px] transition-colors"
            >
              Tentang
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('uynovel-open-install-prompt'))}
              className="inline-flex items-center min-h-[40px] font-mono-label text-[12.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)] underline decoration-[var(--accent)]/40 hover:decoration-[var(--accent)] decoration-[1.5px] underline-offset-[6px] transition-colors cursor-pointer"
            >
              Pasang Aplikasi
            </button>
          </nav>

          {/* COLOPHON & ATTRIBUTION */}
          <div className="lg:col-span-12 pt-5 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
            <p className="max-w-3xl">
              © 2026 <strong className="text-[var(--text-primary)] font-semibold">UYNovel</strong>, dirancang dan dibuat oleh{' '}
              <strong className="text-[var(--text-primary)] font-semibold underline decoration-[var(--accent)] decoration-[1.5px] underline-offset-4">
                Akbar Iqbnu Prayoga
              </strong>
              . Seluruh sampul, gambar, dan materi cerita merupakan hak milik pencipta serta penerbit resminya masing-masing.
            </p>
            <span className="mono-meta text-[11px] shrink-0">
              EDISI KERTAS · V3.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
