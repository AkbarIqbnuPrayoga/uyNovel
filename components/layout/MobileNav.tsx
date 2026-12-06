'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Flame, Feather } from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();

  const links = [
    { label: 'Beranda', href: '/', icon: Home, exact: true },
    { label: 'Jelajah', href: '/search', icon: Compass, exact: false },
    { label: 'Trending', href: '/#trending', icon: Flame, exact: false },
    { label: 'Tentang', href: '/#tentang', icon: Feather, exact: false },
  ];

  return (
    <nav
      aria-label="Navigasi bawah seluler"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-main)]/95 backdrop-blur-md border-t-2 border-[var(--rule-strong)] px-3 py-2 flex items-center justify-around transition-colors"
    >
      {links.map((link) => {
        const isActive = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href) && !link.href.includes('#');
        const Icon = link.icon;

        return (
          <Link
            key={link.label}
            href={link.href}
            className={`relative flex flex-col items-center gap-1 py-1 px-3 rounded-lg transition-colors ${
              isActive
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <Icon size={18} strokeWidth={isActive ? 2.4 : 1.9} />
              {isActive && (
                <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[var(--accent)]" />
              )}
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.12em]">
              {link.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
