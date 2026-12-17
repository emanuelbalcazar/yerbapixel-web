import { NotFoundException } from '@nestjs/common';
import type { Game as PrismaGame } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPrismaMock, type PrismaMock } from '../../test/prisma-mock.js';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { Game } from './game.entity.js';

const sampleGame = {
    id: '11111111-1111-1111-1111-111111111111',
    slug: 'pixel-runner',
    title: 'Pixel Runner',
    subtitle: null,
    description: 'Endless runner',
    coverUrl: 'https://cdn.example/cover.webp',
    bannerUrl: null,
    galleryUrls: [],
    youtubeUrls: [],
    gameEmbedUrl: 'https://cdn.example/embed',
    tags: ['arcade'],
    isPublished: true,
    sortOrder: 1,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
} satisfies PrismaGame;

describe('Game', () => {
    let prisma: PrismaMock;

    beforeEach(() => {
        prisma = createPrismaMock();
        vi.clearAllMocks();
    });

    it('create delega a prisma.game.create', async () => {
        prisma.game.create.mockResolvedValue(sampleGame);
        const dto = {
            slug: sampleGame.slug,
            title: sampleGame.title,
            description: sampleGame.description,
            coverUrl: sampleGame.coverUrl,
            gameEmbedUrl: sampleGame.gameEmbedUrl,
        };

        await expect(Game.create(prisma as unknown as PrismaService, dto)).resolves.toEqual(
            sampleGame,
        );
        expect(prisma.game.create).toHaveBeenCalledWith({ data: dto });
    });

    it('findPublished pagina y acota la página al total', async () => {
        prisma.game.count.mockResolvedValue(25);
        prisma.game.findMany.mockResolvedValue([sampleGame]);

        const result = await Game.findPublished(prisma as unknown as PrismaService, 99, 10);

        expect(result).toEqual({
            items: [sampleGame],
            page: 3,
            limit: 10,
            total: 25,
            totalPages: 3,
        });
        expect(prisma.game.findMany).toHaveBeenCalledWith({
            where: { isPublished: true },
            orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
            skip: 20,
            take: 10,
        });
    });

    it('findAll lista sin filtrar publicados', async () => {
        prisma.game.count.mockResolvedValue(1);
        prisma.game.findMany.mockResolvedValue([sampleGame]);

        await Game.findAll(prisma as unknown as PrismaService, 1, 20);

        expect(prisma.game.count).toHaveBeenCalledWith({ where: {} });
        expect(prisma.game.findMany).toHaveBeenCalledWith(
            expect.objectContaining({ where: {}, take: 20 }),
        );
    });

    it('findPublished con total 0 no pide skip negativo', async () => {
        prisma.game.count.mockResolvedValue(0);
        prisma.game.findMany.mockResolvedValue([]);

        const result = await Game.findPublished(prisma as unknown as PrismaService, 5, 9);

        expect(result.page).toBe(1);
        expect(result.totalPages).toBe(0);
        expect(prisma.game.findMany).toHaveBeenCalledWith(
            expect.objectContaining({ skip: 0, take: 9 }),
        );
    });

    it('findPublishedBySlug lanza NotFound si no hay fila', async () => {
        prisma.game.findFirst.mockResolvedValue(null);

        await expect(
            Game.findPublishedBySlug(prisma as unknown as PrismaService, 'missing'),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('findPublishedBySlug devuelve la fila publicada', async () => {
        prisma.game.findFirst.mockResolvedValue(sampleGame);

        await expect(
            Game.findPublishedBySlug(prisma as unknown as PrismaService, 'pixel-runner'),
        ).resolves.toEqual(sampleGame);
        expect(prisma.game.findFirst).toHaveBeenCalledWith({
            where: { slug: 'pixel-runner', isPublished: true },
        });
    });

    it('findById lanza NotFound si falta', async () => {
        prisma.game.findUnique.mockResolvedValue(null);

        await expect(
            Game.findById(prisma as unknown as PrismaService, sampleGame.id),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('update y delete delegan a prisma', async () => {
        prisma.game.findUnique.mockResolvedValue(sampleGame);
        prisma.game.update.mockResolvedValue(sampleGame);
        prisma.game.delete.mockResolvedValue(sampleGame);

        await Game.update(prisma as unknown as PrismaService, sampleGame.id, { title: 'Nuevo' });
        await Game.delete(prisma as unknown as PrismaService, sampleGame.id);

        expect(prisma.game.update).toHaveBeenCalledWith({
            where: { id: sampleGame.id },
            data: { title: 'Nuevo' },
        });
        expect(prisma.game.delete).toHaveBeenCalledWith({ where: { id: sampleGame.id } });
    });
});
