'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

export interface FeaturedSeriesItem {
  title: string;
  url: string;
  thumbnail: string | null;
  genre?: string | null;
  likes?: string | null;
}

interface HeroSectionProps {
  featuredItem?: FeaturedSeriesItem | null;
  featuredItems?: FeaturedSeriesItem[];
}

export function HeroSection({ featuredItem, featuredItems = [] }: HeroSectionProps) {
  const shots: FeaturedSeriesItem[] =
    featuredItems.length > 0
      ? featuredItems.slice(0, 2)
      : featuredItem
      ? [featuredItem]
      : [];

  return (
    <section className="pt-4 sm:pt-8 pb-6 sm:pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT EDITORIAL HEADLINE */}
        <div className="lg:col-span-7 flex flex-col">
          <h1>
            <span className="editorial-display block text-[clamp(44px,11vw,88px)] lg:text-[clamp(56px,6vw,88px)] pt-8 sm:pt-10">
              {/* Line 1: Crossed-out word + Slanted-upward handwritten replacement */}
              <span className="block anim-rise-1">
                <span className="strike-swap">
                  <del>Komik biasa</del>
                  <span className="fix-up anim-pop-tilt" aria-hidden="true">
                    UYNovel!
                  </span>
                  <svg
                    className="strike-svg anim-draw"
                    viewBox="0 0 400 30"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      className="ink-stroke"
                      pathLength={1}
                      vectorEffect="non-scaling-stroke"
                      strokeWidth="7"
                      d="M4 21 C 70 15, 160 12, 250 13 C 310 13.5, 362 15, 396 10"
                    />
                  </svg>
                </span>
                <span className="sr-only">, kini UYNovel, </span>
              </span>

              {/* Line 2: Hand-drawn double vermilion underline */}
              <span className="block anim-rise-2 mt-1">
                <span>
                  Buka babnya,{' '}
                  <span className="u-hand">
                    ceritanya
                    <svg
                      className="anim-draw"
                      viewBox="0 0 200 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        className="ink-stroke"
                        pathLength={1}
                        vectorEffect="non-scaling-stroke"
                        strokeWidth="5.5"
                        d="M3 12 C 38 5, 92 3, 140 6 C 164 7.5, 184 9, 197 7"
                      />
                      <path
                        className="ink-stroke"
                        pathLength={1}
                        vectorEffect="non-scaling-stroke"
                        strokeWidth="3"
                        d="M14 17 C 64 12, 122 11, 188 13"
                      />
                    </svg>
                  </span>
                </span>
              </span>

              {/* Line 3 */}
              <span className="block anim-rise-3 mt-1">
                <span>ikut hidup.</span>
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] sm:text-[19px] leading-[1.58] text-[var(--text-secondary)]">
            UYNovel adalah ruang baca webtoon, manga, dan komik pilihan secara{' '}
            <strong className="text-[var(--text-primary)] font-semibold">gratis</strong> tanpa gangguan iklan.
            Disusun dengan rapih oleh{' '}
            <strong className="text-[var(--text-primary)] font-semibold">Akbar Iqbnu Prayoga</strong>.
          </p>

          {/* CTA & MONO METADATA */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link href="/search" className="btn-ink">
              <span className="dot" aria-hidden="true" />
              <span>Jelajahi Cerita</span>
              <ArrowRight size={17} />
            </Link>

            <a href="#trending" className="btn-paper">
              <span>Lihat Trending</span>
            </a>
          </div>

          <p className="mono-meta mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Tanpa Iklan</span>
            <span aria-hidden="true">·</span>
            <span>Gratis Selamanya</span>
            <span aria-hidden="true">·</span>
            <span>Mode Kertas &amp; Malam</span>
          </p>
        </div>

        {/* RIGHT STAGGERED EDITORIAL COVER FRAMES */}
        <div className="lg:col-span-5 w-full max-w-md mx-auto lg:mx-0 lg:ml-auto lg:pt-4">
          {shots.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:gap-7 items-start">
              {shots.map((item, idx) => (
                <Link
                  key={`${item.url}-${idx}`}
                  href={`/detail?url=${encodeURIComponent(item.url)}&thumb=${encodeURIComponent(
                    item.thumbnail || ''
                  )}&title=${encodeURIComponent(item.title || '')}`}
                  className={`group block ${idx === 1 ? 'mt-10 sm:mt-16' : ''}`}
                >
                  <figure>
                    <div className="shot-frame relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-elevated)]">
                      {item.thumbnail ? (
                        <img
                          src={`/api/image-proxy?url=${encodeURIComponent(item.thumbnail)}`}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen size={36} className="text-[var(--text-muted)] opacity-40" />
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-3.5 font-mono-label text-[11px] uppercase tracking-[0.13em] text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      <b className="text-[var(--accent-ink)] font-semibold mr-1.5">
                        {idx === 0 ? 'A' : 'B'}
                      </b>
                      {item.title}
                    </figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:gap-7 items-start">
              {[0, 1].map((idx) => (
                <div key={idx} className={idx === 1 ? 'mt-10 sm:mt-16' : ''}>
                  <div className="shot-frame aspect-[3/4] w-full bg-[var(--bg-elevated)] animate-pulse" />
                  <div className="mt-3.5 h-3 w-3/4 bg-[var(--bg-elevated)] rounded animate-pulse" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
