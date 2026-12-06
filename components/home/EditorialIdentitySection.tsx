'use client';

import React from 'react';
import Link from 'next/link';
import { Download, Compass } from 'lucide-react';

export function EditorialIdentitySection() {
  return (
    <section id="tentang" aria-labelledby="tentang-judul" className="pt-14 sm:pt-20 pb-6">
      {/* SECTION 1: SIGNATURE CROSSED-OUT STATEMENT & CREATOR NOTES */}
      <div className="border-t-2 border-[var(--rule-strong)] pt-6">
        <span className="eyebrow-label">Filosofi &amp; Kreator</span>

        <h2
          id="tentang-judul"
          className="editorial-display text-[clamp(42px,10.5vw,108px)] leading-[0.93] pt-9 sm:pt-12"
        >
          <span className="strike-swap">
            <del>Tampilan ramai</del>
            <span className="fix-up" aria-hidden="true">
              gaya kertas!
            </span>
            <svg
              className="strike-svg"
              viewBox="0 0 400 30"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className="ink-stroke"
                pathLength={1}
                vectorEffect="non-scaling-stroke"
                strokeWidth="8"
                d="M4 21 C 70 15, 160 12, 250 13 C 310 13.5, 362 15, 396 10"
              />
            </svg>
          </span>
          <span className="sr-only">, berganti gaya kertas, </span>
          <span className="block text-[var(--text-primary)] mt-1">
            dibuat untuk pembaca.
          </span>
        </h2>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT LEAD */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-lg sm:text-[20px] leading-[1.58] text-[var(--text-primary)]">
              UYNovel dirancang agar terasa seperti membuka halaman majalah atau buku cetak favoritmu: hangat, rapi, dan fokus penuh pada alur cerita.
            </p>
            <p className="text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              Seluruh antarmuka, pemilihan tipografi, hingga mode pembaca dibangun ulang secara cermat oleh{' '}
              <strong className="text-[var(--text-primary)] font-semibold">
                Akbar Iqbnu Prayoga
              </strong>
              .
            </p>
            <p className="hand-aside mt-2" aria-hidden="true">
              dibuat dengan ketelitian tinggi!
            </p>
          </div>

          {/* RIGHT NUMBERED QA / PRINCIPLES */}
          <ol className="lg:col-span-7 flex flex-col">
            <li className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 py-5 border-t-2 border-[var(--rule-strong)]">
              <span className="font-mono-label text-sm text-[var(--accent-ink)] pt-1">
                01
              </span>
              <div>
                <h3 className="font-grotesk font-semibold text-xl sm:text-2xl text-[var(--text-primary)] tracking-[-0.015em]">
                  Kenapa memakai warna kertas hangat?
                </h3>
                <p className="mt-2 text-[15.5px] text-[var(--text-secondary)] leading-relaxed">
                  Latar putih menyilaukan cepat membuat mata lelah. Warna kertas krem dan mode tinta malam menjaga kontras tetap lembut saat membaca maraton.
                </p>
              </div>
            </li>

            <li className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 py-5 border-t border-[var(--border-color)]">
              <span className="font-mono-label text-sm text-[var(--accent-ink)] pt-1">
                02
              </span>
              <div>
                <h3 className="font-grotesk font-semibold text-xl sm:text-2xl text-[var(--text-primary)] tracking-[-0.015em]">
                  Bebas iklan dan ringan diakses
                </h3>
                <p className="mt-2 text-[15.5px] text-[var(--text-secondary)] leading-relaxed">
                  Tidak ada pop-up yang menutupi panel komik. Semuanya{' '}
                  <span className="u-mark text-[var(--text-primary)] font-medium">
                    langsung terbuka bersih
                    <svg
                      viewBox="0 0 300 16"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        className="ink-stroke"
                        pathLength={1}
                        vectorEffect="non-scaling-stroke"
                        strokeWidth="3"
                        d="M2 9 C 60 4, 140 5, 200 8 C 240 10, 276 11, 298 6"
                      />
                    </svg>
                  </span>
                  , lengkap dengan penyimpan riwayat otomatis di perangkatmu.
                </p>
              </div>
            </li>

            <li className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 py-5 border-t border-b border-[var(--border-color)]">
              <span className="font-mono-label text-sm text-[var(--accent-ink)] pt-1">
                03
              </span>
              <div>
                <h3 className="font-grotesk font-semibold text-xl sm:text-2xl text-[var(--text-primary)] tracking-[-0.015em]">
                  Siapa pembuat UYNovel?
                </h3>
                <p className="mt-2 text-[15.5px] text-[var(--text-secondary)] leading-relaxed">
                  Dikembangkan oleh{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">
                    Akbar Iqbnu Prayoga
                  </strong>{' '}
                  sebagai platform baca webtoon, manga, dan komik digital modern yang dapat dipasang langsung di Android, iOS, maupun PC.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>

      {/* SECTION 2: CONTRASTING DARK INK PWA & SPECS BLOCK */}
      <div className="mt-14 sm:mt-20 rounded-3xl bg-[#151412] text-[#eeeae1] dark:bg-[#1e1c19] border-2 border-[#151412] dark:border-[#eeeae1]/80 p-7 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#f0461e] block">
              Aplikasi Web · Siap Dipasang
            </span>

            <h3 className="font-serif-display font-semibold text-[clamp(44px,9vw,96px)] leading-[0.92] tracking-[-0.03em] text-[#eeeae1] mt-3">
              Baca di mana saja.
            </h3>

            <p className="font-hand font-bold text-[clamp(26px,3.2vw,34px)] text-[#f0461e] -rotate-3 origin-left mt-3">
              tanpa unduh file besar, langsung jalan
            </p>

            <dl className="mt-7 border-t border-[#3b3833] text-sm">
              <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3 border-b border-[#3b3833]">
                <dt className="font-mono-label text-[11.5px] uppercase tracking-[0.16em] text-[#a8a296]">
                  Pembuat
                </dt>
                <dd className="font-semibold text-[#eeeae1]">Akbar Iqbnu Prayoga</dd>
              </div>
              <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3 border-b border-[#3b3833]">
                <dt className="font-mono-label text-[11.5px] uppercase tracking-[0.16em] text-[#a8a296]">
                  Perangkat
                </dt>
                <dd className="text-[#d6d1c6]">Android, iPhone / iPad, &amp; Desktop</dd>
              </div>
              <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3 border-b border-[#3b3833]">
                <dt className="font-mono-label text-[11.5px] uppercase tracking-[0.16em] text-[#a8a296]">
                  Akses
                </dt>
                <dd className="text-[#d6d1c6]">Gratis sepenuhnya · Tanpa iklan &amp; tanpa akun</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-7 lg:pl-4">
            <div className="flex items-start">
              <div className="pr-6 sm:pr-8">
                <div className="font-grotesk font-semibold text-2xl sm:text-3xl text-[#eeeae1]">
                  100%
                </div>
                <div className="font-mono-label text-[10.5px] uppercase tracking-[0.16em] text-[#a8a296] mt-1">
                  Bebas Iklan
                </div>
              </div>
              <div className="pl-6 sm:pl-8 border-l border-[#3b3833]">
                <div className="font-grotesk font-semibold text-2xl sm:text-3xl text-[#eeeae1]">
                  Kertas
                </div>
                <div className="font-mono-label text-[10.5px] uppercase tracking-[0.16em] text-[#a8a296] mt-1">
                  &amp; Mode Tinta
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('uynovel-open-install-prompt'))
                }
                className="inline-flex items-center gap-2.5 min-h-[50px] px-6 rounded-full bg-[#eeeae1] hover:bg-white text-[#151412] font-grotesk font-semibold text-base transition-transform hover:-translate-y-0.5 active:scale-98 cursor-pointer"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#f0461e]" aria-hidden="true" />
                <Download size={17} />
                <span>Pasang Aplikasi</span>
              </button>

              <Link
                href="/search"
                className="inline-flex items-center gap-2 min-h-[50px] px-5 rounded-full border-[1.5px] border-[#eeeae1] text-[#eeeae1] hover:bg-[#eeeae1] hover:text-[#151412] font-grotesk font-semibold text-sm transition-colors"
              >
                <Compass size={16} />
                <span>Cari Judul</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
