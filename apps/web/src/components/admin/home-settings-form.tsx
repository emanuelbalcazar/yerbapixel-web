'use client';

import { useState } from 'react';
import {
  PixelButton,
  PixelInput,
  PixelStack,
  PixelTextarea,
  useToast,
} from '@pxlkit/ui-kit';
import { ImageUploader } from '@/components/admin/image-uploader';
import {
  upsertAdminSetting,
} from '@/lib/admin-content-api';
import type { HomeSettingValue } from '@/lib/api-types';
import es from '@/messages/es.json';

const SECTION_OPTIONS = [
  { id: 'hero', labelKey: 'configSectionHero' },
  { id: 'about', labelKey: 'configSectionAbout' },
  { id: 'featuredGames', labelKey: 'configSectionFeatured' },
  { id: 'latestPosts', labelKey: 'configSectionPosts' },
  { id: 'cta', labelKey: 'configSectionCta' },
] as const;

type SectionId = (typeof SECTION_OPTIONS)[number]['id'];

type HomeSettingsCopy = {
  configKey: string;
  configHero: string;
  configHeroHint: string;
  configFieldEyebrow: string;
  fieldTitle: string;
  fieldSubtitle: string;
  configFieldImage: string;
  configFieldImageHint: string;
  configFieldCtaLabel: string;
  configFieldCtaHref: string;
  configFieldSecondaryCtaLabel: string;
  configFieldSecondaryCtaHref: string;
  configFieldMeta: string;
  configFieldMetaHint: string;
  configFeatured: string;
  configFeaturedHint: string;
  configPostsLimit: string;
  configSections: string;
  configSectionHero: string;
  configSectionAbout: string;
  configSectionFeatured: string;
  configSectionPosts: string;
  configSectionCta: string;
  configCtaBlock: string;
  configCtaBlockHint: string;
  configCtaPrimaryLabel: string;
  configCtaPrimaryHref: string;
  configCtaSecondaryLabel: string;
  configCtaSecondaryHref: string;
  configSave: string;
  configSaved: string;
  configMissing: string;
  error: string;
};

type HomeSettingsFormProps = {
  copy: HomeSettingsCopy;
  accessToken: string;
  settingKey: string;
  initial?: HomeSettingValue | null;
  exists: boolean;
};

