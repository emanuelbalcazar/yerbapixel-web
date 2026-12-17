import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { GamesService } from './games.service.js';

describe('GamesService', () => {
    let service: GamesService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [GamesService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(GamesService);
        vi.clearAllMocks();
    });

    it('findPublished usa defaults de paginación de la entidad', async () => {
        prisma.game.count.mockResolvedValue(0);
        prisma.game.findMany.mockResolvedValue([]);

        const result = await service.findPublished();

        expect(result).toEqual({
            items: [],
            page: 1,
            limit: 9,
            total: 0,
            totalPages: 0,
        });
        expect(prisma.game.findMany).toHaveBeenCalledWith(
            expect.objectContaining({ skip: 0, take: 9 }),
        );
    });

    it('findPublishedBySlug reenvía el slug', async () => {
        const row = { slug: 'pixel-runner', isPublished: true };
        prisma.game.findFirst.mockResolvedValue(row);

        await expect(service.findPublishedBySlug('pixel-runner')).resolves.toEqual(row);
        expect(prisma.game.findFirst).toHaveBeenCalledWith({
            where: { slug: 'pixel-runner', isPublished: true },
        });
    });

    it('findAll y findById delegan a la entidad', async () => {
        prisma.game.count.mockResolvedValue(0);
        prisma.game.findMany.mockResolvedValue([]);
        const row = { id: 'g1', slug: 'x' };
        prisma.game.findUnique.mockResolvedValue(row);

        await expect(service.findAll(1, 20)).resolves.toMatchObject({ items: [], total: 0 });
        await expect(service.findById('g1')).resolves.toEqual(row);
        expect(prisma.game.findUnique).toHaveBeenCalledWith({ where: { id: 'g1' } });
    });
});

