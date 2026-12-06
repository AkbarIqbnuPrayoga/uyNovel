import type { Metadata, Viewport } from 'next';
import { Newsreader, Inter, Space_Grotesk, JetBrains_Mono, Caveat } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { PwaInstallPrompt } from '@/components/pwa/PwaInstallPrompt';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
  weight: ['600', '700'],
});

export const metadata: Metadata = {
  title: 'UYNovel — Ruang Baca Webtoon, Manga & Novel Bergaya Kertas',
  description:
    'Temukan dan baca webtoon, manga, dan komik pilihan tanpa gangguan iklan dalam balutan estetika kertas editorial yang hangat. Dirancang oleh Akbar Iqbnu Prayoga.',
  manifest: '/manifest.json',
  applicationName: 'UYNovel',
  authors: [{ name: 'Akbar Iqbnu Prayoga' }],
  creator: 'Akbar Iqbnu Prayoga',
  publisher: 'Akbar Iqbnu Prayoga',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'UYNovel',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eeeae1' },
    { media: '(prefers-color-scheme: dark)', color: '#151412' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${newsreader.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="UYNovel" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('uynovel-theme');
                  var theme = (saved === 'dark' || saved === 'light') ? saved : 'light';
                  var root = document.documentElement;
                  if (theme === 'dark') {
                    root.classList.add('dark');
                    root.classList.remove('light');
                    root.setAttribute('data-theme', 'dark');
                    root.style.colorScheme = 'dark';
                  } else {
                    root.classList.remove('dark');
                    root.classList.add('light');
                    root.setAttribute('data-theme', 'light');
                    root.style.colorScheme = 'light';
                  }
                } catch(e) {}

                window.__uynovelDeferredPrompt = null;
                window.addEventListener('beforeinstallprompt', function(e) {
                  e.preventDefault();
                  window.__uynovelDeferredPrompt = e;
                });
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <PwaInstallPrompt />
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('UYNovel PWA ServiceWorker Registered: ', registration.scope);
                  }).catch(function(err) {
                    console.warn('UYNovel PWA ServiceWorker Registration note: ', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
