'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  PixelButton,
  PixelInput,
  PixelStack,
  PixelTextarea,
  useToast,
} from '@pxlkit/ui-kit';
import { ImageUploader } from '@/components/admin/image-uploader';
import { MarkdownEditor } from '@/components/admin/markdown-editor';
import {
  createAdminPost,
  updateAdminPost,
  type AdminPostInput,
} from '@/lib/admin-content-api';
import type { Post } from '@/lib/api-types';
import { slugify } from '@/lib/slugify';
import es from '@/messages/es.json';

type PostFormCopy = {
  fieldTitle: string;
  fieldSlug: string;
  fieldSummary: string;
  fieldContent: string;
  fieldContentHint: string;
  fieldContentRequired: string;
  fieldCover: string;
  fieldCoverHint: string;
  fieldYoutube: string;
  fieldYoutubeHint: string;
  fieldPublished: string;
  save: string;
  savePublish: string;
  cancel: string;
  error: string;
  created: string;
  updated: string;
};

type PostFormProps = {
  copy: PostFormCopy;
  accessToken: string;
  initial?: Post;
};

export function PostForm({ copy, accessToken, initial }: PostFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [summary, setSummary] = useState(initial?.summary ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? '');
  const [youtubeText, setYoutubeText] = useState(
    (initial?.youtubeUrls ?? []).join('\n'),
  );
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  async function onSubmit(event: React.FormEvent, publish: boolean) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const cover = coverUrl.trim();
    const body = content.trim();
    if (!body) {
      setPending(false);
      setError(copy.fieldContentRequired);
      toast.error(es.toast.errorTitle, copy.fieldContentRequired);
      return;
    }

    const payload: AdminPostInput = {
      slug: slug.trim(),
      title: title.trim(),
      summary: summary.trim(),
      content: body,
      coverUrl: cover.length > 0 ? cover : null,
      youtubeUrls: youtubeText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      isPublished: publish,
    };

    try {
      if (isEdit && initial) {
        await updateAdminPost(accessToken, initial.id, payload);
        toast.success(es.toast.savedTitle, copy.updated);
      } else {
        await createAdminPost(accessToken, payload);
        toast.success(es.toast.savedTitle, copy.created);
      }
      router.refresh();
      router.push('/admin/blog');
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="mx-auto w-full max-w-3xl"
      onSubmit={(e) => void onSubmit(e, isPublished)}
    >
      <PixelStack gap={4} align="stretch">
        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.fieldTitle}</span>
          <PixelInput
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            required
            maxLength={200}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.fieldSlug}</span>
          <PixelInput
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(slugify(e.target.value) || e.target.value);
            }}
            required
            maxLength={80}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.fieldSummary}</span>
          <PixelTextarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            required
            rows={3}
          />
        </label>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.fieldContent}</span>
          <MarkdownEditor
            value={content}
            onChange={setContent}
            disabled={pending}
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.fieldContentHint}
          </span>
        </div>

        <ImageUploader
          folder="posts"
          value={coverUrl}
          onChange={setCoverUrl}
          label={copy.fieldCover}
          hint={copy.fieldCoverHint}
          disabled={pending}
        />

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.fieldYoutube}</span>
          <PixelTextarea
            value={youtubeText}
            onChange={(e) => setYoutubeText(e.target.value)}
            rows={3}
            placeholder="https://youtube.com/watch?v=…"
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.fieldYoutubeHint}
          </span>
        </label>

        <label className="flex items-center gap-2 font-mono text-sm text-retro-text">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="size-4 accent-[var(--color-retro-green,theme(colors.green.500))]"
          />
          {copy.fieldPublished}
        </label>

        {error ? (
          <p className="font-mono text-sm text-retro-red" role="alert">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <PixelButton type="submit" tone="green" disabled={pending}>
            {isPublished ? copy.savePublish : copy.save}
          </PixelButton>
          <PixelButton tone="neutral" variant="outline" disabled={pending} asChild>
            <Link href="/admin/blog">{copy.cancel}</Link>
          </PixelButton>
        </div>
      </PixelStack>
    </form>
  );
}