export function HomeSettingsForm({
  copy,
  accessToken,
  settingKey,
  initial,
  exists,
}: HomeSettingsFormProps) {
  const { toast } = useToast();
  const hero = initial?.hero;
  const cta = initial?.cta;

  const [eyebrow, setEyebrow] = useState(hero?.eyebrow ?? '');
  const [title, setTitle] = useState(hero?.title ?? '');
  const [subtitle, setSubtitle] = useState(hero?.subtitle ?? '');
  const [imageUrl, setImageUrl] = useState(hero?.imageUrl ?? '');
  const [ctaLabel, setCtaLabel] = useState(hero?.ctaLabel ?? '');
  const [ctaHref, setCtaHref] = useState(hero?.ctaHref ?? '');
  const [secondaryCtaLabel, setSecondaryCtaLabel] = useState(
    hero?.secondaryCtaLabel ?? '',
  );
  const [secondaryCtaHref, setSecondaryCtaHref] = useState(
    hero?.secondaryCtaHref ?? '',
  );
  const [metaText, setMetaText] = useState((hero?.meta ?? []).join('\n'));
  const [ctaEyebrow, setCtaEyebrow] = useState(cta?.eyebrow ?? '');
  const [ctaTitle, setCtaTitle] = useState(cta?.title ?? '');
  const [ctaSubtitle, setCtaSubtitle] = useState(cta?.subtitle ?? '');
  const [ctaPrimaryLabel, setCtaPrimaryLabel] = useState(
    cta?.primaryLabel ?? '',
  );
  const [ctaPrimaryHref, setCtaPrimaryHref] = useState(cta?.primaryHref ?? '');
  const [ctaSecondaryLabel, setCtaSecondaryLabel] = useState(
    cta?.secondaryLabel ?? '',
  );
  const [ctaSecondaryHref, setCtaSecondaryHref] = useState(
    cta?.secondaryHref ?? '',
  );
  const [featuredText, setFeaturedText] = useState(
    (initial?.featuredGameSlugs ?? []).join('\n'),
  );
  const [postsLimit, setPostsLimit] = useState(
    String(initial?.latestPostsLimit ?? 3),
  );
  const [sections, setSections] = useState<SectionId[]>(
    (initial?.sections as SectionId[] | undefined) ??
      SECTION_OPTIONS.map((item) => item.id),
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState(exists);

  function toggleSection(id: SectionId) {
    setSections((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }
      return SECTION_OPTIONS.map((item) => item.id).filter(
        (item) => item === id || current.includes(item),
      );
    });
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const limit = Number.parseInt(postsLimit, 10);
    const meta = lines(metaText);
    const featured = lines(featuredText);
    const image = imageUrl.trim();

    const heroValue: NonNullable<HomeSettingValue['hero']> = {};
    if (eyebrow.trim()) heroValue.eyebrow = eyebrow.trim();
    if (title.trim()) heroValue.title = title.trim();
    if (subtitle.trim()) heroValue.subtitle = subtitle.trim();
    if (image) heroValue.imageUrl = image;
    if (ctaLabel.trim()) heroValue.ctaLabel = ctaLabel.trim();
    if (ctaHref.trim()) heroValue.ctaHref = ctaHref.trim();
    if (secondaryCtaLabel.trim()) {
      heroValue.secondaryCtaLabel = secondaryCtaLabel.trim();
    }
    if (secondaryCtaHref.trim()) {
      heroValue.secondaryCtaHref = secondaryCtaHref.trim();
    }
    if (meta.length > 0) heroValue.meta = meta;

    const value: HomeSettingValue = {
      latestPostsLimit:
        Number.isFinite(limit) && limit > 0 ? limit : 3,
      sections: sections.length > 0 ? sections : [...SECTION_OPTIONS.map((s) => s.id)],
    };
    if (Object.keys(heroValue).length > 0) {
      value.hero = heroValue;
    }

    const ctaValue: NonNullable<HomeSettingValue['cta']> = {};
    if (ctaEyebrow.trim()) ctaValue.eyebrow = ctaEyebrow.trim();
    if (ctaTitle.trim()) ctaValue.title = ctaTitle.trim();
    if (ctaSubtitle.trim()) ctaValue.subtitle = ctaSubtitle.trim();
    if (ctaPrimaryLabel.trim()) ctaValue.primaryLabel = ctaPrimaryLabel.trim();
    if (ctaPrimaryHref.trim()) ctaValue.primaryHref = ctaPrimaryHref.trim();
    if (ctaSecondaryLabel.trim()) {
      ctaValue.secondaryLabel = ctaSecondaryLabel.trim();
    }
    if (ctaSecondaryHref.trim()) {
      ctaValue.secondaryHref = ctaSecondaryHref.trim();
    }
    if (Object.keys(ctaValue).length > 0) {
      value.cta = ctaValue;
    }

    if (featured.length > 0) {
      value.featuredGameSlugs = featured;
    }

    try {
      await upsertAdminSetting(accessToken, settingKey, value);
      setCreated(true);
      toast.success(es.toast.savedTitle, copy.configSaved);
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mx-auto w-full max-w-2xl" onSubmit={(e) => void onSubmit(e)}>
      <PixelStack gap={4} align="stretch">
        {!created ? (
          <p className="font-mono text-sm text-retro-muted">
            {copy.configMissing.replace('{key}', settingKey)}
          </p>
        ) : null}

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.configKey}</span>
          <PixelInput value={settingKey} disabled readOnly />
        </label>

        <div className="rounded-md border border-retro-border/70 bg-retro-surface/20 px-4 py-4">
          <p className="font-pixel text-xs uppercase tracking-wide text-retro-cyan">
            {copy.configHero}
          </p>
          <p className="mt-1 font-mono text-[11px] text-retro-muted">
            {copy.configHeroHint}
          </p>

          <PixelStack gap={3} align="stretch" className="mt-4">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldEyebrow}
              </span>
              <PixelInput
                value={eyebrow}
                onChange={(e) => setEyebrow(e.target.value)}
                maxLength={120}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.fieldTitle}
              </span>
              <PixelInput
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.fieldSubtitle}
              </span>
              <PixelTextarea
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                rows={3}
              />
            </label>

            <ImageUploader
              folder="settings/home"
              value={imageUrl}
              onChange={setImageUrl}
              label={copy.configFieldImage}
              hint={copy.configFieldImageHint}
              disabled={pending}
            />

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldCtaLabel}
              </span>
              <PixelInput
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                maxLength={80}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldCtaHref}
              </span>
              <PixelInput
                value={ctaHref}
                onChange={(e) => setCtaHref(e.target.value)}
                placeholder="/juegos"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldSecondaryCtaLabel}
              </span>
              <PixelInput
                value={secondaryCtaLabel}
                onChange={(e) => setSecondaryCtaLabel(e.target.value)}
                maxLength={80}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldSecondaryCtaHref}
              </span>
              <PixelInput
                value={secondaryCtaHref}
                onChange={(e) => setSecondaryCtaHref(e.target.value)}
                placeholder="/blog"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldMeta}
              </span>
              <PixelTextarea
                value={metaText}
                onChange={(e) => setMetaText(e.target.value)}
                rows={3}
              />
              <span className="font-mono text-[11px] text-retro-muted">
                {copy.configFieldMetaHint}
              </span>
            </label>
          </PixelStack>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.configFeatured}
          </span>
          <PixelTextarea
            value={featuredText}
            onChange={(e) => setFeaturedText(e.target.value)}
            rows={4}
            placeholder="pixel-runner"
          />
          <span className="font-mono text-[11px] text-retro-muted">
            {copy.configFeaturedHint}
          </span>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">
            {copy.configPostsLimit}
          </span>
          <PixelInput
            type="number"
            min={1}
            max={12}
            step={1}
            value={postsLimit}
            onChange={(e) => setPostsLimit(e.target.value)}
          />
        </label>

        <div className="rounded-md border border-retro-border/70 bg-retro-surface/20 px-4 py-4">
          <p className="font-pixel text-xs uppercase tracking-wide text-retro-cyan">
            {copy.configCtaBlock}
          </p>
          <p className="mt-1 font-mono text-[11px] text-retro-muted">
            {copy.configCtaBlockHint}
          </p>

          <PixelStack gap={3} align="stretch" className="mt-4">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configFieldEyebrow}
              </span>
              <PixelInput
                value={ctaEyebrow}
                onChange={(e) => setCtaEyebrow(e.target.value)}
                maxLength={120}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.fieldTitle}
              </span>
              <PixelInput
                value={ctaTitle}
                onChange={(e) => setCtaTitle(e.target.value)}
                maxLength={200}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.fieldSubtitle}
              </span>
              <PixelTextarea
                value={ctaSubtitle}
                onChange={(e) => setCtaSubtitle(e.target.value)}
                rows={3}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configCtaPrimaryLabel}
              </span>
              <PixelInput
                value={ctaPrimaryLabel}
                onChange={(e) => setCtaPrimaryLabel(e.target.value)}
                maxLength={80}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configCtaPrimaryHref}
              </span>
              <PixelInput
                value={ctaPrimaryHref}
                onChange={(e) => setCtaPrimaryHref(e.target.value)}
                placeholder="/juegos"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configCtaSecondaryLabel}
              </span>
              <PixelInput
                value={ctaSecondaryLabel}
                onChange={(e) => setCtaSecondaryLabel(e.target.value)}
                maxLength={80}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs text-retro-muted">
                {copy.configCtaSecondaryHref}
              </span>
              <PixelInput
                value={ctaSecondaryHref}
                onChange={(e) => setCtaSecondaryHref(e.target.value)}
                placeholder="/portfolio"
              />
            </label>
          </PixelStack>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="font-mono text-xs text-retro-muted">
            {copy.configSections}
          </legend>
          {SECTION_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-2 font-mono text-sm text-retro-text"
            >
              <input
                type="checkbox"
                checked={sections.includes(option.id)}
                onChange={() => toggleSection(option.id)}
                className="size-4 accent-[var(--color-retro-green,theme(colors.green.500))]"
              />
              {copy[option.labelKey]}
            </label>
          ))}
        </fieldset>

        {error ? (
          <p className="font-mono text-sm text-retro-red" role="alert">
            {error}
          </p>
        ) : null}

        <PixelButton type="submit" tone="green" disabled={pending}>
          {copy.configSave}
        </PixelButton>
      </PixelStack>
    </form>
  );
}

function lines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
