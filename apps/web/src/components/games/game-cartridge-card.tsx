import Image from "next/image";
import { PixelBadge, PixelCard } from "@pxlkit/ui-kit";
import type { Game } from "@/lib/api-types";

type GameCartridgeCardProps = {
  game: Game;
};

export function GameCartridgeCard({ game }: GameCartridgeCardProps) {
  return (
    <PixelCard
      href={`/juegos/${game.slug}`}
      interactive
      className="h-full"
      media={
        <div className="relative aspect-[4/3] bg-retro-bg">
          <Image
            src={game.coverUrl}
            alt={game.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      }
      title={game.title}
      description={game.subtitle ?? undefined}
    >
      {game.tags.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {game.tags.slice(0, 3).map((tag) => (
            <PixelBadge key={tag} tone="cyan">
              {tag}
            </PixelBadge>
          ))}
        </div>
      ) : null}
    </PixelCard>
  );
}
