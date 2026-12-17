'use client';

import Image from 'next/image';
import { useState } from 'react';

export const COVER_FALLBACK = '/brand/banner.jpeg';

type CoverImageProps = {
  src?: string | null;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

function isLocalPath(src: string): boolean {
  return src.startsWith('/');
}

function resolveSrc(src?: string | null): string {
  const value = src?.trim();
  if (!value) {
    return COVER_FALLBACK;
  }

  if (isLocalPath(value)) {
    return value;
  }

  try {
    const host = new URL(value).hostname.replace(/^www\./, '');
    // Placeholders de Swagger / docs: no existen, van directo al fallback.
    if (host === 'example.com' || host.endsWith('.example.com')) {
      return COVER_FALLBACK;
    }
  } catch {
    return COVER_FALLBACK;
  }

  return value;
}

/** Cover con fallback local si falta la URL o si la imagen falla al cargar. */
export function CoverImage({
  src,
  alt,
  sizes,
  className = 'object-cover',
  priority = false,
}: CoverImageProps) {
  const resolved = resolveSrc(src);
  // Si esta URL remota ya falló, usamos el fallback sin un effect.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const current =
    failedSrc !== null && failedSrc === resolved ? COVER_FALLBACK : resolved;
  const useNextImage = isLocalPath(current);

  const markFailed = () => {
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
