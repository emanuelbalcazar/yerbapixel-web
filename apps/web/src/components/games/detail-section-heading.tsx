import { type PxlKitData } from '@pxlkit/core';
import { PixelIconFrame, type ToneKey } from '@pxlkit/ui-kit';
import { PxlIcon } from '@/components/shared/pxl-icon';

type DetailSectionHeadingProps = {
  title: string;
  icon: PxlKitData;
  tone?: ToneKey;
  hint?: string;
};

/** Título de sección de la ficha con marco de icono pixel. */
export function DetailSectionHeading({
  title,
  icon,
  tone = 'green',
  hint,
}: DetailSectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <PixelIconFrame
          icon={<PxlIcon icon={icon} size={18} />}
          size={48}
          tone={tone}
          shape="rounded"
        />
        <h2 className="font-pixel text-xs text-retro-text sm:text-sm">{title}</h2>
      </div>
      {hint ? (
        <p className="max-w-xs font-mono text-xs leading-relaxed text-retro-muted sm:text-sm">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
