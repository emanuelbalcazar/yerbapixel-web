import {
  PixelAvatar,
  PixelBadge,
  PixelButton,
  PixelEmptyState,
} from '@pxlkit/ui-kit';
import { Scroll, Star } from '@pxlkit/gamification';
import type { GameComment } from '@/lib/api-types';
import { DetailSectionHeading } from '@/components/games/detail-section-heading';
import { PxlIcon } from '@/components/shared/pxl-icon';

type GameCommentsPanelProps = {
  heading: string;
  emptyLabel: string;
  loginHint: string;
  placeholder: string;
  submitLabel: string;
  scoreLabel: string;
  comments?: GameComment[];
};

function formatScore(score: number): string {
  return `${score}/5`;
}

/** Comentarios de la ficha: nombre, fecha, puntaje y texto. */
export function GameCommentsPanel({
  heading,
  emptyLabel,
  loginHint,
  placeholder,
  submitLabel,
  scoreLabel,
  comments = [],
}: GameCommentsPanelProps) {
  return (
    <section
      className="mt-10 flex flex-col gap-5 border-t border-retro-border/60 pt-10"
      aria-label={heading}
    >
      <DetailSectionHeading
        title={
          comments.length > 0 ? `${heading} (${comments.length})` : heading
        }
        icon={Scroll}
        tone="cyan"
        hint={loginHint}
      />

      <form className="flex flex-col gap-3 rounded-md border border-retro-border bg-gradient-to-br from-retro-surface/50 to-retro-bg p-4 sm:p-5">
        <p className="flex items-center gap-2 font-mono text-xs text-retro-muted">
          <PxlIcon icon={Star} size={14} />
          {scoreLabel}
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={scoreLabel}>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              disabled
              aria-label={`${value}`}
              className="inline-flex size-9 items-center justify-center rounded-md border border-retro-border bg-retro-bg font-pixel text-xs text-retro-muted disabled:cursor-not-allowed"
            >
              <PxlIcon icon={Star} size={14} />
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="game-comment-draft">
          {placeholder}
        </label>
        <textarea
          id="game-comment-draft"
          name="content"
          rows={3}
          disabled
          placeholder={placeholder}
          className="w-full resize-y rounded-md border border-retro-border bg-retro-bg px-3 py-2 font-mono text-sm text-retro-text placeholder:text-retro-muted disabled:cursor-not-allowed disabled:opacity-70"
        />
        <div className="flex justify-end">
          <PixelButton type="submit" tone="green" size="sm" disabled>
            {submitLabel}
          </PixelButton>
        </div>
      </form>

      {comments.length === 0 ? (
        <PixelEmptyState
          title={emptyLabel}
          description={loginHint}
          icon={<PxlIcon icon={Scroll} size={28} />}
        />
      ) : (
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => {
            const displayName =
              comment.author.name || comment.author.username;
            return (
              <li
                key={comment.id}
                className="rounded-md border border-retro-border/80 bg-retro-surface/30 px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <PixelAvatar
                      size="sm"
                      name={displayName}
                      src={comment.author.avatarUrl ?? undefined}
                      colorSeed={comment.author.username}
                      tone="cyan"
                    />
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <p className="truncate font-pixel text-xs text-retro-text">
                        {displayName}
                      </p>
                      {comment.score !== null ? (
                        <PixelBadge tone="gold" size="sm">
                          <span className="inline-flex items-center gap-1">
                            <PxlIcon icon={Star} size={12} />
                            {formatScore(comment.score)}
                          </span>
                        </PixelBadge>
                      ) : null}
                    </div>
                  </div>
                  <time
                    className="font-mono text-xs text-retro-muted"
                    dateTime={comment.createdAt}
                  >
                    {new Date(comment.createdAt).toLocaleDateString('es-AR', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                <p className="mt-3 font-mono text-sm leading-relaxed text-retro-text">
                  {comment.content}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
