import { Suspense } from 'react';
import { GameList } from '@/components/games/game-list';
import { PageLoader } from '@/components/shared/page-loader';
import { getGames } from '@/lib/api';
import { getMessages } from '@/lib/messages';

const GAMES_PAGE_SIZE = 9;

type GamesPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export default function GamesPage({ searchParams }: GamesPageProps) {
  return (
    <Suspense fallback={<PageLoader />}>
      <GamesBody searchParams={searchParams} />
    </Suspense>
  );
}

async function GamesBody({
  searchParams,
}: {
  searchParams: GamesPageProps['searchParams'];
}) {
  const messages = getMessages('es');
  const { page: pageParam } = await searchParams;
  // Si la API cae, el error sube a app/error.tsx.
  const result = await getGames({
    page: parsePage(pageParam),
    limit: GAMES_PAGE_SIZE,
  });
  const { games } = messages.pages;

  return (
    <GameList
      eyebrow={games.eyebrow}
      title={games.title}
      description={games.description}
      emptyLabel={games.empty}
      games={result.items}
      page={result.page}
      totalPages={result.totalPages}
      prevLabel={games.prevPage}
      nextLabel={games.nextPage}
      paginationLabel={games.paginationLabel}
    />
  );
}
