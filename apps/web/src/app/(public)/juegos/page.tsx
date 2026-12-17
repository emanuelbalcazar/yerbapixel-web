import { Suspense } from 'react';
import { GameList } from '@/components/games/game-list';
import { ApiError, getGames } from '@/lib/api';
import type { Game, Paginated } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';

const GAMES_PAGE_SIZE = 9;

type GamesPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function emptyPage(page: number): Paginated<Game> {
  return { items: [], page, limit: GAMES_PAGE_SIZE, total: 0, totalPages: 0 };
}

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

async function loadPublishedGames(page: number): Promise<Paginated<Game>> {
  try {
    return await getGames({ page, limit: GAMES_PAGE_SIZE });
  } catch (error) {
    if (error instanceof ApiError) {
      return emptyPage(page);
    }
    return emptyPage(page);
  }
}

export default function GamesPage({ searchParams }: GamesPageProps) {
  return (
    <Suspense fallback={null}>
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
  const result = await loadPublishedGames(parsePage(pageParam));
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
