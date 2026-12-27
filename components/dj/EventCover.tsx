import type { ImageSrc } from '@/lib/data';
import { cn } from '@/lib/utils';
import SmartImage from '../ui/SmartImage';

// Event artwork, or a branded tile when there is no photo yet. Flyers carry
// text, so `contain` shows them whole instead of cropping.
export default function EventCover({
  src,
  alt,
  className,
  contain,
}: {
  src?: ImageSrc | '';
  alt: string;
  className?: string;
  contain?: boolean;
}) {
  if (src) {
    return (
      <SmartImage src={src} alt={alt} wrapperClassName={cn('overflow-hidden', className)} className={cn('h-full w-full', contain ? 'object-contain' : 'object-cover object-[50%_25%]')} />
    );
  }
  return (
    <div className={cn('flex items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950', className)}>
      <img src="/logo-white.png" alt="" width={806} height={1248} draggable={false} className="h-16 w-auto opacity-70" />
    </div>
  );
}
