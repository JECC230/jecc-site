import { Geist, Geist_Mono } from 'next/font/google';
import '@/app/globals.css';
import { Providers } from '@/app/providers';
import PageTransition from '@/app/page-transition';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveBackground from '@/components/InteractiveBackground';
import SmoothScroll from '@/components/SmoothScroll';
import SocialDock from '@/components/SocialDock';
import type { Lang } from '@/lib/i18n';
import { HTML_LANG } from '@/lib/locale';
import LanguageNotice from './LanguageNotice';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

// Runs before hydration: applies the right theme class immediately (no flash).
const noFlashScript = `
(function () {
  try {
    var theme = localStorage.getItem('jecc-theme');
    if (!theme) {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {}
})();
`;

// The whole document. Each language has its own root layout, app/(en)/ and
// app/(es)/, so <html lang> is right in the exported HTML; both render this.
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]} suppressHydrationWarning>
      {/* This is the root layout's own <head>, only in another file. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans font-medium antialiased`} suppressHydrationWarning>
        <Providers lang={lang}>
          <SmoothScroll>
            <InteractiveBackground />
            <Navbar />
            <LanguageNotice />
            <main className="relative z-10">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <SocialDock />
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  );
}
