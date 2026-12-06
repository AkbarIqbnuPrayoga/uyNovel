'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, BookOpen } from 'lucide-react';

interface SeriesCardProps {
  title: string;
  url: string;
  thumbnail: string | null;
  author?: string | null;
  genre?: string | null;
  likes?: string | null;
  rank?: number;
  section?: string | null;
  isPriority?: boolean;
}

export function SeriesCard({
  title,
  url,
  thumbnail,
  author,
  genre,
  likes,
  rank,
  section,
}: SeriesCardProps) {
  const [imgError, setImgError] = useState(false);

  const proxiedThumbnail = thumbnail
    ? `/api/image-proxy?url=${encodeURIComponent(thumbnail)}`
    : null;

  const formattedRank =
    rank !== undefined ? String(rank).padStart(2, '0') : null;

  return (
    <Link
      href={`/detail?url=${encodeURIComponent(url)}&thumb=${encodeURIComponent(
        thumbnail || ''
      )}&title=${encodeURIComponent(title || '')}`}
      className="group flex flex-col gap-3 p-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* FRAMED COVER */}
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--rule-strong)]/80">
        {proxiedThumbnail && !imgError ? (
          <img
            src={proxiedThumbnail}
            alt={title}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[var(--bg-elevated)] text-[var(--text-muted)]">
            <BookOpen size={28} className="opacity-40 mb-2" />
            <span className="font-grotesk text-xs font-medium line-clamp-2 px-2">
              {title}
            </span>
          </div>
        )}

        {/* TOP EDITORIAL BADGES */}
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1 pointer-events-none">
          {formattedRank ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono-label text-[11px] font-semibold bg-[var(--text-primary)] text-[var(--bg-main)] shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              {formattedRank}
            </span>
          ) : (
            <span />
          )}

          {section && (
            <span className="px-2 py-0.5 rounded-full font-mono-label text-[9.5px] uppercase tracking-[0.12em] bg-[var(--bg-surface)]/95 text-[var(--text-primary)] border border-[var(--border-color)]">
              {section}
            </span>
          )}
        </div>
      </div>

      {/* EDITORIAL CAPTION & META */}
      <div className="px-1 pb-1 flex flex-col flex-1 justify-between gap-2">
        <h3 className="font-grotesk font-semibold text-sm sm:text-[15.5px] text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors line-clamp-2 leading-snug tracking-[-0.01em]">
          {title}
        </h3>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="truncate max-w-[65%]">
            {author || genre || 'Webtoon'}
          </span>

          {likes && (
            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)] shrink-0">
              <Heart size={11} className="text-[var(--accent)] fill-[var(--accent)]" />
              <span>{likes}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
