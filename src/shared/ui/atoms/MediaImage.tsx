import { useState } from 'react';
import { Camera } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  objectFit?: 'cover' | 'contain';
  objectPosition?: 'center' | 'top';
}

/** Progressive media image atom with top/center focal point support and theme-adaptive fallback. */
export function MediaImage({
  src,
  alt,
  className,
  loading = 'lazy',
  objectFit = 'cover',
  objectPosition = 'center',
}: MediaImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'w-full h-full flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant p-6 text-center',
          className
        )}
      >
        <Camera
          className="w-6 h-6 text-light-primary dark:text-muted-gold opacity-80"
          aria-hidden="true"
        />
        <span className="font-label text-label-sm uppercase tracking-wider opacity-80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn(
        'w-full h-full transition-opacity duration-500',
        objectFit === 'contain' ? 'object-contain' : 'object-cover',
        objectPosition === 'top' ? 'object-top' : 'object-center',
        loaded ? 'opacity-100' : 'opacity-0',
        className
      )}
    />
  );
}
