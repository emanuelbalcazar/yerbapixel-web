'use client';

import { ErrorFallback } from '@/components/shared/error-fallback';
import { getMessages } from '@/lib/messages';

type AppErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/** Boundary de error de segmento: mantiene header/footer del layout. */
export default function AppError({ reset }: AppErrorProps) {
  const { errors } = getMessages('es');

  return (
    <ErrorFallback
      title={errors.title}
      description={errors.description}
      retryLabel={errors.retry}
      homeLabel={errors.home}
      onRetry={reset}
    />
  );
}
