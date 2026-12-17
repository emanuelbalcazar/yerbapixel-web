import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AdminStatsDto } from './dto/admin-stats.dto.js';

@Injectable()
export class AdminStatsService {

    constructor(private readonly prisma: PrismaService) {}

    async getSummary(): Promise<AdminStatsDto> {
        const [
            gamesPublished,
            gamesDraft,
            postsPublished,
            postsDraft,
            usersTotal,
            usersBanned,
            viewsTotal,
            topRows,
        ] = await Promise.all([
            this.prisma.game.count({ where: { isPublished: true } }),
            this.prisma.game.count({ where: { isPublished: false } }),
            this.prisma.post.count({ where: { isPublished: true } }),
            this.prisma.post.count({ where: { isPublished: false } }),
            this.prisma.profile.count(),
            this.prisma.profile.count({ where: { bannedAt: { not: null } } }),
            this.prisma.gameView.count(),
            this.prisma.gameView.groupBy({
                by: ['gameId'],
                _count: { _all: true },
                orderBy: { _count: { gameId: 'desc' } },
                take: 10,
            }),
        ]);

        const gameIds = topRows.map((row) => row.gameId);
        const games = gameIds.length
            ? await this.prisma.game.findMany({
                where: { id: { in: gameIds } },
                select: { id: true, slug: true, title: true },
            })
            : [];
        const byId = new Map(games.map((game) => [game.id, game]));

        const topGames = topRows
            .map((row) => {
                const game = byId.get(row.gameId);
                if (!game) return null;
                return {
                    slug: game.slug,
                    title: game.title,
                    views: row._count._all,
                };
            })
            .filter((row): row is NonNullable<typeof row> => row != null);

        return {
            gamesPublished,
            gamesDraft,
            postsPublished,
            postsDraft,
            usersTotal,
            usersBanned,
            viewsTotal,
            topGames,
        };
    }
}
