'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import {
  PixelButton,
  PixelInput,
  PixelStack,
  PixelTextarea,
  useToast,
} from '@pxlkit/ui-kit';
import { Upload } from '@pxlkit/ui';
import { ImageUploader } from '@/components/admin/image-uploader';
import { PxlIcon } from '@/components/shared/pxl-icon';
import {
  createAdminGame,
  refreshAdminGameEmbed,
  updateAdminGame,
  type AdminGameInput,
} from '@/lib/admin-content-api';
import type { Game } from '@/lib/api-types';
import { slugify } from '@/lib/slugify';
import { uploadGameAsset } from '@/lib/upload-game-asset';
import es from '@/messages/es.json';

type GameFormCopy = {
  fieldTitle: string;
  fieldGameSlug: string;
  fieldSubtitle: string;
  fieldDescription: string;
  fieldCover: string;
  fieldCoverHint: string;
  fieldBanner: string;
  fieldBannerHint: string;
  fieldGallery: string;
  fieldGalleryHint: string;
  fieldGalleryAdd: string;
  fieldYoutube: string;
  fieldYoutubeHint: string;
  fieldEmbed: string;
  fieldEmbedHint: string;
  refreshEmbed: string;
  refreshEmbedPending: string;
  embedRefreshed: string;
  fieldTags: string;
  fieldTagsHint: string;
  fieldSortOrder: string;
  fieldSortOrderHint: string;
  fieldGamePublished: string;
  save: string;
  savePublish: string;
  cancel: string;
  error: string;
  gamesCreated: string;
  gamesUpdated: string;
};

type GameFormProps = {
  copy: GameFormCopy;
  accessToken: string;
  initial?: Game;
};

export function GameForm({ copy, accessToken, initial }: GameFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [subtitle, setSubtitle] = useState(initial?.subtitle ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? '');
  const [bannerUrl, setBannerUrl] = useState(initial?.bannerUrl ?? '');
  const [galleryUrls, setGalleryUrls] = useState<string[]>(
    initial?.galleryUrls ?? [],
  );
  const [youtubeText, setYoutubeText] = useState(
    (initial?.youtubeUrls ?? []).join('\n'),
  );
  const [gameEmbedUrl, setGameEmbedUrl] = useState(
    initial?.gameEmbedUrl ?? '',
  );
  const [tagsText, setTagsText] = useState((initial?.tags ?? []).join('\n'));
  const [sortOrder, setSortOrder] = useState(String(initial?.sortOrder ?? 0));
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? false);
  const [pending, setPending] = useState(false);
  const [refreshingEmbed, setRefreshingEmbed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  async function onRefreshEmbed() {
    if (!initial) return;
    setRefreshingEmbed(true);
    setError(null);
    try {
      const game = await refreshAdminGameEmbed(accessToken, initial.id);
      setGameEmbedUrl(game.gameEmbedUrl ?? '');
      toast.success(es.toast.savedTitle, copy.embedRefreshed);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setRefreshingEmbed(false);
    }
  }

  async function onSubmit(event: React.FormEvent, publish: boolean) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const cover = coverUrl.trim();
    const banner = bannerUrl.trim();
    const embed = gameEmbedUrl.trim();
    const order = Number.parseInt(sortOrder, 10);

    const payload: AdminGameInput = {
      slug: slug.trim(),
      title: title.trim(),
      subtitle: subtitle.trim().length > 0 ? subtitle.trim() : null,
      description: description.trim(),
      coverUrl: cover.length > 0 ? cover : null,
      bannerUrl: banner.length > 0 ? banner : null,
      galleryUrls,
      youtubeUrls: youtubeText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      gameEmbedUrl: embed.length > 0 ? embed : null,
      tags: parseTags(tagsText),
      isPublished: publish,
      sortOrder: Number.isFinite(order) && order >= 0 ? order : 0,
    };

    try {
      if (isEdit && initial) {
        await updateAdminGame(accessToken, initial.id, payload);
        toast.success(es.toast.savedTitle, copy.gamesUpdated);
      } else {
        await createAdminGame(accessToken, payload);
        toast.success(es.toast.savedTitle, copy.gamesCreated);
      }
      router.refresh();
      router.push('/admin/games');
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
      className="mx-auto w-full max-w-2xl"
      onSubmit={(e) => void onSubmit(e, isPublished)}
    >
      <PixelStack gap={4} align="stretch">
        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldTitle}
          </span>
          <PixelInput
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            required
            maxLength={200}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldGameSlug}
          </span>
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
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldSubtitle}
          </span>
          <PixelInput
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            maxLength={200}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldDescription}
          </span>
          <PixelTextarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={8}
          />
        </label>

        <ImageUploader
          folder="games/covers"
          value={coverUrl}
          onChange={setCoverUrl}
          label={copy.fieldCover}
          hint={copy.fieldCoverHint}
          disabled={pending}
        />

        <ImageUploader
          folder="games/banners"
          value={bannerUrl}
          onChange={setBannerUrl}
          label={copy.fieldBanner}
          hint={copy.fieldBannerHint}
          disabled={pending}
        />

        <GalleryField
          urls={galleryUrls}
          onChange={setGalleryUrls}
          label={copy.fieldGallery}
          hint={copy.fieldGalleryHint}
          addLabel={copy.fieldGalleryAdd}
          disabled={pending}
        />

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldYoutube}
          </span>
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

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldEmbed}
          </span>
          <PixelInput
            value={gameEmbedUrl}
            onChange={(e) => setGameEmbedUrl(e.target.value)}
            placeholder="https://…"
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.fieldEmbedHint}
          </span>
          {isEdit ? (
            <PixelButton
              type="button"
              tone="neutral"
              variant="outline"
              size="sm"
              disabled={pending || refreshingEmbed}
              onClick={() => void onRefreshEmbed()}
            >
              {refreshingEmbed ? copy.refreshEmbedPending : copy.refreshEmbed}
            </PixelButton>
          ) : null}
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldTags}
          </span>
          <PixelTextarea
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            rows={3}
            placeholder={'platformer\nretro'}
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.fieldTagsHint}
          </span>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.fieldSortOrder}
          </span>
          <PixelInput
            type="number"
            min={0}
            step={1}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.fieldSortOrderHint}
          </span>
        </label>

        <label className="flex items-center gap-2 font-mono text-sm text-retro-text">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="size-4 accent-[var(--color-retro-green,theme(colors.green.500))]"
          />
          {copy.fieldGamePublished}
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
          <PixelButton
            tone="neutral"
            variant="outline"
            disabled={pending}
            asChild
          >
            <Link href="/admin/games">{copy.cancel}</Link>
          </PixelButton>
        </div>
      </PixelStack>
    </form>
  );
}

