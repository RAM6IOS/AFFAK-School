import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  variant?: 'default' | 'logo';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'school',
  variant = 'default',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'logo') {
      return (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded bg-primary text-on-primary ${className}`}
          aria-label={alt}
        >
          <span className="font-display text-title-lg font-bold tracking-tight">AFFAK</span>
          <span className="font-body text-body-sm text-accent-soft">آفاق سكول</span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/10 via-surface-container to-secondary/15 text-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[32px] text-primary/70" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-title text-title-md text-primary">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
