import Link from 'next/link';
import { PixelButton, PixelContainer, PixelIconFrame } from '@pxlkit/ui-kit';
import { Search } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { getMessages } from '@/lib/messages';

export default function NotFound() {
  const { errors } = getMessages('es');

  return (
    <PixelContainer
      as="section"
      maxWidth="md"
      padding="lg"
      className="flex flex-1 flex-col items-center justify-center py-16 text-center"
    >
      <PixelIconFrame
        icon={<PxlIcon icon={Search} size={22} />}
        size={48}
        tone="cyan"
        shape="rounded"
      />
      <h1 className="mt-6 font-pixel text-sm text-retro-text sm:text-base">
        {errors.notFoundTitle}
      </h1>
      <p className="mt-3 max-w-md font-mono text-sm leading-relaxed text-retro-muted">
        {errors.notFoundDescription}
      </p>
      <div className="mt-8">
        <PixelButton tone="green" size="md" asChild>
          <Link href="/">{errors.home}</Link>
        </PixelButton>
      </div>
    </PixelContainer>
  );
}
