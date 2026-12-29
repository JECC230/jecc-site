'use client';

import { motion } from 'framer-motion';

export default function SectionHeading({
  kicker,
  title,
  intro,
  as: Heading = 'h2',
}: {
  kicker: string;
  title: string;
  intro?: string;
  // 'h1' for the heading that names the whole page.
  as?: 'h1' | 'h2';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mb-14 max-w-2xl"
    >
      <p className="kicker mb-3">{kicker}</p>
      <Heading className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</Heading>
      {intro && <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">{intro}</p>}
    </motion.div>
  );
}
