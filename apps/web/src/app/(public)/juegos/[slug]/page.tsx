import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { GameDetailView } from '@/components/games/game-detail';
import { PageLoader } from '@/components/shared/page-loader';
import { ApiError, getGameBySlug } from '@/lib/api';
import type { Game } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';

export default function GameDetailPage({
  params,
}: PageProps<'/juegos/[slug]'>) {
  return (
    <Suspense fallback={<PageLoader />}>
      <GameDetailBody params={params} />
    </Suspense>
  );
}

async function loadGame(slug: string): Promise<Game | null> {
  try {
    return await getGameBySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

async function GameDetailBody({
  params,
}: {
  params: PageProps<'/juegos/[slug]'>['params'];
}) {
  const { slug } = await params;
  const messages = getMessages('es');
  const game = await loadGame(slug);

  if (!game) {
    notFound();
  }

  const { gameDetail } = messages.pages;

  return (
    <GameDetailView
      game={game}
      copy={{
        backLabel: gameDetail.backToList,
        eyebrow: gameDetail.eyebrow,
        aboutLabel: gameDetail.about,
        playLabel: gameDetail.play,
        playHint: gameDetail.playHint,
        expandLabel: gameDetail.expand,
        exitExpandLabel: gameDetail.exitExpand,
        installLabel: gameDetail.install,
        galleryLabel: gameDetail.gallery,
        videosLabel: gameDetail.videos,
        prevSlide: gameDetail.prevSlide,
        nextSlide: gameDetail.nextSlide,
        ratingHeading: gameDetail.rating,
        ratingEmpty: gameDetail.ratingEmpty,
        ratingCount: gameDetail.ratingCount,
        rateLabel: gameDetail.rate,
        ratingLoginHint: gameDetail.ratingLoginHint,
        commentsHeading: gameDetail.comments,
        commentsEmpty: gameDetail.commentsEmpty,
        commentPlaceholder: gameDetail.commentPlaceholder,
        commentSubmit: gameDetail.commentSubmit,
        commentScore: gameDetail.commentScore,
        commentsLoginHint: gameDetail.commentsLoginHint,
        extrasHeading: gameDetail.extras,
        achievementsLabel: gameDetail.achievements,
        achievementsHint: gameDetail.achievementsHint,
        viewsLabel: gameDetail.views,
        viewsHint: gameDetail.viewsHint,
      }}
    />
  );
}