type GalleryFieldProps = {
  urls: string[];
  onChange: (urls: string[]) => void;
  label: string;
  hint: string;
  addLabel: string;
  disabled?: boolean;
};

function GalleryField({
  urls,
  onChange,
  label,
  hint,
  addLabel,
  disabled = false,
}: GalleryFieldProps) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File | null) {
    if (!file) return;
    setPending(true);
    setError(null);
    try {
      const url = await uploadGameAsset('games/gallery', file);
      onChange([...urls, url]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo subir.');
    } finally {
      setPending(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs text-retro-muted">{label}</span>
      {urls.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {urls.map((url) => (
            <li
              key={url}
              className="relative h-20 w-28 overflow-hidden rounded-md border border-retro-border bg-retro-bg"
            >
              <Image
                src={url}
                alt=""
                fill
                className="object-cover"
                sizes="112px"
              />
              <PixelButton
                type="button"
                tone="red"
                variant="ghost"
                size="sm"
                disabled={disabled || pending}
                className="absolute right-0.5 top-0.5 min-h-6 min-w-6 px-1"
                onClick={() => onChange(urls.filter((item) => item !== url))}
              >
                ×
              </PixelButton>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          id={inputId}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          disabled={disabled || pending}
          onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
        />
        <PixelButton
          type="button"
          tone="neutral"
          variant="outline"
          size="sm"
          disabled={disabled || pending}
          onClick={() => fileRef.current?.click()}
        >
          <span className="inline-flex items-center gap-2">
            <PxlIcon icon={Upload} size={14} className="shrink-0" />
            {pending ? 'Subiendo…' : addLabel}
          </span>
        </PixelButton>
      </div>
      <p className="font-mono text-[11px] text-retro-muted">{hint}</p>
      {error ? (
        <p className="font-mono text-xs text-retro-red" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function parseTags(text: string): string[] {
  return text
    .split(/[\n,]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}
