import type { ReactNode } from 'react';

type AdminSectionProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
};

/** Cabecera + cuerpo de una sección del panel. */
export function AdminSection({
  title,
  description,
  actions,
  children,
}: AdminSectionProps) {
  return (
    <section className="flex w-full flex-col gap-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-pixel text-lg text-retro-text">{title}</h1>
          {description ? (
            <p className="mt-1 font-mono text-sm text-retro-muted">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
      </header>
      {children}
    </section>
  );
}

type AdminEmptyProps = {
  message: string;
};

export function AdminEmpty({ message }: AdminEmptyProps) {
  return (
    <div className="rounded-md border border-dashed border-retro-border/70 bg-retro-surface/20 px-4 py-10 text-center">
      <p className="font-mono text-sm text-retro-muted">{message}</p>
    </div>
  );
}
