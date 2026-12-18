'use client';

import { useEffect, useState } from 'react';
import { PixelButton, PixelIconFrame } from '@pxlkit/ui-kit';
import { Close, Download, Play } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { isUsableMediaUrl, withInstallQuery } from '@/lib/media-url';

type GameEmbedProps = {
  src?: string | null;
  title: string;
  playLabel: string;
  expandLabel: string;
  exitExpandLabel: string;
  installLabel: string;
  emptyTitle: string;
  emptyDescription: string;
};

/** iframe del juego: no carga hasta que el usuario elige jugar. */
export function GameEmbed({
  src,
  title,
  playLabel,
  expandLabel,
  exitExpandLabel,
  installLabel,
  emptyTitle,
  emptyDescription,
}: GameEmbedProps) {
  const url = src?.trim();
  const [loaded, setLoaded] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  if (!url || !isUsableMediaUrl(url)) {
    return (
      <div className="flex aspect-video min-h-[280px] w-full flex-col items-center justify-center gap-4 rounded-md border border-dashed border-retro-border bg-[radial-gradient(circle_at_top,var(--color-retro-surface),var(--color-retro-bg))] px-6 text-center">
        <PixelIconFrame
          icon={<PxlIcon icon={Play} size={20} />}
          size={48}
          tone="neutral"
          shape="rounded"
        />
        <p className="font-pixel text-xs text-retro-text sm:text-sm">{emptyTitle}</p>
        <p className="max-w-md font-mono text-xs leading-relaxed text-retro-muted sm:text-sm">
          {emptyDescription}
        </p>
      </div>
    );
  }

  if (!loaded) {
    return (
      <div className="relative flex aspect-video min-h-[360px] w-full items-center justify-center overflow-hidden rounded-md border border-retro-border bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--color-retro-green)_18%,transparent),var(--color-retro-bg))] px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-retro-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-retro-border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden
        />
        <PixelButton
          tone="green"
          size="lg"
          type="button"
          className="relative"
          onClick={() => setLoaded(true)}
        >
          {playLabel}
        </PixelButton>
      </div>
    );
  }

  const frame = (
    <iframe
      src={url}
      title={title}
      className="absolute inset-0 size-full"
      allow="autoplay; gamepad; keyboard-map"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );

  if (expanded) {
    return (
      <div className="fixed inset-0 z-50 bg-retro-bg">
        <PixelButton
          type="button"
          tone="neutral"
          variant="outline"
          size="sm"
          className="absolute right-3 top-3 z-10"
          onClick={() => setExpanded(false)}
        >
          <span className="inline-flex items-center gap-2">
            <PxlIcon icon={Close} size={14} />
            {exitExpandLabel}
          </span>
        </PixelButton>
        {frame}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video min-h-[360px] w-full overflow-hidden rounded-md border border-retro-border bg-retro-bg shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-retro-green)_35%,transparent)]">
        {frame}
      </div>
      <div className="flex flex-wrap gap-2">
        <PixelButton
          type="button"
          tone="neutral"
          variant="outline"
          size="sm"
          onClick={() => setExpanded(true)}
        >
          {expandLabel}
        </PixelButton>
        <PixelButton tone="neutral" variant="outline" size="sm" asChild>
          <a href={withInstallQuery(url)} target="_blank" rel="noreferrer">
            <span className="inline-flex items-center gap-2">
              <PxlIcon icon={Download} size={14} />
              {installLabel}
            </span>
          </a>
        </PixelButton>
      </div>
    </div>
  );
}
