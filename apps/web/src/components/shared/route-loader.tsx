'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PageLoader } from '@/components/shared/page-loader';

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

  // Llegamos al destino: limpiar en render (patrón React de ajustar estado).
  if (pendingKey !== null && pendingKey === currentKey) {
    setPendingKey(null);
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

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (pendingKey === null) {
    return null;
  }

  return <PageLoader overlay />;
}
