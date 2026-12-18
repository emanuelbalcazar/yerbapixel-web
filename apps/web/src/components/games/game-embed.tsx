'use client';

import { useEffect, useState } from 'react';
import { PixelButton, PixelIconFrame } from '@pxlkit/ui-kit';
import { Close, Play } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { isUsableMediaUrl } from '@/lib/media-url';

type GameEmbedProps = {
  src?: string | null;
  title: string;
  playLabel: string;
  openTabLabel: string;
  closeLabel: string;
  emptyTitle: string;
  emptyDescription: string;
};

function isGameQuitMessage(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const payload = data as { source?: string; type?: string };
  return (
    payload.source === 'el-ultimo-juramento' && payload.type === 'game-quit'
  );
}

/** iframe del juego: no carga hasta que el usuario elige jugar. */
export function GameEmbed({
  src,
  title,
  playLabel,
  openTabLabel,
  closeLabel,
  emptyTitle,
  emptyDescription,
}: GameEmbedProps) {
  const url = src?.trim();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    function onMessage(event: MessageEvent) {
      if (isGameQuitMessage(event.data)) {
        setLoaded(false);
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [loaded]);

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
      <div className="relative flex aspect-video min-h-[360px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-md border border-retro-border bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--color-retro-green)_18%,transparent),var(--color-retro-bg))] px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-retro-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-retro-border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden
        />
        <div className="relative flex w-full max-w-sm flex-col gap-3">
          <PixelButton
            tone="green"
            size="lg"
            type="button"
            className="w-full"
            onClick={() => setLoaded(true)}
          >
            {playLabel}
          </PixelButton>
          <PixelButton tone="cyan" size="lg" variant="outline" className="w-full" asChild>
            <a href={url} target="_blank" rel="noreferrer">
              {openTabLabel}
            </a>
          </PixelButton>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end">
        <PixelButton
          type="button"
          tone="neutral"
          variant="outline"
          size="sm"
          onClick={() => setLoaded(false)}
        >
          <span className="inline-flex items-center gap-2">
            <PxlIcon icon={Close} size={14} />
            {closeLabel}
          </span>
        </PixelButton>
      </div>
      <div className="relative aspect-video min-h-[360px] w-full overflow-hidden rounded-md border border-retro-border bg-retro-bg shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-retro-green)_35%,transparent)]">
        <iframe
          src={url}
          title={title}
          className="absolute inset-0 size-full"
          allow="fullscreen; autoplay; gamepad; keyboard-map"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}
