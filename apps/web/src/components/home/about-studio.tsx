import { PixelContainer, PixelSectionHeader } from '@pxlkit/ui-kit';

export type AboutItem = {
  question: string;
  answer: string;
};

type AboutStudioProps = {
  eyebrow: string;
  title: string;
  intro: string;
  items: AboutItem[];
};

/** Presentación del estudio en la home (origen, nombre, equipo). */
export function AboutStudio({
  eyebrow,
  title,
  intro,
  items,
}: AboutStudioProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding={{ x: 'lg', y: 'md' }}
      aria-labelledby="about-studio-title"
    >
      <PixelSectionHeader
        id="about-studio-title"
        align="start"
        size="md"
        spacing="tight"
        eyebrow={eyebrow}
        title={title}
        description={intro}
        titleTone="green"
      />

      <dl className="mt-6 flex max-w-3xl flex-col gap-4">
        {items.map((item) => (
          <div key={item.question} className="flex flex-col gap-1">
            <dt className="font-pixel text-xs text-retro-cyan sm:text-sm">
              {item.question}
            </dt>
            <dd className="font-mono text-sm leading-relaxed text-retro-muted sm:text-base">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </PixelContainer>
  );
}
