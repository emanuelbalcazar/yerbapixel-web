type ComingSoonProps = {
  title: string;
  description: string;
};

/** Placeholder de rutas aún no armadas. */
export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-4 px-4 py-16 md:px-6">
      <h1 className="font-pixel text-sm text-retro-text sm:text-base">{title}</h1>
      <p className="max-w-lg text-retro-muted">{description}</p>
    </section>
  );
}
