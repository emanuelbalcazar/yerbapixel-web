'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PixelBadge, PixelButton, PixelStack, useToast } from '@pxlkit/ui-kit';
import { Check, Pause, Pencil, Search, Trash } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { deleteAdminGame, updateAdminGame } from '@/lib/admin-content-api';
import type { Game } from '@/lib/api-types';
import es from '@/messages/es.json';

type GamesTableCopy = {
  gamesEmpty: string;
  colTitle: string;
  colSlug: string;
  colStatus: string;
  colSort: string;
  colActions: string;
  statusPublished: string;
  statusDraft: string;
  view: string;
  gamesViewDisabled: string;
  edit: string;
  publish: string;
  unpublish: string;
  delete: string;
  gamesDeleteConfirm: string;
  error: string;
};

type GamesTableProps = {
  copy: GamesTableCopy;
  initial: Game[];
  accessToken: string;
};

export function GamesTable({ copy, initial, accessToken }: GamesTableProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [games, setGames] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  // Al volver de editar/crear, el server manda `initial` nuevo; sin esto queda el state viejo.
  useEffect(() => {
    setGames(initial);
  }, [initial]);

  async function onTogglePublish(game: Game) {
    setPendingId(game.id);
    setError(null);
    try {
      const updated = await updateAdminGame(accessToken, game.id, {
        isPublished: !game.isPublished,
      });
      setGames((list) =>
        list.map((row) => (row.id === updated.id ? updated : row)),
      );
      toast.success(es.toast.savedTitle, es.toast.savedMessage);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPendingId(null);
    }
  }

  async function onDelete(game: Game) {
    if (
      !window.confirm(copy.gamesDeleteConfirm.replace('{title}', game.title))
    ) {
      return;
    }
    setPendingId(game.id);
    setError(null);
    try {
      await deleteAdminGame(accessToken, game.id);
      setGames((list) => list.filter((row) => row.id !== game.id));
      toast.success(es.toast.savedTitle, es.toast.savedMessage);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPendingId(null);
    }
  }

  if (games.length === 0) {
    return (
      <p className="font-mono text-sm text-retro-muted">{copy.gamesEmpty}</p>
    );
  }

  return (
    <PixelStack gap={3} align="stretch" className="w-full">
      {error ? (
        <p className="font-mono text-sm text-retro-red" role="alert">
          {error}
        </p>
      ) : null}
      <div className="rounded-md border border-retro-border">
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[28%]" />
            <col className="w-[16%]" />
            <col className="w-[12%]" />
            <col className="w-[10%]" />
            <col className="w-[34%]" />
          </colgroup>
          <thead className="border-b border-retro-border bg-retro-surface">
            <tr className="font-mono text-xs uppercase tracking-wide text-retro-muted">
              <th className="px-3 py-2 font-normal">{copy.colTitle}</th>
              <th className="hidden px-3 py-2 font-normal md:table-cell">
                {copy.colSlug}
              </th>
              <th className="px-3 py-2 font-normal">{copy.colStatus}</th>
              <th className="hidden px-3 py-2 font-normal sm:table-cell">
                {copy.colSort}
              </th>
              <th className="px-3 py-2 font-normal">{copy.colActions}</th>
            </tr>
          </thead>
          <tbody>
            {games.map((game) => {
              const busy = pendingId === game.id;
              return (
                <tr
                  key={game.id}
                  className="border-b border-retro-border/60 last:border-b-0"
                >
                  <td className="max-w-0 px-3 py-2 align-middle">
                    <p
                      className="truncate font-mono text-sm text-retro-text"
                      title={game.title}
                    >
                      {game.title}
                    </p>
                    <p
                      className="mt-0.5 truncate font-mono text-[11px] text-retro-muted md:hidden"
                      title={game.slug}
                    >
                      {game.slug}
                    </p>
                  </td>
                  <td className="hidden max-w-0 px-3 py-2 align-middle md:table-cell">
                    <p
                      className="truncate font-mono text-xs text-retro-muted"
                      title={game.slug}
                    >
                      {game.slug}
                    </p>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <PixelBadge
                      tone={game.isPublished ? 'green' : 'neutral'}
                      size="sm"
                    >
                      {game.isPublished
                        ? copy.statusPublished
                        : copy.statusDraft}
                    </PixelBadge>
                  </td>
                  <td className="hidden px-3 py-2 align-middle font-mono text-xs text-retro-muted sm:table-cell">
                    {game.sortOrder}
                  </td>
                  <td className="px-2 py-2 align-middle">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {game.isPublished ? (
                        <PixelButton
                          tone="cyan"
                          variant="outline"
                          size="sm"
                          asChild
                        >
                          <Link
                            href={`/juegos/${game.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            title={copy.view}
                            aria-label={copy.view}
                            className="inline-flex min-h-8 min-w-8 items-center justify-center px-1.5"
                          >
                            <PxlIcon icon={Search} size={16} />
                          </Link>
                        </PixelButton>
                      ) : (
                        <PixelButton
                          tone="neutral"
                          variant="ghost"
                          size="sm"
                          disabled
                          title={copy.gamesViewDisabled}
                          aria-label={copy.gamesViewDisabled}
                          className="min-h-8 min-w-8 px-1.5"
                        >
                          <PxlIcon icon={Search} size={16} />
                        </PixelButton>
                      )}
                      <PixelButton
                        tone="neutral"
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <Link
                          href={`/admin/games/${game.id}/edit`}
                          title={copy.edit}
                          aria-label={copy.edit}
                          className="inline-flex min-h-8 min-w-8 items-center justify-center px-1.5"
                        >
                          <PxlIcon icon={Pencil} size={16} />
                        </Link>
                      </PixelButton>
                      <PixelButton
                        type="button"
                        tone={game.isPublished ? 'neutral' : 'green'}
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        title={
                          game.isPublished ? copy.unpublish : copy.publish
                        }
                        aria-label={
                          game.isPublished ? copy.unpublish : copy.publish
                        }
                        className="min-h-8 min-w-8 px-1.5"
                        onClick={() => void onTogglePublish(game)}
                      >
                        <PxlIcon
                          icon={game.isPublished ? Pause : Check}
                          size={16}
                        />
                      </PixelButton>
                      <PixelButton
                        type="button"
                        tone="red"
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        title={copy.delete}
                        aria-label={copy.delete}
                        className="min-h-8 min-w-8 px-1.5"
                        onClick={() => void onDelete(game)}
                      >
                        <PxlIcon icon={Trash} size={16} />
                      </PixelButton>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PixelStack>
  );
}
