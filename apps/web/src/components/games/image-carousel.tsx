'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useState } from 'react';
import type { PxlKitData } from '@pxlkit/core';
import { PixelButton } from '@pxlkit/ui-kit';
import { Gem } from '@pxlkit/gamification';
import { DetailSectionHeading } from '@/components/games/detail-section-heading';
import { isUsableMediaUrl } from '@/lib/media-url';

type ImageCarouselProps = {
  urls: string[];
  alt: string;
  prevLabel: string;
  nextLabel: string;
  heading: string;
  headingIcon?: PxlKitData;
};

/** Galería: si no hay URLs útiles o todas fallan al cargar, no renderiza la sección. */
export function ImageCarousel({
  urls,
  alt,
  prevLabel,
  nextLabel,
  heading,
  headingIcon = Gem,
}: ImageCarouselProps) {
  const initial = urls.filter(isUsableMediaUrl);
  const [slides, setSlides] = useState(initial);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: slides.length > 1 });

  if (slides.length === 0) {
    return null;
  }

  return (
    <section className="mt-10 flex flex-col gap-4" aria-label={heading}>
      <DetailSectionHeading title={heading} icon={headingIcon} tone="cyan" />

      <div className="flex flex-col gap-3">
        <div
          className="overflow-hidden rounded-md border border-retro-border"
          ref={emblaRef}
        >
          <div className="flex">
            {slides.map((url) => (
              <div
                key={url}
                className="relative min-w-0 flex-[0_0_100%] aspect-video bg-retro-bg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={alt}
                  className="absolute inset-0 size-full object-cover"
                  onError={() => {
                    setSlides((current) => current.filter((item) => item !== url));
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {slides.length > 1 ? (
          <div className="flex gap-2">
            <PixelButton
              tone="neutral"
              variant="outline"
              size="sm"
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
            >
              {prevLabel}
            </PixelButton>
            <PixelButton
              tone="neutral"
              variant="outline"
              size="sm"
              type="button"
              onClick={() => emblaApi?.scrollNext()}
            >
              {nextLabel}
            </PixelButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
