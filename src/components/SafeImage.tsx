import { useEffect, useState, type ReactNode } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  fallbackSrcs?: string[];
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: ReactNode;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  fallbackSrcs = [],
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon,
  loading,
  fetchPriority,
}: SafeImageProps) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const sources = [src, ...fallbackSrcs];
  const currentSrc = sources[sourceIndex];

  useEffect(() => {
    setSourceIndex(0);
  }, [src]);

  if (!currentSrc) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-surface-container via-surface-container-low to-secondary-container/40 text-on-surface-variant"
        role="img"
        aria-label={alt}
      >
        <span className="w-12 h-12 rounded-lg bg-primary-container text-primary flex items-center justify-center">
          {fallbackIcon ?? <ImageOff className="w-6 h-6" aria-hidden="true" />}
        </span>
        <span className="font-headline text-headline-sm text-on-surface">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setSourceIndex((prev) => prev + 1)}
      className={className}
    />
  );
}
