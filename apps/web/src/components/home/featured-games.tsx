import {
  PixelContainer,
  PixelEqualHeightGrid,
  PixelSectionHeader,
} from '@pxlkit/ui-kit';
import { GameCartridgeCard } from '@/components/games/game-cartridge-card';
import type { Game } from '@/lib/api-types';

type FeaturedGamesProps = {
  eyebrow: string;
  title: string;
  description: string;
  emptyLabel: string;
  games: Game[];
};

export function FeaturedGames({
  eyebrow,
  title,
  description,
  emptyLabel,
  games,
}: FeaturedGamesProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding={{ x: 'lg', y: 'md' }}
      aria-labelledby="featured-games-title"
    >
      <PixelSectionHeader
        id="featured-games-title"
        align="start"
        size="md"
        spacing="normal"
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleTone="green"
      />

      <div className="mt-6">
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
    </PixelContainer>
  );
}
