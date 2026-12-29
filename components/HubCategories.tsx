'use client';

import Link from './ui/LocaleLink';
import { motion } from 'framer-motion';
import { ArrowRight, Car, Code2, Disc3 } from 'lucide-react';
import { CARS, CARS_COVER, PROJECTS } from '@/lib/data';
import { DISCOGRAPHY } from '@/lib/discography';
import { CONFIRMED_GIG_COUNT } from '@/lib/events';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';

// The three ways into the site. On wide screens the panel under the pointer (or
// keyboard focus) grows and the others give way; it is plain CSS, so it works
// before hydration and stands still under prefers-reduced-motion.
export default function HubCategories() {
  const { t } = useLanguage();
  const c = t.home.categories;

  const panels = [
    { id: 'tech', href: '/tech', icon: Code2, image: '/assets/projects/deckcue.webp', size: [1200, 750], fit: 'object-top', facts: [`${PROJECTS.length} ${c.projects}`] },
    { id: 'car', href: '/car', icon: Car, image: CARS_COVER, size: [1400, 1400], fit: 'object-center', facts: CARS.map((car) => `${car.year} · ${car.engine}`) },
    {
      id: 'dj',
      href: '/dj',
      icon: Disc3,
      image: '/assets/press/broll-panorama-sunset.webp',
      size: [600, 600],
      fit: 'object-center',
      facts: [`${CONFIRMED_GIG_COUNT} ${c.shows}`, `${DISCOGRAPHY.length} ${c.releases}`],
    },
  ];

  return (
    <section id="categories" aria-labelledby="categories-title" className="section-shell !pb-12 !pt-0 sm:!pb-16">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel rounded-[2rem] p-3 sm:p-4"
      >
        <h2 id="categories-title" className="px-3 pb-4 pt-2 text-xl sm:text-2xl">
          {c.title}
        </h2>
        <div className="flex flex-col gap-3 md:flex-row">
          {panels.map(({ id, href, icon: Icon, image, size, fit, facts }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none md:min-w-0 md:grow md:basis-0 md:focus-within:grow-[1.3] md:hover:grow-[1.3]"
            >
              {/* On phones each panel floats: a red-tinted shadow, a lit top edge and
                  a press that gives. From md up the growth on hover does that job. */}
              <Link
                href={href}
                className="group relative flex w-full flex-col overflow-hidden rounded-3xl bg-zinc-950 text-white outline-none transition-transform duration-200 ease-out focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 active:scale-[0.985] motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-zinc-950 max-md:bg-gradient-to-br max-md:from-zinc-900 max-md:via-zinc-950 max-md:to-red-950 max-md:shadow-[0_22px_44px_-20px_rgba(220,38,38,0.55)]"
              >
                {/* The photo sits above the copy, never under it. */}
                <span className="relative block aspect-[4/3] shrink-0 overflow-hidden md:aspect-auto md:h-52 lg:h-72 xl:h-80">
                  <img
                    src={image}
                    alt=""
                    width={size[0]}
                    height={size[1]}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100',
                      fit
                    )}
                  />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-950 to-transparent max-md:h-20 max-md:from-zinc-900" />
                </span>
                {/* Fixed width: the copy doesn't rewrap while the panel grows. */}
                <span className="relative flex w-full flex-1 flex-col p-6 pr-20 pt-4 max-md:-mt-12 max-md:p-5 max-md:pr-20 max-md:pt-0 md:w-60 md:shrink-0 lg:w-80">
                  <span className="mb-3 flex max-md:h-12 max-md:w-12 max-md:items-center max-md:justify-center max-md:rounded-2xl max-md:bg-zinc-900 max-md:shadow-lg max-md:ring-1 max-md:ring-white/15">
                    <Icon className="h-6 w-6 text-red-400" aria-hidden />
                  </span>
                  <span className="text-3xl font-semibold tracking-tight">{t.home.cards[id].title}</span>
                  <span className="mt-2 text-sm leading-relaxed text-zinc-200">{t.home.cards[id].teaser}</span>
                  <span className="mt-auto flex flex-wrap gap-2 pt-4 text-sm font-semibold tabular-nums md:block">
                    {facts.map((fact) => (
                      <span key={fact} className="block max-md:rounded-full max-md:bg-white/10 max-md:px-3 max-md:py-1 max-md:text-xs">
                        {fact}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 transition-colors group-hover:bg-red-700 max-md:bottom-5 max-md:right-5 max-md:h-11 max-md:w-11">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
