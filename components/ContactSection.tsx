'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { SITE, SOCIAL_GROUPS } from '@/lib/data';
import { useLanguage } from '@/app/providers';
import { cn } from '@/lib/utils';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

// Hard caps enforced by the browser (maxLength) and shown as live counters.
const LIMITS = { name: 80, email: 120, message: 1000 } as const;
type Field = keyof typeof LIMITS;

const GROUPS = Object.keys(SOCIAL_GROUPS) as (keyof typeof SOCIAL_GROUPS)[];

// Collapses control characters (incl. line breaks) so a pasted value can't
// smuggle extra lines into the mailto subject.
const singleLine = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

export default function ContactSection() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [lengths, setLengths] = useState<Record<Field, number>>({ name: 0, email: 0, message: 0 });

  // Read the length now: React nulls `currentTarget` before a deferred updater runs.
  const track = (field: Field) => (e: { currentTarget: { value: string } }) => {
    const length = e.currentTarget.value.length;
    setLengths((prev) => ({ ...prev, [field]: length }));
  };

  const counter = (field: Field) => (
    <span
      aria-live="polite"
      className={`text-[11px] tabular-nums ${LIMITS[field] - lengths[field] <= 10 ? 'text-amber-700 dark:text-amber-400' : 'text-zinc-500 dark:text-zinc-400'}`}
    >
      {LIMITS[field] - lengths[field]} {t.contact.charsLeft}
    </span>
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = singleLine(String(form.get('name') ?? '')).slice(0, LIMITS.name);
    const email = singleLine(String(form.get('email') ?? '')).slice(0, LIMITS.email);
    const message = String(form.get('message') ?? '').slice(0, LIMITS.message);

    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    // A synthetic link click (rather than window.location.href) matches how a
    // real mailto: link behaves, so the browser hands off to the mail app
    // without registering it as a failed page navigation.
    const link = document.createElement('a');
    link.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
    link.click();

    setStatus('sent');
    e.currentTarget.reset();
    setLengths({ name: 0, email: 0, message: 0 });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="section-shell">
      <SectionHeading as="h1" kicker={t.contact.kicker} title={t.contact.title} intro={t.contact.intro} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <GlassCard className="p-6 lg:col-span-3">
          <form onSubmit={handleSubmit} className="flex h-full flex-col items-stretch gap-4">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {t.contact.nameLabel}
                </label>
                {counter('name')}
              </div>
              <input
                id="name"
                name="name"
                maxLength={LIMITS.name}
                onInput={track('name')}
                type="text"
                required
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-xl border border-black/5 bg-white/60 px-4 py-2.5 text-sm outline-none ring-red-glow/40 backdrop-blur-md transition-shadow placeholder:text-zinc-500 focus:ring-2 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-zinc-400"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {t.contact.emailLabel}
                </label>
                {counter('email')}
              </div>
              <input
                id="email"
                name="email"
                maxLength={LIMITS.email}
                onInput={track('email')}
                type="email"
                required
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-xl border border-black/5 bg-white/60 px-4 py-2.5 text-sm outline-none ring-red-glow/40 backdrop-blur-md transition-shadow placeholder:text-zinc-500 focus:ring-2 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-zinc-400"
              />
            </div>
            <div className="flex flex-1 flex-col">
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {t.contact.messageLabel}
                </label>
                {counter('message')}
              </div>
              <textarea
                id="message"
                name="message"
                maxLength={LIMITS.message}
                onInput={track('message')}
                required
                rows={5}
                placeholder={t.contact.messagePlaceholder}
                className="w-full flex-1 resize-none rounded-xl border border-black/5 bg-white/60 px-4 py-2.5 text-sm outline-none ring-red-glow/40 backdrop-blur-md transition-shadow placeholder:text-zinc-500 focus:ring-2 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-zinc-400"
              />
            </div>
            <button
              type="submit"
              className="btn-shimmer self-start"
            >
              <Send className="h-4 w-4" />
              {t.contact.send}
            </button>
            {status === 'sent' && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium text-red-700 dark:text-red-400"
              >
                {t.contact.sent}
              </motion.p>
            )}
          </form>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6 lg:col-span-2">
          <h3 className="mb-5 text-lg font-semibold">{t.contact.socialsTitle}</h3>
          {/* The music accounts fill the first column, the rest stack in the second. */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-6">
            {GROUPS.map((group) => (
              <section key={group} aria-labelledby={`social-${group}`} className={cn('min-w-0', group === 'dj' ? 'row-span-3' : 'col-start-2')}>
                <h4 id={`social-${group}`} className="mb-1 px-2 text-sm font-semibold text-red-700 dark:text-red-400">
                  {t.contact.socialGroups[group]}
                </h4>
                <ul>
                  {SOCIAL_GROUPS[group].map((social) => {
                    const Icon = social.icon;
                    return (
                      <li key={social.href}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center gap-2.5 rounded-xl py-2 pl-2 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-200" />
                          <span className="min-w-0">
                            <span className="block text-sm font-medium leading-tight">{social.platform}</span>
                            <span className="block text-xs [overflow-wrap:anywhere] text-zinc-600 dark:text-zinc-300">{social.handle}</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
