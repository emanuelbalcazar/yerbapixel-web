'use client';

import { PixelButton, PixelIconFrame } from '@pxlkit/ui-kit';
import { Play } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { isUsableMediaUrl } from '@/lib/media-url';

type GameEmbedProps = {
  src?: string | null;
  playLabel: string;
  emptyTitle: string;
  emptyDescription: string;
};

/**
 * Abre el juego en una pestaña (itch). Sin iframe: un solo origen = un solo save.
 */
export function GameEmbed({
  src,
  playLabel,
  emptyTitle,
  emptyDescription,
}: GameEmbedProps) {
  const url = src?.trim();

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
      <PixelButton tone="green" size="lg" className="relative w-full max-w-sm" asChild>
        <a href={url} target="_blank" rel="noreferrer">
          {playLabel}
        </a>
      </PixelButton>
    </div>
  );
}
