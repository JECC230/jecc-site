// Shared text / button styles for the /dj/ modules. The ink values clear WCAG
// AA (4.5:1) on glass panels in both themes — zinc-500 and cyan-600 don't in light.
export const MUTED = 'text-zinc-600 dark:text-zinc-300';
export const LABEL = `text-xs font-semibold uppercase tracking-wide ${MUTED}`;

const BTN = 'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5';
export const BTN_PRIMARY = `${BTN} bg-zinc-900 text-white dark:bg-white dark:text-black`;
export const BTN_SECONDARY = `${BTN} border border-black/10 bg-white/70 text-zinc-900 dark:border-white/15 dark:bg-white/10 dark:text-zinc-50`;
