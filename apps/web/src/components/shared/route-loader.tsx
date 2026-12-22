'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PageLoader } from '@/components/shared/page-loader';

/** Si la navegación no termina, el overlay no puede quedar tapando la página. */
const PENDING_TIMEOUT_MS = 8000;

function routeKey(pathname: string, search: string): string {
  return `${pathname}${search}`;
}

/**
 * Overlay genérico en cualquier navegación interna (click a link de la app).
 * Se apaga al llegar a la ruta destino (sin setState en effect).
 */
export function RouteLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentKey = routeKey(pathname, searchParams.toString() ? `?${searchParams}` : '');
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [seenKey, setSeenKey] = useState(currentKey);

  // Llegamos al destino: limpiar en render (patrón React de ajustar estado).
  if (pendingKey !== null && pendingKey === currentKey) {
    setPendingKey(null);
  }

  // Volver atrás cambia la ruta a otra distinta del destino del click.
  if (seenKey !== currentKey) {
    setSeenKey(currentKey);
    if (pendingKey !== null) {
      setPendingKey(null);
    }
  }

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;
        const nextKey = routeKey(url.pathname, url.search);
        const here = routeKey(window.location.pathname, window.location.search);
        if (nextKey === here) return;
        setPendingKey(nextKey);
      } catch {
        return;
      }
    }

    // Android restaura la página desde la caché de atrás/adelante con el overlay todavía visible.
    function clearPending() {
      setPendingKey(null);
    }

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', clearPending);
    window.addEventListener('pageshow', clearPending);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', clearPending);
      window.removeEventListener('pageshow', clearPending);
    };
  }, []);

  useEffect(() => {
    if (pendingKey === null) return;
    const timer = window.setTimeout(() => setPendingKey(null), PENDING_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [pendingKey]);

  if (pendingKey === null) {
    return null;
  }

  return <PageLoader overlay />;
}
