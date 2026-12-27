'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Both pan directions stay on: with pan-x alone, a swipe that starts on a card
// could not scroll the page.
export const RAIL =
  '-mx-2 flex touch-pan-x touch-pan-y snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-2 py-2 motion-reduce:scroll-auto';

// A list that is a horizontal rail until it is expanded into a grid.
export function useRail() {
  const [expanded, setExpanded] = useState(false);
  const [edge, setEdge] = useState<'start' | 'end' | null>('start');
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);

  const updateEdge = () => {
    const rail = railRef.current;
    if (!rail) return;
    const end = rail.scrollWidth - rail.clientWidth;
    setEdge(rail.scrollLeft <= 4 ? 'start' : rail.scrollLeft >= end - 4 ? 'end' : null);
  };

  const slide = (direction: 1 | -1) => {
    const rail = railRef.current;
    rail?.scrollBy({ left: direction * rail.clientWidth * 0.8 });
  };

  const toggle = () => {
    setExpanded(!expanded);
    setEdge('start');
    if (!expanded) return;
    // Back to the start of the section, focus included: the button that was
    // pressed may be gone, or far below. The section needs tabIndex={-1}.
    sectionRef.current?.focus({ preventScroll: true });
    sectionRef.current?.scrollIntoView({ block: 'start' });
  };

  return {
    expanded,
    toggle,
    edge,
    slide,
    sectionRef,
    listProps: {
      ref: railRef,
      onScroll: expanded ? undefined : updateEdge,
      // Leaves trackpad gestures over the rail to the browser.
      'data-lenis-prevent': expanded ? undefined : true,
    },
  };
}

export function RailArrows({
  edge,
  slide,
  previousLabel,
  nextLabel,
}: Pick<ReturnType<typeof useRail>, 'edge' | 'slide'> & { previousLabel: string; nextLabel: string }) {
  const arrows = [
    { label: previousLabel, icon: ChevronLeft, direction: -1, off: edge === 'start' },
    { label: nextLabel, icon: ChevronRight, direction: 1, off: edge === 'end' },
  ] as const;

  return (
    <div className="flex gap-2">
      {arrows.map(({ label, icon: Icon, direction, off }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          aria-disabled={off}
          onClick={() => slide(direction)}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 transition-opacity dark:border-white/15 dark:bg-white/10',
            off && 'cursor-default opacity-40'
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </button>
      ))}
    </div>
  );
}
