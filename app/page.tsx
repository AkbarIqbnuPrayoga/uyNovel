'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { HeroSection, FeaturedSeriesItem } from '@/components/home/HeroSection';
import { TrendingSection } from '@/components/home/TrendingSection';
import { ContinueReadingSection } from '@/components/home/ContinueReadingSection';
import { EditorialIdentitySection } from '@/components/home/EditorialIdentitySection';

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState<FeaturedSeriesItem[]>([]);

  useEffect(() => {
    fetch('/api/trending?day=trending')
      .then((res) => res.json())
      .then((data) => {
        if (data.items && data.items.length > 0) {
          setFeaturedItems(data.items.slice(0, 2));
        }
      })
      .catch((err) => {
        console.error('Error fetching featured items:', err);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-6 sm:py-8 flex flex-col gap-6 sm:gap-10">
        {/* HERO SECTION */}
        <HeroSection featuredItems={featuredItems} />

        {/* CONTINUE READING (IF USER HAS HISTORY) */}
        <ContinueReadingSection />

        {/* TRENDING CATALOG SECTION */}
        <TrendingSection />

        {/* EDITORIAL IDENTITY & CREATOR SECTION */}
        <EditorialIdentitySection />
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
