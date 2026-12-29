'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { dictionaries, type Dictionary, type Lang } from '@/lib/i18n';

// ---------------------------------------------------------------------------
// Theme (system-aware, zero-flash — the blocking script in components/SiteShell.tsx
// already applies the right class before paint; this just keeps React state
// and localStorage in sync so the toggle works).
// ---------------------------------------------------------------------------
type Theme = 'light' | 'dark';

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('jecc-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Starts at the same fixed value the server renders, then corrects itself
  // right after mount — never during the initial render, so server and
  // client agree on the first paint and React never sees a hydration
  // mismatch (the blocking script in layout.tsx already set the right CSS
  // class before paint, so there's no visual flash either way).
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(getInitialTheme());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('jecc-theme', theme);
  }, [theme, mounted]);

  // Follow the OS preference live, unless the visitor already picked one manually.
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('jecc-theme-manual')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const toggleTheme = useCallback(() => {
    window.localStorage.setItem('jecc-theme-manual', '1');
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within Providers');
  return ctx;
}

// ---------------------------------------------------------------------------
// Language: fixed by the URL. Each root layout passes its own, so the exported
// HTML is already in the right language and nothing changes after hydration.
// ---------------------------------------------------------------------------
const LanguageContext = createContext<{ lang: Lang; t: Dictionary } | null>(null);

function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, t: dictionaries[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within Providers');
  return ctx;
}

export function Providers({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider lang={lang}>
        {/* Framer drops movement and keeps fades when the OS asks for less motion. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
