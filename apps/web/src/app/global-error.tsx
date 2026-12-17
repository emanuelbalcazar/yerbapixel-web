'use client';

import { ErrorFallback } from '@/components/shared/error-fallback';
import { getMessages } from '@/lib/messages';
import './globals.css';

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/** Última red: si falla el root layout. */
export default function GlobalError({ reset }: GlobalErrorProps) {
  const { errors } = getMessages('es');

  return (
    <html lang="es" className="dark h-full">
      <body className="flex min-h-full flex-col antialiased">
        <main className="flex flex-1 flex-col">
          <ErrorFallback
            title={errors.title}
            description={errors.description}
            retryLabel={errors.retry}
            homeLabel={errors.home}
            onRetry={reset}
          />
        </main>
      </body>
    </html>
  );
}
