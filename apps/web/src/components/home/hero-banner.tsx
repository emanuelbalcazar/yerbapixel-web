'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  PixelButton,
  PixelCluster,
  PixelHeroMedia,
  PixelHeroSection,
} from '@pxlkit/ui-kit';

export type HeroBannerProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  meta: string[];
  imageUrl?: string;
};

export function HeroBanner({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  meta = [],
  imageUrl = '/brand/logo.jpeg',
}: HeroBannerProps) {
  const metaItems = meta.length > 0 ? meta : [];

  return (
    <PixelHeroSection
      id="top"
      variant="split"
      eyebrow={eyebrow}
      headline={title}
      subline={subtitle}
      tone="green"
      minHeight="md"
      primaryCta={
        <PixelButton tone="green" size="lg" asChild>
          <Link href={ctaHref}>{ctaLabel}</Link>
        </PixelButton>
      }
      secondaryCta={
        <PixelButton tone="cyan" size="lg" variant="outline" asChild>
          <Link href={secondaryCtaHref}>{secondaryCtaLabel}</Link>
        </PixelButton>
      }
      meta={
        metaItems.length > 0 ? (
          <PixelCluster
            gap={4}
            align="center"
            className="font-mono text-xs text-retro-muted"
          >
            {metaItems.flatMap((item, index) => {
              const chip = <span key={item}>{item}</span>;
              if (index === 0) return [chip];
              return [
                <span
                  key={`sep-${item}`}
                  className="text-retro-border"
                  aria-hidden
                >
                  |
                </span>,
                chip,
              ];
            })}
          </PixelCluster>
        ) : undefined
      }
      media={
        <PixelHeroMedia ratio="1/1" framed tone="cyan">
          <div className="flex size-full items-center justify-center bg-retro-surface/30 p-6">
            <Image
              src={imageUrl}
              alt=""
              width={640}
              height={640}
              priority
              className="max-h-full max-w-full object-contain"
              sizes="(max-width: 768px) 100vw, 360px"
            />
          </div>
        </PixelHeroMedia>
      }
    />
  );
}
