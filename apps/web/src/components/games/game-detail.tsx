import Link from 'next/link';
import {
  PixelBadge,
  PixelButton,
  PixelCluster,
  PixelContainer,
  PixelDivider,
  PixelFadeIn,
  PixelSectionHeader,
} from '@pxlkit/ui-kit';
import { Play } from '@pxlkit/ui';
import { Flag, Gem, Scroll, Target } from '@pxlkit/gamification';
import { DetailSectionHeading } from '@/components/games/detail-section-heading';
import { GameCommentsPanel } from '@/components/games/game-comments-panel';
import { GameEmbed } from '@/components/games/game-embed';
import { GameExtrasPanel } from '@/components/games/game-extras-panel';
import { GameRatingPanel } from '@/components/games/game-rating-panel';
import { ImageCarousel } from '@/components/games/image-carousel';
import { DetailBanner } from '@/components/shared/detail-banner';
import { PxlIcon } from '@/components/shared/pxl-icon';
import { VideoEmbed } from '@/components/shared/video-embed';
import type { Game, GameComment, GameRatingSummary } from '@/lib/api-types';
import { isUsableMediaUrl } from '@/lib/media-url';

type GameDetailCopy = {
  backLabel: string;
  eyebrow: string;
  updatedLabel: string;
  aboutLabel: string;
  playLabel: string;
  playHint: string;
  playMobileHint: string;
  galleryLabel: string;
  videosLabel: string;
  prevSlide: string;
  nextSlide: string;
  ratingHeading: string;
  ratingEmpty: string;
  ratingCount: string;
  rateLabel: string;
  ratingLoginHint: string;
  commentsHeading: string;
  commentsEmpty: string;
  commentPlaceholder: string;
  commentSubmit: string;
  commentScore: string;
  commentsLoginHint: string;
  extrasHeading: string;
  achievementsLabel: string;
  achievementsHint: string;
  viewsLabel: string;
  viewsHint: string;
};

type GameDetailProps = {
  game: Game;
  copy: GameDetailCopy;
  rating?: GameRatingSummary | null;
  comments?: GameComment[];
};

export function GameDetailView({
  game,
  copy,
  rating = null,
  comments = [],
}: GameDetailProps) {
  const gallery = (game.galleryUrls ?? []).filter(isUsableMediaUrl);
  const videos = game.youtubeUrls ?? [];
  const bannerSrc =
    [game.bannerUrl, game.coverUrl].find((url) => isUsableMediaUrl(url)) ?? null;
  const updatedAt = game.updatedAt ? new Date(game.updatedAt) : null;
  const updatedLabel =
    updatedAt && !Number.isNaN(updatedAt.getTime())
      ? updatedAt.toLocaleDateString('es-AR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null;

  return (
    <PixelContainer as="article" maxWidth="xl" padding="lg" className="flex-1">
      <PixelFadeIn duration={350}>
        <PixelButton tone="cyan" variant="outline" size="sm" asChild>
          <Link href="/juegos">{copy.backLabel}</Link>
        </PixelButton>

        <DetailBanner src={bannerSrc} alt={game.title} />

        <header className="mt-6 sm:mt-8">
          <PixelSectionHeader
            align="start"
            size="lg"
            spacing="tight"
            eyebrow={copy.eyebrow}
            title={game.title}
            description={game.subtitle ?? undefined}
            titleTone="green"
            as="h1"
          />

          {updatedLabel ? (
            <p className="mt-3 font-mono text-xs text-retro-muted">
              {copy.updatedLabel}{' '}
              <time dateTime={game.updatedAt}>{updatedLabel}</time>
            </p>
          ) : null}

          {game.tags.length > 0 ? (
            <PixelCluster gap={2} className="mt-4">
              {game.tags.map((tag) => (
                <PixelBadge key={tag} tone="green" variant="soft">
                  <span className="inline-flex items-center gap-1.5">
                    <PxlIcon icon={Flag} size={12} />
                    {tag}
                  </span>
                </PixelBadge>
              ))}
            </PixelCluster>
          ) : null}
        </header>

        <div className="mt-6 rounded-md border border-retro-border/70 bg-retro-surface/35 px-4 py-4 sm:px-5 sm:py-5">
          <div className="mb-3 flex items-center gap-2 text-retro-cyan">
            <PxlIcon icon={Scroll} size={16} />
            <span className="font-pixel text-[10px] uppercase tracking-wide sm:text-xs">
              {copy.aboutLabel}
            </span>
          </div>
          <p className="max-w-3xl whitespace-pre-wrap font-mono text-sm leading-relaxed text-retro-text sm:text-base">
            {game.description}
          </p>
        </div>

        <ImageCarousel
          urls={gallery}
          alt={game.title}
          heading={copy.galleryLabel}
          prevLabel={copy.prevSlide}
          nextLabel={copy.nextSlide}
          headingIcon={Gem}
        />

        <PixelDivider spacing="lg" />

        <section className="flex flex-col gap-4" aria-label={copy.playLabel}>
          <DetailSectionHeading
            title={copy.playLabel}
            icon={Play}
            tone="green"
          />
          <GameEmbed
            src={game.gameEmbedUrl}
            playLabel={copy.playLabel}
            emptyTitle={copy.playLabel}
            emptyDescription={copy.playHint}
            mobileHint={copy.playMobileHint}
          />
        </section>

        {videos.length > 0 ? (
          <section
            className="mt-10 flex flex-col gap-4"
            aria-label={copy.videosLabel}
          >
            <DetailSectionHeading
              title={copy.videosLabel}
              icon={Target}
              tone="pink"
            />
            {videos.map((url) => (
              <VideoEmbed
                key={url}
                url={url}
                title={`${game.title} — video`}
              />
            ))}
          </section>
        ) : null}

        <GameRatingPanel
          heading={copy.ratingHeading}
          emptyLabel={copy.ratingEmpty}
          countLabel={copy.ratingCount}
          rateLabel={copy.rateLabel}
          loginHint={copy.ratingLoginHint}
          average={rating?.average ?? null}
          count={rating?.count ?? 0}
          userScore={rating?.userScore ?? null}
        />

        <GameCommentsPanel
          heading={copy.commentsHeading}
          emptyLabel={copy.commentsEmpty}
          loginHint={copy.commentsLoginHint}
          placeholder={copy.commentPlaceholder}
          submitLabel={copy.commentSubmit}
          scoreLabel={copy.commentScore}
          comments={comments}
        />

        <GameExtrasPanel
          heading={copy.extrasHeading}
          achievementsLabel={copy.achievementsLabel}
          achievementsHint={copy.achievementsHint}
          viewsLabel={copy.viewsLabel}
          viewsHint={copy.viewsHint}
        />
      </PixelFadeIn>
    </PixelContainer>
  );
}
