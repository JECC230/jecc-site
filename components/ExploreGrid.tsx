'use client';

import Link from './ui/LocaleLink';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CARS, PROJECTS } from '@/lib/data';
import { DISCOGRAPHY } from '@/lib/discography';
import { formatEventDate, sortedPastEvents } from '@/lib/events';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import SectionHeading from './ui/SectionHeading';
import SmartImage from './ui/SmartImage';

const MUTED = 'text-zinc-600 dark:text-zinc-300';

// The heading link covers the whole tile; links inside a tile sit above it.
function Tile({ href, title, teaser, className, index, children }: {
  href: string;
  title: string;
  teaser: string;
  className?: string;
  index: number;
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      className={className}
    >
      <div className="glass-card group relative flex h-full flex-col p-6 active:scale-[0.985] max-md:border-black/10 max-md:bg-gradient-to-br max-md:from-white max-md:to-red-50 max-md:p-5 max-md:shadow-[0_20px_40px_-22px_rgba(220,38,38,0.45)] max-md:dark:border-white/10 max-md:dark:from-zinc-900 max-md:dark:to-red-950/40 motion-reduce:transform-none motion-reduce:transition-none sm:p-8">
        <h3 className="text-2xl">
          <Link href={href} className="inline-flex items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-red-600 dark:focus-visible:after:ring-red-400">
            {title}
            <ArrowRight className="h-5 w-5 text-red-700 transition-transform group-hover:translate-x-1 motion-reduce:transform-none dark:text-red-400" aria-hidden />
          </Link>
        </h3>
        <p className={cn('mt-2 max-w-md text-base', MUTED)}>{teaser}</p>
        <div className="mt-auto pt-6">{children}</div>
      </div>
    </motion.article>
  );
}

// "Explore": each facet with something real from its section, not just a link.
export default function ExploreGrid() {
  const { t, lang } = useLanguage();
  const e = t.home.explore;
  const lastGig = sortedPastEvents()[0];

  return (
    <section id="explore" className="section-shell !pt-16 sm:!pt-20">
      <SectionHeading kicker={t.home.kicker} title={t.home.exploreTitle} intro={t.home.exploreIntro} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tile index={0} href="/car" title={t.home.cards.car.title} teaser={e.car} className="lg:col-span-2">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CARS.map((car) => (
              <li key={car.id}>
                <SmartImage src={car.cover} alt={`${car.name} ${car.year}, ${t.auto.colors[car.color.id]}`} width={1400} height={1050} wrapperClassName="aspect-[4/3] w-full overflow-hidden rounded-2xl" className="h-full w-full object-cover" />
                <p className="mt-3 font-semibold">
                  {car.year} {car.name}
                </p>
                <p className={cn('text-sm', MUTED)}>
                  {car.engine} · {t.auto.colors[car.color.id]} · {car.modCategories.reduce((sum, group) => sum + group.modIds.length, 0)} {e.mods}
                </p>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile index={1} href="/tech" title={t.home.cards.tech.title} teaser={t.home.cards.tech.teaser}>
          <ul className="space-y-3">
            {PROJECTS.filter((project) => project.live).map((project) => (
              <li key={project.id}>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${t.projectsHub.open}: ${project.title}`}
                  className="relative z-10 flex items-center gap-3 rounded-2xl bg-black/5 p-2 pr-4 text-sm font-semibold transition-colors hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  {project.image && <img src={project.image} alt="" loading="lazy" width={1200} height={750} className="h-12 w-20 rounded-xl object-cover object-top" />}
                  <span className="flex-1">{project.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile index={2} href="/media" title={t.home.cards.media.title} teaser={t.home.cards.media.teaser}>
          <SmartImage src="/assets/gigs/panorama-azotea-2026-11-02.webp" alt={e.mediaAlt} width={1200} height={1200} wrapperClassName="aspect-[4/3] w-full overflow-hidden rounded-2xl" className="h-full w-full object-cover" />
        </Tile>

        <Tile index={3} href="/dj" title={t.home.cards.dj.title} teaser={t.home.cards.dj.teaser} className="lg:col-span-2">
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {DISCOGRAPHY.slice(0, 5).map((release, i) => (
              <li key={release.title} className={i > 2 ? 'hidden sm:block' : undefined}>
                <SmartImage src={release.cover} alt={`${t.music.coverAlt}: ${release.title}`} width={640} height={640} wrapperClassName="aspect-square w-full overflow-hidden rounded-xl" className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <p className="text-sm">
              <span className={cn('block', MUTED)}>{e.lastShow}</span>
              <span className="font-semibold">
                {lastGig.title}, {lastGig.venue}
              </span>
              <time dateTime={lastGig.date} className={cn('block', MUTED)}>
                {formatEventDate(lastGig.date, lang)}
              </time>
            </p>
            <Link href="/dj/#epk" className="relative z-10 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20">
              {t.hero.ctaEpk}
            </Link>
          </div>
        </Tile>
      </div>
    </section>
  );
}
