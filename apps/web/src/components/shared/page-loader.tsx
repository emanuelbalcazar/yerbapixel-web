'use client';

import { PixelSpinner } from '@pxlkit/ui-kit';
import es from '@/messages/es.json';

const DEFAULT_LABEL = es.loading.page;

type PageLoaderProps = {
  /** Por defecto el texto genérico de la app. */
  label?: string;
  /** Overlay a pantalla completa (navegación / request en curso). */
  overlay?: boolean;
};

/** Loader genérico de la app (Suspense, loading.tsx y navegación). */
export function PageLoader({
  label = DEFAULT_LABEL,
  overlay = false,
}: PageLoaderProps) {
  const body = (
    <div
      className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16"
      aria-busy="true"
    >
      <PixelSpinner size="lg" tone="green" label={label} />
      <p className="font-mono text-sm text-retro-muted">{label}</p>
    </div>
  );

  if (!overlay) {
    return body;
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-retro-bg/80 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {body}
    </div>
  );
}
