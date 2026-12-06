'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getReadingHistory, ReadingHistoryItem } from '@/lib/storage';

export function ContinueReadingSection() {
  const [history, setHistory] = useState<ReadingHistoryItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setHistory(getReadingHistory());
    };
    update();
    window.addEventListener('uynovel-history-updated', update);
    return () => window.removeEventListener('uynovel-history-updated', update);
  }, []);

  if (!mounted || history.length === 0) {
    return null;
  }

  return (
    <section id="continue-reading" className="pt-8 sm:pt-12">
      {/* ARCHITECTURAL SECTION HEADER */}
      <div className="border-t-2 border-[var(--rule-strong)] pt-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline mb-7">
        <div className="lg:col-span-3">
          <span className="eyebrow-label">Riwayat Baca</span>
        </div>
        <div className="lg:col-span-9 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="editorial-display text-3xl sm:text-5xl">
            Lanjutkan bab terakhir.
          </h2>
          <span className="hand-aside">langsung dari halamanmu</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.slice(0, 3).map((item, idx) => (
          <Link
            key={item.url}
            href={`/read?url=${encodeURIComponent(item.episodeUrl)}&series=${encodeURIComponent(
              item.url
            )}&title=${encodeURIComponent(item.title)}`}
            className="flex items-center gap-4 p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] transition-all group"
          >
            {/* THUMBNAIL */}
            <div className="relative w-16 h-[88px] rounded-xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--rule-strong)]/70 shrink-0">
              {item.thumbnail ? (
                <img
                  src={`/api/image-proxy?url=${encodeURIComponent(item.thumbnail)}`}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <BookOpen size={20} className="text-[var(--text-muted)] opacity-50" />
                </div>
              )}
            </div>

            {/* DETAILS */}
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono-label text-[11px] text-[var(--accent-ink)] uppercase tracking-[0.14em]">
                  0{idx + 1} · Bab #{item.episodeNo}
                </span>
              </div>

              <h3 className="font-grotesk font-semibold text-base text-[var(--text-primary)] line-clamp-1 mt-0.5 group-hover:text-[var(--accent-ink)] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                {item.episodeTitle || `Episode ${item.episodeNo}`}
              </p>

              <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] mt-2.5">
                <span>Buka kembali</span>
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
