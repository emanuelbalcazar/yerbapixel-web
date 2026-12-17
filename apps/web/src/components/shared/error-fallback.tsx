'use client';

import Link from 'next/link';
import { PixelButton, PixelContainer, PixelIconFrame } from '@pxlkit/ui-kit';
import { Robot } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';

type ErrorFallbackProps = {
  title: string;
  description: string;
  retryLabel: string;
  homeLabel: string;
  onRetry?: () => void;
};

/** Pantalla de fallback ante errores de render o API caída. */
export function ErrorFallback({
  title,
  description,
  retryLabel,
  homeLabel,
  onRetry,
}: ErrorFallbackProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="md"
      padding="lg"
      className="flex flex-1 flex-col items-center justify-center py-16 text-center"
    >
      <PixelIconFrame
        icon={<PxlIcon icon={Robot} size={22} />}
        size={48}
        tone="red"
        shape="rounded"
      />
      <h1 className="mt-6 font-pixel text-sm text-retro-text sm:text-base">
        {title}
      </h1>
      <p className="mt-3 max-w-md font-mono text-sm leading-relaxed text-retro-muted">
        {description}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <PixelButton tone="green" size="md" type="button" onClick={onRetry}>
            {retryLabel}
          </PixelButton>
        ) : null}
        <PixelButton tone="cyan" variant="outline" size="md" asChild>
          <Link href="/">{homeLabel}</Link>
        </PixelButton>
      </div>
    </PixelContainer>
  );
}
