'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Car, Code2, Disc3 } from 'lucide-react';
import { CARS, PROJECTS } from '@/lib/data';
import { DISCOGRAPHY } from '@/lib/discography';
import { CONFIRMED_GIG_COUNT } from '@/lib/events';
import { useLanguage } from '@/app/providers';

// The three ways into the site. On wide screens the panel under the pointer (or
// keyboard focus) grows and the others give way; it is plain CSS, so it works
// before hydration and stands still under prefers-reduced-motion.
export default function HubCategories() {
  const { t } = useLanguage();
  const c = t.home.categories;

  const panels = [
    { id: 'tech', href: '/tech', icon: Code2, image: '/assets/projects/deckcue.webp', facts: [`${PROJECTS.length} ${c.projects}`] },
    { id: 'car', href: '/car', icon: Car, image: CARS[0].cover, facts: CARS.map((car) => `${car.year} · ${car.engine}`) },
    {
      id: 'dj',
      href: '/dj',
      icon: Disc3,
      image: '/assets/gigs/epicentro-foro-2026-09.webp',
      facts: [`${CONFIRMED_GIG_COUNT} ${c.shows}`, `${DISCOGRAPHY.length} ${c.releases}`],
    },
  ] as const;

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
        <div className="flex flex-col gap-3 md:h-[27rem] md:flex-row">
          {panels.map(({ id, href, icon: Icon, image, facts }) => (
            <Link
              key={id}
              href={href}
              className="group relative isolate flex min-h-80 overflow-hidden rounded-3xl bg-zinc-950 text-white outline-none transition-[flex-grow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 motion-reduce:transition-none dark:focus-visible:ring-offset-zinc-950 md:min-h-0 md:grow md:basis-0 md:hover:grow-[1.7] md:focus-visible:grow-[1.7]"
            >
              <img
                src={image}
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              {/* Near-solid behind the copy, so white text clears AA on any photo. */}
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/90 via-40% to-zinc-950/10" />
              {/* Fixed width: the copy doesn't rewrap while the panel grows. */}
              <span className="mt-auto flex w-full flex-col p-6 pr-20 md:w-60 md:shrink-0 lg:w-80">
                <Icon className="mb-3 h-6 w-6 text-red-400" aria-hidden />
                <span className="text-3xl font-semibold tracking-tight">{t.home.cards[id].title}</span>
                <span className="mt-2 text-sm leading-relaxed text-zinc-200">{t.home.cards[id].teaser}</span>
                <span className="mt-4 text-sm font-semibold tabular-nums">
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
