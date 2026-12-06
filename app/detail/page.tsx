'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Star,
  Users,
  Clock,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Play,
  Heart,
  ArrowUpDown,
  Share2,
  Check,
  AlertCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import {
  isBookmarked,
  toggleBookmark,
  getReadingHistory,
  ReadingHistoryItem,
} from '@/lib/storage';

function DetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const url = searchParams.get('url');
  const thumbParam = searchParams.get('thumb');
  const titleParam = searchParams.get('title');

  const [detail, setDetail] = useState<any>(null);
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sortAsc, setSortAsc] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [lastRead, setLastRead] = useState<ReadingHistoryItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgErrorCount, setImgErrorCount] = useState(0);

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    setError(null);
    setBookmarked(isBookmarked(url));

    const history = getReadingHistory();
    const existing = history.find((h) => h.url === url);
    if (existing) setLastRead(existing);

    fetch(`/api/episodes?url=${encodeURIComponent(url)}&page=1`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat detail seri');
        return res.json();
      })
      .then((data) => {
        setDetail(data);
        setEpisodes(data.episodesList || []);
        setHasMore(data.hasNext);
        setPage(1);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Gagal memuat informasi seri dari sumber data.');
        setLoading(false);
      });
  }, [url]);

  const handleBookmarkToggle = () => {
    if (!url) return;
    const newState = toggleBookmark({
      titleNo: detail?.titleNo || 0,
      title: detail?.title || titleParam || '',
      url,
      thumbnail: detail?.thumbnail || thumbParam || null,
      author: detail?.author || null,
      genre: detail?.genre || null,
    });
    setBookmarked(newState);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadMore = () => {
    if (!url || !hasMore || loadingMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    fetch(`/api/episodes?url=${encodeURIComponent(url)}&page=${nextPage}`)
      .then((res) => res.json())
      .then((data) => {
        setEpisodes((prev) => [...prev, ...(data.episodesList || [])]);
        setHasMore(data.hasNext);
        setPage(nextPage);
        setLoadingMore(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingMore(false);
      });
  };

  if (!url) {
    return (
      <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] text-center">
        <p className="text-sm text-[var(--text-secondary)]">Parameter URL tidak ditemukan.</p>
        <Link href="/" className="btn-ink mt-4 text-sm">
          <span className="dot" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  if (loading && !detail && !titleParam) {
    return (
      <div className="flex flex-col gap-8 animate-pulse">
        <div className="h-80 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-color)]" />
        <div className="h-96 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)]" />
      </div>
    );
  }

  if (error && !detail) {
    return (
      <div className="p-10 rounded-2xl bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] text-center flex flex-col items-center justify-center gap-3">
        <AlertCircle size={32} className="text-[var(--accent)]" />
        <h2 className="font-grotesk text-xl font-bold text-[var(--text-primary)]">
          Gagal Memuat Seri
        </h2>
        <p className="text-sm text-[var(--text-secondary)] max-w-sm">
          {error || 'Data tidak tersedia.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="btn-ink mt-2 text-sm"
        >
          <span className="dot" aria-hidden="true" />
          <span>Muat Ulang</span>
        </button>
      </div>
    );
  }

  const displayTitle = detail?.title || titleParam || 'UYNovel Series';
  const displaySynopsis = detail?.synopsis;
  const displayAuthor = detail?.author;

  const candidateCovers = [
    detail?.thumbnail,
    thumbParam,
    episodes[0]?.thumbnail,
  ].filter(Boolean) as string[];

  const activeCoverSrc = candidateCovers[imgErrorCount] || null;

  const sortedEpisodes = [...episodes].sort((a, b) => {
    const noA = Number(a.episodeNo) || 0;
    const noB = Number(b.episodeNo) || 0;
    return sortAsc ? noA - noB : noB - noA;
  });

  const firstEpisode = episodes.length > 0 ? episodes[episodes.length - 1] : null;
  const targetEpisode = lastRead
    ? { url: lastRead.episodeUrl, episodeNo: lastRead.episodeNo, title: lastRead.episodeTitle }
    : firstEpisode;

  return (
    <div className="flex flex-col gap-10">
      {/* TOP BAR ACTIONS */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1.5 cursor-pointer"
        >
          <ArrowLeft size={15} />
          <span>Kembali</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Bagikan tautan"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check size={13} className="text-[var(--accent)]" />
            ) : (
              <Share2 size={13} />
            )}
            <span>{copied ? 'Tersalin' : 'Bagikan'}</span>
          </button>

          <button
            type="button"
            onClick={handleBookmarkToggle}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
              bookmarked
                ? 'bg-[var(--text-primary)] text-[var(--bg-main)]'
                : 'bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] text-[var(--text-primary)]'
            }`}
          >
            {bookmarked ? (
              <>
                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                <BookmarkCheck size={13} />
              </>
            ) : (
              <Bookmark size={13} />
            )}
            <span>{bookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>
      </div>

      {/* EDITORIAL SERIES DOSSIER */}
      <section className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[var(--rule-strong)] p-6 sm:p-10">
        <div className="flex flex-col md:flex-row gap-8 sm:gap-10 items-center md:items-start">
          {/* FRAMED COVER */}
          <div className="shot-frame relative w-44 sm:w-56 aspect-[3/4] overflow-hidden bg-[var(--bg-elevated)] shrink-0">
            {activeCoverSrc ? (
              <img
                src={`/api/image-proxy?url=${encodeURIComponent(activeCoverSrc)}`}
                alt={displayTitle}
                onError={() => {
                  if (imgErrorCount < candidateCovers.length - 1) {
                    setImgErrorCount((prev) => prev + 1);
                  }
                }}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                <BookOpen size={40} className="text-[var(--text-muted)] opacity-40 mb-2" />
                <span className="font-grotesk text-xs font-medium text-[var(--text-muted)] line-clamp-2">
                  {displayTitle}
                </span>
              </div>
            )}
          </div>

          {/* SERIES DETAILS */}
          <div className="flex flex-col flex-1 text-center md:text-left items-center md:items-start min-w-0">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
              <span className="eyebrow-label">
                {[detail?.genre, detail?.status].filter(Boolean).join(' · ') || 'Seri Pilihan'}
              </span>
            </div>

            <h1 className="editorial-display text-3xl sm:text-5xl md:text-6xl mb-2">
              {displayTitle}
            </h1>

            {displayAuthor && (
              <p className="font-grotesk text-sm sm:text-base text-[var(--text-secondary)] mb-5">
                Karya{' '}
                <strong className="text-[var(--text-primary)] font-semibold">
                  {displayAuthor}
                </strong>
              </p>
            )}

            {/* EDITORIAL METRICS STRIP */}
            {(detail?.rating || detail?.subscribers || detail?.day) && (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 py-2.5 px-4 rounded-full bg-[var(--bg-main)] border border-[var(--border-color)] font-mono-label text-[11.5px] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-5">
                {detail?.rating && (
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-ink)] font-semibold">
                    <Star size={13} className="fill-current" />
                    <span>{detail.rating}</span>
                  </span>
                )}
                {detail?.subscribers && (
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={13} />
                    <span>{detail.subscribers} Pembaca</span>
                  </span>
                )}
                {detail?.day && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} />
                    <span>{detail.day}</span>
                  </span>
                )}
              </div>
            )}

            {/* SYNOPSIS */}
            {displaySynopsis && (
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-7 max-w-2xl">
                {displaySynopsis}
              </p>
            )}

            {/* CTA & HANDWRITTEN NOTE */}
            {targetEpisode && (
              <div className="mt-auto flex flex-wrap items-center justify-center md:justify-start gap-5">
                <Link
                  href={`/read?url=${encodeURIComponent(
                    targetEpisode.url
                  )}&series=${encodeURIComponent(url)}&title=${encodeURIComponent(displayTitle)}`}
                  className="btn-ink"
                >
                  <span className="dot" aria-hidden="true" />
                  <Play size={15} fill="currentColor" />
                  <span>
                    {lastRead ? `Lanjutkan Bab #${lastRead.episodeNo}` : 'Mulai Membaca'}
                  </span>
                </Link>

                <span className="hand-aside">langsung baca, bebas iklan!</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* EPISODE LIST SECTION */}
      <section className="flex flex-col gap-5">
        <div className="border-t-2 border-[var(--rule-strong)] pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="eyebrow-label">Daftar Bab</span>
            <div className="flex items-baseline gap-3 mt-1">
              <h2 className="editorial-display text-3xl sm:text-5xl">
                Pilih episode.
              </h2>
              <span className="mono-meta text-[11px]">
                ({episodes.length} dimuat)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSortAsc(!sortAsc)}
            className="inline-flex items-center gap-2 self-start sm:self-auto h-9 px-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ArrowUpDown size={13} className="text-[var(--accent)]" />
            <span>{sortAsc ? 'Terlama → Terbaru' : 'Terbaru → Terlama'}</span>
          </button>
        </div>

        {/* EPISODE ROWS */}
        <div className="flex flex-col divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
          {sortedEpisodes.map((ep: any, idx: number) => {
            const isLastReadEp = lastRead?.episodeUrl === ep.url;
            const epNum = String(ep.episodeNo || idx + 1).padStart(2, '0');

            return (
              <Link
                key={ep.url || idx}
                href={`/read?url=${encodeURIComponent(ep.url)}&series=${encodeURIComponent(
                  url
                )}&title=${encodeURIComponent(displayTitle)}`}
                className={`flex items-center gap-3.5 sm:gap-5 py-3.5 px-2 sm:px-3 transition-colors group ${
                  isLastReadEp
                    ? 'bg-[var(--bg-surface)]'
                    : 'hover:bg-[var(--bg-surface)]/70'
                }`}
              >
                {/* NUMBER */}
                <span className="font-mono-label text-xs sm:text-sm text-[var(--accent-ink)] w-9 shrink-0">
                  #{epNum}
                </span>

                {/* THUMBNAIL */}
                <div className="relative w-20 sm:w-28 aspect-video rounded-xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-color)] shrink-0">
                  {ep.thumbnail ? (
                    <img
                      src={`/api/image-proxy?url=${encodeURIComponent(ep.thumbnail)}`}
                      alt={ep.title || 'Episode'}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen size={16} className="text-[var(--text-muted)] opacity-40" />
                    </div>
                  )}
                </div>

                {/* EPISODE INFO */}
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-grotesk font-semibold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors line-clamp-1">
                      {ep.title}
                    </h3>
                    {isLastReadEp && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-label text-[10px] uppercase tracking-[0.1em] bg-[var(--text-primary)] text-[var(--bg-main)] shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                        Terakhir Dibaca
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mt-1">
                    {ep.date && <span>{ep.date}</span>}
                    {ep.likes && (
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                        <Heart size={11} className="text-[var(--accent)] fill-[var(--accent)]" />
                        <span>{ep.likes}</span>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* LOAD MORE */}
        {hasMore && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              className="btn-paper w-full sm:w-auto disabled:opacity-50"
            >
              <span>
                {loadingMore ? 'Memuat Episode Lainnya...' : 'Muat Lebih Banyak Episode'}
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default function DetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-6 sm:py-8">
        <Suspense
          fallback={
            <div className="flex flex-col gap-6 animate-pulse">
              <div className="h-64 rounded-3xl bg-[var(--bg-surface)]" />
              <div className="h-96 rounded-2xl bg-[var(--bg-surface)]" />
            </div>
          }
        >
          <DetailContent />
        </Suspense>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
