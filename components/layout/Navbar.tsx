'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Sun, Moon, Menu, X, Download } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { getBookmarks, getReadingHistory } from '@/lib/storage';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkCount, setBookmarkCount] = useState(0);
  const [historyCount, setHistoryCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateCounts = () => {
      setBookmarkCount(getBookmarks().length);
      setHistoryCount(getReadingHistory().length);
    };
    updateCounts();

    window.addEventListener('uynovel-bookmarks-updated', updateCounts);
    window.addEventListener('uynovel-history-updated', updateCounts);

    return () => {
      window.removeEventListener('uynovel-bookmarks-updated', updateCounts);
      window.removeEventListener('uynovel-history-updated', updateCounts);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === '/' && !isInput) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Beranda', href: '/' },
    { label: 'Jelajah', href: '/search' },
    { label: 'Trending', href: '/#trending' },
    { label: 'Tentang', href: '/#tentang' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--bg-main)]/95 backdrop-blur-md pt-3 sm:pt-4 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 pb-3.5 border-b-2 border-[var(--rule-strong)]">
          {/* BRAND MARK */}
          <Link
            href="/"
            aria-label="UYNovel, halaman utama"
            className="inline-flex items-center gap-3 min-h-[44px] group"
          >
            <div
              className={`w-9 h-9 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-main)] flex flex-col items-center justify-center shrink-0 transition-transform duration-300 ${
                scrolled ? 'scale-90' : 'scale-100'
              } group-hover:-rotate-3`}
            >
              <span className="font-serif-display font-bold text-sm leading-none tracking-tight">
                UY
              </span>
              <span className="w-4 h-[2.5px] rounded-full bg-[var(--accent)] mt-0.5 -rotate-3" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-grotesk font-bold text-xl sm:text-[22px] tracking-[-0.02em] text-[var(--text-primary)]">
                UYNovel
              </span>
              <span className="hidden lg:inline-block font-hand font-bold text-lg text-[var(--accent-ink)] -rotate-3 select-none">
                edisi kertas
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href) && !link.href.includes('#');

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center justify-center min-h-[42px] px-3 font-mono-label text-[12.5px] tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-2 underline-offset-[7px]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline hover:decoration-[var(--accent)] hover:decoration-2 hover:underline-offset-[7px]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center gap-2">
            {/* Quick Search Pill (Desktop/Tablet) */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari webtoon atau manga"
              className="hidden sm:inline-flex items-center gap-2.5 h-10 px-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Search size={14} className="text-[var(--accent)]" />
              <span className="font-mono-label text-[11.5px] tracking-[0.1em] uppercase">
                Cari cerita
              </span>
              <kbd className="hidden lg:inline-block ml-1 px-1.5 py-0.5 font-mono-label text-[10px] bg-[var(--bg-elevated)] text-[var(--text-muted)] rounded border border-[var(--border-color)]">
                /
              </kbd>
            </button>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari judul"
              className="sm:hidden w-10 h-10 inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--rule-strong)] transition-colors cursor-pointer"
            >
              <Search size={17} />
            </button>

            {/* Paper / Ink Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Ganti ke mode ${theme === 'dark' ? 'kertas terang' : 'tinta malam'}`}
              title={`Mode ${theme === 'dark' ? 'Kertas Terang' : 'Tinta Malam'}`}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--rule-strong)] text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun size={17} className="text-[var(--accent)]" />
              ) : (
                <Moon size={17} className="text-[var(--text-primary)]" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu navigasi"
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-main)] transition-transform active:scale-95 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* QUICK SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/55 backdrop-blur-xs">
          <div
            className="w-full max-w-xl bg-[var(--bg-surface)] rounded-2xl border-2 border-[var(--rule-strong)] shadow-2xl p-5 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="eyebrow-label">Pencarian Cepat</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="font-mono-label text-[11px] uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                ESC · Tutup
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b-2 border-[var(--rule-strong)] pb-3 pt-1"
            >
              <Search size={20} className="text-[var(--accent)] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Ketik judul webtoon, manga, atau cerita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-[var(--text-primary)] placeholder-[var(--text-muted)] font-grotesk text-base sm:text-lg outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-1 cursor-pointer"
                >
                  Hapus
                </button>
              )}
            </form>

            <div className="pt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mr-1">
                Populer:
              </span>
              {['Tower of God', 'Omniscient Reader', 'Lookism', 'Eleceed'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    router.push(`/search?q=${encodeURIComponent(item)}`);
                    setSearchOpen(false);
                  }}
                  className="px-3 py-1 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--bg-main)] font-mono-label text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="fixed inset-0 -z-10" onClick={() => setSearchOpen(false)} />
        </div>
      )}

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border-b-2 border-[var(--rule-strong)] bg-[var(--bg-surface)] p-4 rounded-b-2xl flex flex-col gap-4 shadow-xl">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[var(--bg-main)] border border-[var(--border-color)]"
            >
              <Search size={16} className="text-[var(--accent)] shrink-0" />
              <input
                type="text"
                placeholder="Cari judul komik..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-[var(--text-primary)] placeholder-[var(--text-muted)]"
              />
            </form>

            <div className="flex flex-col divide-y divide-[var(--border-color)]">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3 font-grotesk font-semibold text-base ${
                      isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-label text-xs text-[var(--accent-ink)]">
                        0{idx + 1}
                      </span>
                      <span>{link.label}</span>
                    </div>
                    <span className="font-mono-label text-xs text-[var(--text-muted)]">→</span>
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('uynovel-open-install-prompt'));
              }}
              className="btn-ink w-full justify-center text-sm"
            >
              <span className="dot" aria-hidden="true" />
              <Download size={15} />
              <span>Pasang Aplikasi</span>
            </button>

            <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between mono-meta text-[11px]">
              <span>{bookmarkCount} Tersimpan</span>
              <span>{historyCount} Riwayat Baca</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
