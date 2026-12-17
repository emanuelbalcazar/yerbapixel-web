import { PixelStarRating } from '@pxlkit/ui-kit';
import { Star } from '@pxlkit/gamification';
import { DetailSectionHeading } from '@/components/games/detail-section-heading';

type GameRatingPanelProps = {
  heading: string;
  emptyLabel: string;
  countLabel: string;
  rateLabel: string;
  loginHint: string;
  /** Promedio de todos los puntajes (1–5); null = sin datos aún. */
  average?: number | null;
  count?: number;
  /** Puntaje del usuario logueado; null = no puntuó / no hay sesión. */
  userScore?: number | null;
};

/** Puntaje de la ficha: promedio del juego + tu voto (sin POST hasta Auth). */
export function GameRatingPanel({
  heading,
  emptyLabel,
  countLabel,
  rateLabel,
  loginHint,
  average = null,
  count = 0,
  userScore = null,
}: GameRatingPanelProps) {
  const hasScores = average !== null && count > 0;

  return (
    <section
      className="mt-10 flex flex-col gap-5 border-t border-retro-border/60 pt-10"
      aria-label={heading}
    >
      <DetailSectionHeading
        title={heading}
        icon={Star}
        tone="gold"
        hint={loginHint}
      />

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="rounded-md border border-retro-border bg-retro-surface/40 px-4 py-4">
          {hasScores ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-end gap-3">
                <p className="font-pixel text-3xl leading-none text-retro-gold sm:text-4xl">
                  {average.toFixed(1)}
                </p>
                <p className="pb-1 font-mono text-sm text-retro-muted">/ 5</p>
              </div>
              <PixelStarRating
                value={average}
                max={5}
                size="md"
                tone="gold"
                interactive={false}
                aria-label={heading}
              />
              <p className="font-mono text-xs text-retro-muted">
                {countLabel.replace('{count}', String(count))}
              </p>
            </div>
          ) : (
            <p className="font-mono text-sm text-retro-muted">{emptyLabel}</p>
          )}
        </div>

        <div className="flex flex-col gap-2 rounded-md border border-dashed border-retro-border bg-retro-bg/60 px-4 py-4">
          <p className="font-mono text-xs text-retro-muted">{rateLabel}</p>
          <PixelStarRating
            value={userScore ?? 0}
            max={5}
            size="lg"
            tone="gold"
            interactive={false}
            showCount
            aria-label={rateLabel}
          />
        </div>
      </div>
    </section>
  );
}
