import Link from 'next/link';
import {
  PixelButton,
  PixelCard,
  PixelCluster,
  PixelContainer,
  PixelStack,
} from '@pxlkit/ui-kit';

export type HomeCtaProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function HomeCta({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: HomeCtaProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding={{ x: 'lg', y: 'md' }}
      aria-labelledby="home-cta-title"
    >
      <PixelCard tone="green" className="px-6 py-10 text-center sm:px-10">
        <PixelStack gap={4} align="center">
          <span className="font-pixel text-[10px] uppercase tracking-wider text-retro-green sm:text-xs">
            {eyebrow}
          </span>
          <h2
            id="home-cta-title"
            className="max-w-2xl font-pixel text-base leading-relaxed text-retro-text sm:text-xl"
          >
            {title}
          </h2>
          <p className="max-w-xl font-mono text-sm leading-relaxed text-retro-muted">
            {subtitle}
          </p>
          <PixelCluster gap={3} justify="center" className="mt-2">
            <PixelButton tone="green" size="lg" asChild>
              <Link href={primaryHref}>{primaryLabel}</Link>
            </PixelButton>
            <PixelButton tone="cyan" size="lg" variant="outline" asChild>
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </PixelButton>
          </PixelCluster>
        </PixelStack>
      </PixelCard>
    </PixelContainer>
  );
}
