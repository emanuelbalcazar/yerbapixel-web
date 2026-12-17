import {
  PixelContainer,
  PixelEqualHeightGrid,
  PixelSectionHeader,
} from '@pxlkit/ui-kit';
import { GameCartridgeCard } from '@/components/games/game-cartridge-card';
import { CatalogPagination } from '@/components/shared/catalog-pagination';
import type { Game } from '@/lib/api-types';

type GameListProps = {
  eyebrow: string;
  title: string;
  description: string;
  emptyLabel: string;
  games: Game[];
  page: number;
  totalPages: number;
  prevLabel: string;
  nextLabel: string;
  paginationLabel: string;
};

export function GameList({
  eyebrow,
  title,
  description,
  emptyLabel,
  games,
  page,
  totalPages,
  prevLabel,
  nextLabel,
  paginationLabel,
}: GameListProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding="lg"
      className="flex-1"
      aria-labelledby="games-list-title"
    >
      <PixelSectionHeader
        id="games-list-title"
        align="start"
        size="md"
        spacing="normal"
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleTone="green"
      />

      <div className="mt-10">
        {games.length === 0 ? (
          <p className="font-mono text-sm text-retro-muted">{emptyLabel}</p>
        ) : (
          <PixelEqualHeightGrid cols={{ base: 1, sm: 2, lg: 3 }} gap={5}>
            {games.map((game) => (
              <GameCartridgeCard key={game.id} game={game} />
            ))}
          </PixelEqualHeightGrid>
        )}
      </div>

      <CatalogPagination
        page={page}
        totalPages={totalPages}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        ariaLabel={paginationLabel}
      />
    </PixelContainer>
  );
}
