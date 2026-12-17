'use client';

import Image from 'next/image';
import { useState } from 'react';
import { isUsableMediaUrl } from '@/lib/media-url';

export const COVER_FALLBACK = '/brand/banner.jpeg';

type CoverImageProps = {
  src?: string | null;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Si es false, no usa el banner de marca y avisa con onLoadError. */
  fallback?: boolean;
  onLoadError?: () => void;
};

function isLocalPath(src: string): boolean {
  return src.startsWith('/');
}

function resolveSrc(src: string | null | undefined, useFallback: boolean): string | null {
  if (!isUsableMediaUrl(src)) {
    return useFallback ? COVER_FALLBACK : null;
  }
  return src!.trim();
}

/** Cover con fallback local si falta la URL o si la imagen falla al cargar. */
export function CoverImage({
  src,
  alt,
  sizes,
  className = 'object-cover',
  priority = false,
  fallback = true,
  onLoadError,
}: CoverImageProps) {
  const resolved = resolveSrc(src, fallback);
  // Si esta URL remota ya falló, usamos el fallback sin un effect.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!resolved) {
    return null;
  }

  const current =
    failedSrc !== null && failedSrc === resolved
      ? fallback
        ? COVER_FALLBACK
        : null
      : resolved;

  if (!current) {
    return null;
  }

  const useNextImage = isLocalPath(current);

  const markFailed = () => {
    if (!fallback) {
      onLoadError?.();
      setFailedSrc(resolved);
      return;
    }
    if (current !== COVER_FALLBACK) {
      setFailedSrc(resolved);
    }
  };

  if (!useNextImage) {
    return (
      // Remotas: <img> evita el crash de next/image por hostname no configurado.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={current}
        alt={alt}
        className={`absolute inset-0 size-full ${className}`}
        onError={markFailed}
      />
    );
  }

  return (
    <Image
      src={current}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={markFailed}
    />
  );
}
