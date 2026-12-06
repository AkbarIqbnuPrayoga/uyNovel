'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { SeriesCard } from '@/components/series/SeriesCard';

const DAY_FILTERS = [
  { id: 'trending', label: 'Hari Ini' },
  { id: 'monday', label: 'Senin' },
  { id: 'tuesday', label: 'Selasa' },
  { id: 'wednesday', label: 'Rabu' },
  { id: 'thursday', label: 'Kamis' },
  { id: 'friday', label: 'Jumat' },
  { id: 'saturday', label: 'Sabtu' },
  { id: 'sunday', label: 'Minggu' },
  { id: 'completed', label: 'Tamat' },
];

export function TrendingSection() {
  const [activeFilter, setActiveFilter] = useState('trending');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrending = (day: string) => {
    setLoading(true);
    setError(null);
    fetch(`/api/trending?day=${encodeURIComponent(day)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat data trending');
        return res.json();
      })
      .then((data) => {
        setItems(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Tidak dapat memuat judul trending saat ini.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTrending(activeFilter);
  }, [activeFilter]);

  return (
    <section id="trending" className="pt-10 sm:pt-16">
      {/* ARCHITECTURAL EDITORIAL HEADER */}
      <div className="border-t-2 border-[var(--rule-strong)] pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
        <div className="lg:col-span-3 flex flex-col gap-1.5">
          <span className="eyebrow-label">Katalog Populer</span>
          <span className="hand-aside">update setiap hari!</span>
        </div>

        <div className="lg:col-span-9 flex flex-col gap-4">
          <h2 className="editorial-display text-4xl sm:text-6xl lg:text-7xl">
            Sedang ramai dibaca.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl">
            Pilih jadwal rilis harian atau telusuri daftar cerita tamat yang paling digemari pembaca minggu ini.
          </p>
        </div>
      </div>

      {/* DAY FILTER PILLS */}
      <div className="mt-7 mb-7 pb-4 border-b border-[var(--border-color)] flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
        {DAY_FILTERS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`inline-flex items-center gap-2 h-9 px-4 rounded-full font-mono-label text-[11.5px] uppercase tracking-[0.12em] whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[var(--text-primary)] text-[var(--bg-main)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--rule-strong)]'
              }`}
            >
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SERIES GRID / STATES */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 p-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] animate-pulse"
            >
              <div className="aspect-[3/4] rounded-xl bg-[var(--bg-elevated)]" />
              <div className="px-1 pb-1 flex flex-col gap-2">
                <div className="h-4 w-4/5 bg-[var(--bg-elevated)] rounded" />
                <div className="h-3 w-1/2 bg-[var(--bg-elevated)] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 sm:p-12 rounded-2xl bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] text-center flex flex-col items-center justify-center gap-3">
          <AlertCircle size={30} className="text-[var(--accent)]" />
          <h3 className="font-grotesk text-lg font-bold text-[var(--text-primary)]">
            Belum dapat memuat katalog
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm">
            {error} Silakan periksa koneksi internet Anda lalu coba kembali.
          </p>
          <button
            type="button"
            onClick={() => fetchTrending(activeFilter)}
            className="btn-ink mt-2 text-sm"
          >
            <span className="dot" aria-hidden="true" />
            <RefreshCw size={15} />
            <span>Coba Lagi</span>
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="p-8 sm:p-12 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-center flex flex-col items-center justify-center gap-2">
          <p className="font-grotesk text-base font-semibold text-[var(--text-primary)]">
            Tidak ada cerita trending untuk kategori ini.
          </p>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm">
            Coba pilih jadwal hari lain atau gunakan fitur pencarian di bagian atas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {items.map((item, idx) => (
            <SeriesCard
              key={`${item.titleNo}-${idx}`}
              title={item.title}
              url={item.url}
              thumbnail={item.thumbnail}
              genre={item.genre}
              likes={item.likes}
              rank={idx + 1}
              isPriority={idx < 5}
            />
          ))}
        </div>
      )}
    </section>
  );
}
