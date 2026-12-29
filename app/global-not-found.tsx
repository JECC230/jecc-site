import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED } from '@/components/dj/styles';

// GitHub Pages serves this one file for every missing URL, in either language,
// so it speaks both.
export const metadata: Metadata = {
  title: '404 — JECC',
  description: 'This page does not exist. Esta página no existe.',
};

export default function GlobalNotFound() {
  return (
    <SiteShell lang="en">
      <section className="section-shell flex min-h-[70svh] flex-col justify-center">
        <p className="kicker mb-3">404</p>
        <h1 className="text-3xl sm:text-4xl">This page does not exist</h1>
        <p lang="es-MX" className={`mt-3 text-lg ${MUTED}`}>
          Esta página no existe
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={BTN_PRIMARY}>
            Go to home
          </Link>
          <a href="/es/" lang="es-MX" hrefLang="es-MX" className={BTN_SECONDARY}>
            Ir al inicio
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
