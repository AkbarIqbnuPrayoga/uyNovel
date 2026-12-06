'use client';

import { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUp, BookOpen, Sliders } from 'lucide-react';
import {
  saveReadingHistory,
  getReaderSettings,
  saveReaderSettings,
  ReaderSettings,
} from '@/lib/storage';

function ReadContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const url = searchParams.get('url');
  const seriesUrl = searchParams.get('series') || '';
  const seriesTitle = searchParams.get('title') || 'UYNovel Reader';

  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [readerSettings, setReaderSettings] = useState<ReaderSettings>(getReaderSettings());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  const epMatch = url?.match(/episode_no=(\d+)/);
  const episodeNo = epMatch ? parseInt(epMatch[1], 10) : 1;

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    setError(null);

    fetch(`/api/read?url=${encodeURIComponent(url)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat halaman episode');
        return res.json();
      })
      .then((data) => {
        setImages(data.images || []);
        setLoading(false);

        if (seriesUrl) {
          saveReadingHistory({
            titleNo: parseInt(url.match(/title_no=(\d+)/)?.[1] || '0', 10),
            title: seriesTitle,
            url: seriesUrl,
            thumbnail: data.images?.[0] || null,
            episodeNo,
            episodeTitle: `Episode ${episodeNo}`,
            episodeUrl: url,
            lastReadAt: Date.now(),
          });
        }
      })
      .catch((err) => {
        console.error(err);
        setError(
          'Tidak dapat mengambil gambar episode. Episode ini mungkin memerlukan login di platform aslinya atau koneksi terputus.'
        );
        setLoading(false);
      });
  }, [url, seriesUrl, seriesTitle, episodeNo]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (currentScrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }

      setShowScrollTop(currentScrollY > 400);

      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setHeaderVisible(false);
        setSettingsOpen(false);
      } else {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updateSettings = (partial: Partial<ReaderSettings>) => {
    const updated = { ...readerSettings, ...partial };
    setReaderSettings(updated);
    saveReaderSettings(updated);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!url) {
    return (
      <div className="p-8 max-w-lg mx-auto text-center bg-[var(--bg-surface)] rounded-2xl border-2 border-[var(--rule-strong)] my-12">
        <p className="text-sm text-[var(--text-secondary)]">URL episode tidak disediakan.</p>
        <Link href="/" className="btn-ink mt-4 text-sm">
          <span className="dot" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  const getWidthClass = () => {
    switch (readerSettings.width) {
      case 'narrow':
        return 'max-w-xl';
      case 'standard':
        return 'max-w-2xl';
      case 'wide':
        return 'max-w-4xl';
      case 'full':
        return 'max-w-full';
      default:
        return 'max-w-2xl';
    }
  };

  const getBgClass = () => {
    switch (readerSettings.background) {
      case 'black':
        return 'bg-black text-[#eeeae1]';
      case 'paper':
        return 'bg-[#eeeae1] text-[#151412]';
      case 'midnight':
      default:
        return 'bg-[#151412] text-[#eeeae1]';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors ${getBgClass()}`}>
      {/* FLOATING EDITORIAL READER HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#151412]/92 border-b border-[#3b3833] px-4 sm:px-6 py-2.5 flex items-center justify-between text-[#eeeae1] transition-transform duration-300 ${
          headerVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (seriesUrl) {
                router.push(`/detail?url=${encodeURIComponent(seriesUrl)}`);
              } else {
                router.back();
              }
            }}
            className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Kembali ke seri"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex flex-col min-w-0">
            <h1 className="font-grotesk text-xs sm:text-sm font-semibold truncate leading-tight">
              {seriesTitle}
            </h1>
            <span className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#f0461e] truncate">
              Bab #{String(episodeNo).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#3b3833] hover:border-[#eeeae1] font-mono-label text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
            aria-label="Pengaturan pembaca"
          >
            <Sliders size={14} className="text-[#f0461e]" />
            <span className="hidden sm:inline">Tampilan</span>
          </button>
        </div>

        {/* VERMILION PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/10">
          <div
            className="h-full bg-[#f0461e] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* SETTINGS PANEL */}
      {settingsOpen && (
        <div className="fixed top-14 right-4 z-50 w-76 bg-[#1e1c19] border-2 border-[#eeeae1] rounded-2xl shadow-2xl p-4 text-[#eeeae1]">
          <div className="flex items-center justify-between border-b border-[#3b3833] pb-2.5 mb-3.5">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#f0461e]">
              Pengaturan Baca
            </span>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="font-mono-label text-[11px] uppercase tracking-wider text-[#a8a296] hover:text-[#eeeae1] cursor-pointer"
            >
              Tutup
            </button>
          </div>

          <div className="flex flex-col gap-4 text-xs">
            {/* WIDTH */}
            <div className="flex flex-col gap-2">
              <span className="font-mono-label text-[10.5px] uppercase tracking-[0.12em] text-[#a8a296]">
                Lebar Panel Komik
              </span>
              <div className="grid grid-cols-4 gap-1 bg-[#151412] p-1 rounded-full border border-[#3b3833]">
                {(['narrow', 'standard', 'wide', 'full'] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => updateSettings({ width: w })}
                    className={`py-1.5 rounded-full text-center font-mono-label text-[11px] uppercase transition-colors cursor-pointer ${
                      readerSettings.width === w
                        ? 'bg-[#eeeae1] text-[#151412] font-semibold'
                        : 'text-[#a8a296] hover:text-[#eeeae1]'
                    }`}
                  >
                    {w === 'narrow' ? 'S' : w === 'standard' ? 'M' : w === 'wide' ? 'L' : 'Penuh'}
                  </button>
                ))}
              </div>
            </div>

            {/* BACKGROUND */}
            <div className="flex flex-col gap-2">
              <span className="font-mono-label text-[10.5px] uppercase tracking-[0.12em] text-[#a8a296]">
                Warna Latar
              </span>
              <div className="grid grid-cols-3 gap-1 bg-[#151412] p-1 rounded-full border border-[#3b3833]">
                {[
                  { id: 'midnight', label: 'Tinta' },
                  { id: 'black', label: 'Pekat' },
                  { id: 'paper', label: 'Kertas' },
                ].map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => updateSettings({ background: bg.id as any })}
                    className={`py-1.5 rounded-full text-center font-mono-label text-[11px] uppercase transition-colors cursor-pointer ${
                      readerSettings.background === bg.id
                        ? 'bg-[#f0461e] text-[#151412] font-semibold'
                        : 'text-[#a8a296] hover:text-[#eeeae1]'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEWER CONTENT */}
      <main className="flex-1 flex flex-col items-center pt-14 pb-20 w-full">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
            <div className="w-9 h-9 border-3 border-[#f0461e] border-t-transparent rounded-full animate-spin" />
            <p className="font-mono-label text-xs uppercase tracking-[0.14em] opacity-70">
              Menyiapkan lembaran episode...
            </p>
          </div>
        ) : error ? (
          <div className="p-8 max-w-md mx-auto my-12 text-center rounded-2xl bg-[#1e1c19] border-2 border-[#eeeae1] flex flex-col items-center gap-3 text-[#eeeae1]">
            <p className="text-sm font-medium leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eeeae1] text-[#151412] font-grotesk text-xs font-semibold cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#f0461e]" />
              <span>Muat Ulang</span>
            </button>
          </div>
        ) : images.length === 0 ? (
          <div className="p-8 max-w-md mx-auto my-12 text-center rounded-2xl bg-[#1e1c19] border-2 border-[#eeeae1] flex flex-col items-center gap-3 text-[#eeeae1]">
            <BookOpen size={32} className="text-[#f0461e]" />
            <h3 className="font-grotesk text-base font-bold">Tidak Ada Gambar Dimuat</h3>
            <p className="text-xs text-[#cfc9bc] leading-relaxed">
              Episode ini mungkin merupakan episode berbayar atau memerlukan otentikasi pada platform sumber aslinya.
            </p>
            {seriesUrl && (
              <Link
                href={`/detail?url=${encodeURIComponent(seriesUrl)}`}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eeeae1] text-[#151412] font-grotesk text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-[#f0461e]" />
                <span>Pilih Episode Lain</span>
              </Link>
            )}
          </div>
        ) : (
          <div className={`w-full ${getWidthClass()} flex flex-col mx-auto select-none shadow-2xl`}>
            {images.map((img, idx) => (
              <img
                key={idx}
                src={`/api/image-proxy?url=${encodeURIComponent(img)}`}
                alt={`Halaman ${idx + 1}`}
                className="w-full h-auto block"
                loading="lazy"
              />
            ))}

            {/* END OF EPISODE EDITORIAL CARD */}
            <div className="p-8 sm:p-10 text-center flex flex-col items-center justify-center gap-3 bg-[#1e1c19] text-[#eeeae1] rounded-2xl m-4 border-2 border-[#3b3833]">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#f0461e]">
                Akhir Bab #{String(episodeNo).padStart(2, '0')}
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold">
                Selesai dibaca.
              </h2>
              <p className="font-hand text-2xl text-[#f0461e] -rotate-2">
                terima kasih sudah membaca di UYNovel!
              </p>

              {seriesUrl && (
                <Link
                  href={`/detail?url=${encodeURIComponent(seriesUrl)}`}
                  className="mt-3 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#eeeae1] hover:bg-white text-[#151412] font-grotesk text-sm font-semibold transition-transform hover:-translate-y-0.5"
                >
                  <span className="w-2 h-2 rounded-full bg-[#f0461e]" />
                  <span>Kembali ke Daftar Episode</span>
                </Link>
              )}

              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9c9689] mt-3">
                UYNovel · Karya Akbar Iqbnu Prayoga
              </p>
            </div>
          </div>
        )}
      </main>

      {/* FLOATING SCROLL TO TOP */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#151412] text-[#eeeae1] border-2 border-[#f0461e] flex items-center justify-center shadow-xl hover:-translate-y-0.5 transition-transform z-40 cursor-pointer"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </div>
  );
}

export default function ReadPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#151412] flex items-center justify-center text-[#eeeae1]">
          <div className="w-8 h-8 border-3 border-[#f0461e] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ReadContent />
    </Suspense>
  );
}
