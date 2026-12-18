'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PixelBadge, PixelButton, PixelStack, useToast } from '@pxlkit/ui-kit';
import { Check, Pause, Pencil, Search, Trash } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { deleteAdminPost, updateAdminPost } from '@/lib/admin-content-api';
import type { Post } from '@/lib/api-types';
import es from '@/messages/es.json';

type PostsTableCopy = {
  blogEmpty: string;
  colTitle: string;
  colSlug: string;
  colStatus: string;
  colDate: string;
  colActions: string;
  statusPublished: string;
  statusDraft: string;
  view: string;
  viewDisabled: string;
  edit: string;
  publish: string;
  unpublish: string;
  delete: string;
  deleteConfirm: string;
  error: string;
};

type PostsTableProps = {
  copy: PostsTableCopy;
  initial: Post[];
  accessToken: string;
};

export function PostsTable({ copy, initial, accessToken }: PostsTableProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [posts, setPosts] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  // Al volver de editar/crear, el server manda `initial` nuevo; sin esto queda el state viejo.
  useEffect(() => {
    setPosts(initial);
  }, [initial]);

  async function onTogglePublish(post: Post) {
    setPendingId(post.id);
    setError(null);
    try {
      const updated = await updateAdminPost(accessToken, post.id, {
        isPublished: !post.isPublished,
      });
      setPosts((list) =>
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

  async function onDelete(post: Post) {
    if (!window.confirm(copy.deleteConfirm.replace('{title}', post.title))) {
      return;
    }
    setPendingId(post.id);
    setError(null);
    try {
      await deleteAdminPost(accessToken, post.id);
      setPosts((list) => list.filter((row) => row.id !== post.id));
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

  if (posts.length === 0) {
    return (
      <p className="font-mono text-sm text-retro-muted">{copy.blogEmpty}</p>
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
            <col className="w-[30%]" />
            <col className="w-[16%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[30%]" />
          </colgroup>
          <thead className="border-b border-retro-border bg-retro-surface">
            <tr className="font-mono text-xs uppercase tracking-wide text-retro-muted">
              <th className="px-3 py-2 font-normal">{copy.colTitle}</th>
              <th className="hidden px-3 py-2 font-normal md:table-cell">
                {copy.colSlug}
              </th>
              <th className="px-3 py-2 font-normal">{copy.colStatus}</th>
              <th className="hidden px-3 py-2 font-normal sm:table-cell">
                {copy.colDate}
              </th>
              <th className="px-3 py-2 font-normal">{copy.colActions}</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => {
              const busy = pendingId === post.id;
              return (
                <tr
                  key={post.id}
                  className="border-b border-retro-border/60 last:border-b-0"
                >
                  <td className="max-w-0 px-3 py-2 align-middle">
                    <p
                      className="truncate font-mono text-sm text-retro-text"
                      title={post.title}
                    >
                      {post.title}
                    </p>
                    <p
                      className="mt-0.5 truncate font-mono text-[11px] text-retro-muted md:hidden"
                      title={post.slug}
                    >
                      {post.slug}
                    </p>
                  </td>
                  <td className="hidden max-w-0 px-3 py-2 align-middle md:table-cell">
                    <p
                      className="truncate font-mono text-xs text-retro-muted"
                      title={post.slug}
                    >
                      {post.slug}
                    </p>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <PixelBadge
                      tone={post.isPublished ? 'green' : 'neutral'}
                      size="sm"
                    >
                      {post.isPublished
                        ? copy.statusPublished
                        : copy.statusDraft}
                    </PixelBadge>
                  </td>
                  <td className="hidden px-3 py-2 align-middle font-mono text-xs text-retro-muted sm:table-cell">
                    {formatDate(post.publishedAt || post.createdAt)}
                  </td>
                  <td className="px-2 py-2 align-middle">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {post.isPublished ? (
                        <PixelButton
                          tone="cyan"
                          variant="outline"
                          size="sm"
                          asChild
                        >
                          <Link
                            href={`/blog/${post.slug}`}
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
                          title={copy.viewDisabled}
                          aria-label={copy.viewDisabled}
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
                          href={`/admin/blog/${post.id}/edit`}
                          title={copy.edit}
                          aria-label={copy.edit}
                          className="inline-flex min-h-8 min-w-8 items-center justify-center px-1.5"
                        >
                          <PxlIcon icon={Pencil} size={16} />
                        </Link>
                      </PixelButton>
                      <PixelButton
                        type="button"
                        tone={post.isPublished ? 'neutral' : 'green'}
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        title={
                          post.isPublished ? copy.unpublish : copy.publish
                        }
                        aria-label={
                          post.isPublished ? copy.unpublish : copy.publish
                        }
                        className="min-h-8 min-w-8 px-1.5"
                        onClick={() => void onTogglePublish(post)}
                      >
                        <PxlIcon
                          icon={post.isPublished ? Pause : Check}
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
                        onClick={() => void onDelete(post)}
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

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('es-AR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}
