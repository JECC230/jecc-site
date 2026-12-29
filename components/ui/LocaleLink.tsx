'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/app/providers';
import { localePath } from '@/lib/locale';

// next/link for internal pages: keeps the visitor in the language they are in.
export default function LocaleLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { lang } = useLanguage();
  return <Link href={localePath(href, lang)} {...props} />;
}
