import { PixelStatCard } from '@pxlkit/ui-kit';
import { History } from '@pxlkit/ui';
import { Trophy } from '@pxlkit/gamification';
import { DetailSectionHeading } from '@/components/games/detail-section-heading';
import { PxlIcon } from '@/components/shared/pxl-icon';

type GameExtrasPanelProps = {
  heading: string;
  achievementsLabel: string;
  achievementsHint: string;
  viewsLabel: string;
  viewsHint: string;
  viewCount?: number | null;
  achievementCount?: number | null;
};

/**
 * Bloques extra de la ficha (logros / vistas) listos para enchufar API.
 * Solo estructura por ahora.
 */
export function GameExtrasPanel({
  heading,
  achievementsLabel,
  achievementsHint,
  viewsLabel,
  viewsHint,
  viewCount = null,
  achievementCount = null,
}: GameExtrasPanelProps) {
  return (
    <section
      className="mt-10 flex flex-col gap-5 border-t border-retro-border/60 pt-10"
      aria-label={heading}
    >
      <DetailSectionHeading title={heading} icon={Trophy} tone="purple" />

      <div className="grid gap-4 sm:grid-cols-2">
        <PixelStatCard
          label={achievementsLabel}
          value={achievementCount === null ? '—' : String(achievementCount)}
          trend={achievementsHint}
          tone="gold"
          valueTone
          icon={<PxlIcon icon={Trophy} size={22} />}
          iconPosition="top"
        />
        <PixelStatCard
          label={viewsLabel}
          value={viewCount === null ? '—' : String(viewCount)}
          trend={viewsHint}
          tone="cyan"
          valueTone
          icon={<PxlIcon icon={History} size={22} />}
          iconPosition="top"
        />
      </div>
    </section>
  );
}
