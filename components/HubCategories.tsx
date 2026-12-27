'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Car, Code2, Disc3 } from 'lucide-react';
import { CARS, PROJECTS } from '@/lib/data';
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
    { id: 'tech', href: '/tech', icon: Code2, images: ['/assets/projects/deckcue.webp'], fit: 'object-top', facts: [`${PROJECTS.length} ${c.projects}`] },
    { id: 'car', href: '/car', icon: Car, images: CARS.map((car) => car.cover), fit: 'object-center', facts: CARS.map((car) => `${car.year} · ${car.engine}`) },
    {
      id: 'dj',
      href: '/dj',
      icon: Disc3,
      images: ['/assets/press/broll-panorama-sunset.webp'],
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
          {panels.map(({ id, href, icon: Icon, images, fit, facts }) => (
            <Link
              key={id}
              href={href}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-zinc-950 text-white outline-none transition-[flex-grow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 motion-reduce:transition-none dark:focus-visible:ring-offset-zinc-950 md:grow md:basis-0 md:hover:grow-[1.3] md:focus-visible:grow-[1.3]"
            >
              {/* The photos sit above the copy, never under it. Both cars share the
                  frame, stacked, so each one shows whole at every panel width. */}
              <span className={cn('relative flex shrink-0 flex-col overflow-hidden md:h-52 lg:h-72 xl:h-80', images.length > 1 ? 'h-80' : 'h-64')}>
                {images.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className={cn(
                      'min-h-0 w-full flex-1 object-cover transition-transform duration-700 ease-out motion-reduce:transition-none',
                      fit,
                      images.length === 1 && 'group-hover:scale-105 motion-reduce:group-hover:scale-100'
                    )}
                  />
                ))}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-950 to-transparent" />
              </span>
              {/* Fixed width: the copy doesn't rewrap while the panel grows. */}
              <span className="flex w-full flex-1 flex-col p-6 pr-20 pt-4 md:w-60 md:shrink-0 lg:w-80">
                <Icon className="mb-3 h-6 w-6 text-red-400" aria-hidden />
                <span className="text-3xl font-semibold tracking-tight">{t.home.cards[id].title}</span>
                <span className="mt-2 text-sm leading-relaxed text-zinc-200">{t.home.cards[id].teaser}</span>
                <span className="mt-auto pt-4 text-sm font-semibold tabular-nums">
                  {facts.map((fact) => (
                    <span key={fact} className="block">
                      {fact}
                    </span>
                  ))}
                </span>
              </span>
              <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 transition-colors group-hover:bg-red-700">
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
