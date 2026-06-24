import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MediaFrameProps {
  /** Placeholder label shown when no `src` is provided (template default). */
  label?: string;
  src?: string;
  alt?: string;
  /** width / height aspect ratio, e.g. 3/4 for a portrait. */
  ratio?: number;
  sizes?: string;
  className?: string;
}

/**
 * A framed media slot. With a `src` it renders a cover-fit next/image; without
 * one it renders a tasteful dotted placeholder + label — so the template reads
 * as "drop your image here" rather than broken.
 */
export function MediaFrame({
  label = 'Image',
  src,
  alt = '',
  ratio = 3 / 4,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className,
}: MediaFrameProps) {
  return (
    <div className={cn('media', className)} style={{ aspectRatio: String(ratio) }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      ) : (
        <span className="media__label">{label}</span>
      )}
    </div>
  );
}
