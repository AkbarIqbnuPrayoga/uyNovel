'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search as SearchIcon, X, RefreshCw, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { SeriesCard } from '@/components/series/SeriesCard';

const SUGGESTED_SEARCHES = [
  'Tower of God',
  'Omniscient Reader',
  'Lookism',
  'Eleceed',
  'Wind Breaker',
  'Viral Hit',
  'The Boxer',
  'Sweet Home',
];

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQ);
  const [activeTab, setActiveTab] = useState<'all' | 'originals' | 'canvas'>('all');
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(!!initialQ);
  const [error, setError] = useState<string | null>(null);

  const fetchResults = (q: string) => {
    if (!q.trim()) {
      setResults(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetch(`/api/search?q=${encodeURIComponent(q.trim())}`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil hasil pencarian');
        return res.json();
      })
      .then((data) => {
        setResults(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Terjadi kendala saat mencari cerita.');
        setLoading(false);
      });
  };

  useEffect(() => {
    setQuery(initialQ);
    if (initialQ) {
      fetchResults(initialQ);
    }
  }, [initialQ]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      fetchResults(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults(null);
    router.push('/search');
  };

  const displayedItems = results
    ? activeTab === 'all'
      ? results.items || []
      : activeTab === 'originals'
      ? results.originals || []
      : results.canvas || []
    : [];

  return (
    <div className="flex flex-col gap-10">
      {/* EDITORIAL SEARCH HEADER */}
      <div className="flex flex-col gap-4 pt-2">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <span className="eyebrow-label block mb-2">Katalog &amp; Pencarian</span>
            <h1 className="editorial-display text-4xl sm:text-6xl lg:text-7xl">
              Cari judul cerita.
            </h1>
          </div>
          <span className="hand-aside">ribuan episode siap dibuka</span>
        </div>

        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl">
          Ketik judul webtoon, manga, atau nama kreator untuk menemukan bacaan favoritmu berikutnya.
        </p>

        {/* SEARCH BAR */}
        <form onSubmit={handleSearchSubmit} className="mt-2">
          <div className="flex items-center w-full bg-[var(--bg-surface)] rounded-full border-2 border-[var(--rule-strong)] p-1.5 sm:p-2 transition-shadow focus-within:shadow-lg">
            <div className="pl-3.5 text-[var(--accent)]">
              <SearchIcon size={20} />
            </div>

            <input
              type="text"
              placeholder="Ketik judul komik atau kreator..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent px-3.5 py-2 font-grotesk text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
              autoFocus={!initialQ}
            />

            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors mr-1 cursor-pointer"
                aria-label="Bersihkan pencarian"
              >
                <X size={16} />
              </button>
            )}

            <button
              type="submit"
              className="btn-ink min-h-[42px] px-5 text-sm shrink-0"
            >
              <span className="dot" aria-hidden="true" />
              <span>Cari</span>
            </button>
          </div>
        </form>
      </div>

      {/* FILTER TABS & COUNT */}
      {results && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-2 border-b border-t-[var(--rule-strong)] border-b-[var(--border-color)] py-4">
          <div className="font-grotesk text-sm sm:text-base text-[var(--text-secondary)]">
            Ditemukan{' '}
            <strong className="font-bold text-[var(--text-primary)]">
              {displayedItems.length}
            </strong>{' '}
            judul untuk &ldquo;{results.query}&rdquo;
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(
              [
                { id: 'all', label: `Semua (${results.items?.length || 0})` },
                { id: 'originals', label: `Originals (${results.originals?.length || 0})` },
                { id: 'canvas', label: `Canvas (${results.canvas?.length || 0})` },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--text-primary)] text-[var(--bg-main)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* RESULTS DISPLAY */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 p-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] animate-pulse"
            >
              <div className="aspect-[3/4] rounded-xl bg-[var(--bg-elevated)]" />
              <div className="px-1 pb-1 flex flex-col gap-2">
                <div className="h-4 w-3/4 bg-[var(--bg-elevated)] rounded" />
                <div className="h-3 w-1/2 bg-[var(--bg-elevated)] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 sm:p-12 rounded-2xl bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] text-center flex flex-col items-center justify-center gap-3">
          <AlertCircle size={30} className="text-[var(--accent)]" />
          <h3 className="font-grotesk text-base font-bold text-[var(--text-primary)]">{error}</h3>
          <button
            type="button"
            onClick={() => fetchResults(query)}
            className="btn-ink text-sm mt-1"
          >
            <span className="dot" aria-hidden="true" />
            <RefreshCw size={14} />
            <span>Coba Lagi</span>
          </button>
        </div>
      ) : results && displayedItems.length === 0 ? (
        <div className="p-8 sm:p-12 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-center flex flex-col items-center justify-center gap-3">
          <h3 className="font-grotesk text-lg font-bold text-[var(--text-primary)]">
            Tidak ada judul yang cocok
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm">
            Kami belum menemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain atau pilih salah satu rekomendasi populer.
          </p>
          <button type="button" onClick={handleClear} className="btn-paper text-sm mt-1">
            <span>Hapus Pencarian</span>
          </button>
        </div>
      ) : results ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {displayedItems.map((item: any, idx: number) => (
            <SeriesCard
              key={`${item.titleNo}-${idx}`}
              title={item.title}
              url={item.url}
              thumbnail={item.thumbnail}
              author={item.author}
              genre={item.genre}
              section={item.section}
              isPriority={idx < 4}
            />
          ))}
        </div>
      ) : (
        /* IDLE STATE: EDITORIAL SLASH-SEPARATED SUGGESTIONS */
        <div className="border-t-2 border-[var(--rule-strong)] pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
          <div className="lg:col-span-3">
            <span className="eyebrow-label">Rekomendasi Populer</span>
          </div>
          <div className="lg:col-span-9">
            <ul className="font-grotesk font-medium text-xl sm:text-2xl md:text-3xl leading-[1.5] tracking-[-0.01em]">
              {SUGGESTED_SEARCHES.map((term, idx) => (
                <li key={term} className="inline">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      router.push(`/search?q=${encodeURIComponent(term)}`);
                      fetchResults(term);
                    }}
                    className="text-[var(--text-primary)] hover:text-[var(--accent-ink)] hover:underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                  {idx < SUGGESTED_SEARCHES.length - 1 && (
                    <span className="text-[var(--accent)] font-normal mx-2.5 select-none">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-6 sm:py-8">
        <Suspense
          fallback={
            <div className="flex flex-col gap-4 animate-pulse">
              <div className="h-10 w-48 bg-[var(--bg-surface)] rounded-xl" />
              <div className="h-14 w-full bg-[var(--bg-surface)] rounded-full" />
            </div>
          }
        >
          <SearchContent />
        </Suspense>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
