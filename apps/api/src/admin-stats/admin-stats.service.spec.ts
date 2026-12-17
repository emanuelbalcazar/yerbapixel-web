import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { AdminStatsService } from './admin-stats.service.js';

describe('AdminStatsService', () => {
    let service: AdminStatsService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [AdminStatsService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(AdminStatsService);
        vi.clearAllMocks();
    });

    it('getSummary agrega conteos y top juegos', async () => {
        prisma.game.count
            .mockResolvedValueOnce(2)
            .mockResolvedValueOnce(1);
        prisma.post.count
            .mockResolvedValueOnce(3)
            .mockResolvedValueOnce(4);
        prisma.profile.count
            .mockResolvedValueOnce(5)
            .mockResolvedValueOnce(1);
        prisma.gameView.count.mockResolvedValue(12);
        prisma.gameView.groupBy.mockResolvedValue([
            { gameId: 'g1', _count: { _all: 8 } },
            { gameId: 'g2', _count: { _all: 4 } },
        ]);
        prisma.game.findMany.mockResolvedValue([
            { id: 'g1', slug: 'pixel-runner', title: 'Pixel Runner' },
            { id: 'g2', slug: 'otro', title: 'Otro' },
        ]);

        await expect(service.getSummary()).resolves.toEqual({
            gamesPublished: 2,
            gamesDraft: 1,
            postsPublished: 3,
            postsDraft: 4,
            usersTotal: 5,
            usersBanned: 1,
            viewsTotal: 12,
            topGames: [
                { slug: 'pixel-runner', title: 'Pixel Runner', views: 8 },
                { slug: 'otro', title: 'Otro', views: 4 },
            ],
        });
    });

    it('getSummary sin vistas no consulta juegos', async () => {
        prisma.game.count.mockResolvedValue(0);
        prisma.post.count.mockResolvedValue(0);
        prisma.profile.count.mockResolvedValue(0);
        prisma.gameView.count.mockResolvedValue(0);
        prisma.gameView.groupBy.mockResolvedValue([]);

        const summary = await service.getSummary();

        expect(summary.topGames).toEqual([]);
        expect(prisma.game.findMany).not.toHaveBeenCalled();
    });
});
