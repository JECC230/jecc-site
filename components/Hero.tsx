'use client';

import { useEffect, useState } from 'react';
import Link from './ui/LocaleLink';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { SITE } from '@/lib/data';
import { useLanguage } from '@/app/providers';
import Badge from './ui/Badge';
import { NavigationArrowIcon, TerminalPromptIcon, WaveformIcon } from './ui/icons';

const BADGE_ICONS = {
  location: NavigationArrowIcon,
  live: WaveformIcon,
  available: TerminalPromptIcon,
} as const;

// CSS, and movement only: the text is painted with the HTML instead of waiting,
// invisible, for the JavaScript to load.
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

export default function Hero() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const roles = t.hero.roles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    // Under reduced motion the first role simply stays.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -80, immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative flex min-h-[92svh] items-center overflow-hidden">
      <div className="section-shell !pb-24 !pt-28">
        <div {...rise(0)} className="animate-rise motion-reduce:animate-none mb-8 flex flex-wrap gap-2">
          {t.hero.badges.map((badge) => {
            const Icon = BADGE_ICONS[badge.id as keyof typeof BADGE_ICONS];
            return (
              <Badge key={badge.id} className="gap-1.5 text-zinc-600 dark:text-zinc-300">
                <Icon className="h-3.5 w-3.5 text-red-700 dark:text-red-400" />
                {badge.label}
              </Badge>
            );
          })}
        </div>

        <h1 {...rise(0.08)} className="animate-rise motion-reduce:animate-none text-7xl font-semibold tracking-tighter sm:text-8xl md:text-9xl">
          <span className="bg-gradient-to-b from-zinc-950 to-zinc-600 bg-clip-text text-transparent dark:from-white dark:to-zinc-300">
            {SITE.name}
          </span>
        </h1>

        <div {...rise(0.16)} className="animate-rise motion-reduce:animate-none mt-5 h-9 text-xl font-medium tracking-tight sm:text-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              data-text={roles[roleIndex]}
              className="text-shimmer inline-block"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <p {...rise(0.24)} className="animate-rise motion-reduce:animate-none mt-6 max-w-2xl text-lg leading-relaxed text-zinc-800 dark:text-zinc-100 sm:text-xl">
          {t.hero.tagline}
        </p>

        <div {...rise(0.32)} className="animate-rise motion-reduce:animate-none mt-10 flex flex-wrap items-center gap-3">
          <Link href="/tech" className="btn-shimmer">
            {t.hero.ctaProjects}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-black/5 px-6 py-3 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <Mail className="h-4 w-4" />
            {t.hero.ctaContact}
          </Link>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo('categories')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col md:flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300"
      >
        {t.hero.scrollHint}
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </motion.button>
    </section>
  );
}
