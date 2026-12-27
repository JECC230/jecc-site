import type { ImageSrc } from '@/lib/data';
import { cn } from '@/lib/utils';
import SmartImage from '../ui/SmartImage';

// Event artwork filling a fixed frame, or a branded tile when there is no photo
// yet. `focus` is the CSS object-position of the crop. `whole` is for artwork
// whose text reaches the edges: nothing is cut, and a blurred copy of the image
// fills what is left of the frame.
export default function EventCover({
  src,
  alt,
  className,
  focus = '50% 18%',
  whole,
}: {
  src?: ImageSrc | '';
  alt: string;
  className?: string;
  focus?: string;
  whole?: boolean;
}) {
  if (src) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        {whole && (
          <img src={src} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl" />
        )}
        <SmartImage
          src={src}
          alt={alt}
          wrapperClassName={cn('h-full w-full', whole && 'bg-transparent dark:bg-transparent')}
          className={cn('h-full w-full', whole ? 'object-contain' : 'object-cover')}
          style={whole ? undefined : { objectPosition: focus }}
        />
      </div>
    );
  }
  return (
    <div className={cn('flex items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950', className)}>
      <img src="/logo-white.png" alt="" width={806} height={1248} draggable={false} className="h-16 w-auto opacity-70" />
    </div>
  );
}
