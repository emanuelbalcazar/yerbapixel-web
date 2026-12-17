'use client';

import { useState } from 'react';
import { isUsableMediaUrl } from '@/lib/media-url';

type DetailBannerProps = {
  src?: string | null;
  alt: string;
};

/**
 * Banner de ficha: no reserva espacio arriba del título hasta que la imagen
 * carga; si la URL no sirve o falla, no se muestra nada.
 */
export function DetailBanner({ src, alt }: DetailBannerProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const url = src?.trim() ?? '';

  if (!isUsableMediaUrl(url) || status === 'error') {
    return null;
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        className={
          status === 'ready'
            ? 'mt-6 aspect-[16/9] w-full rounded-md border border-retro-border bg-retro-bg object-cover sm:mt-8'
            : 'pointer-events-none absolute size-0 opacity-0'
        }
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </>
  );
}
