import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { PostsService } from './posts.service.js';

describe('PostsService', () => {
    let service: PostsService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [PostsService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(PostsService);
        vi.clearAllMocks();
    });

    it('findPublished pagina publicados', async () => {
        prisma.post.count.mockResolvedValue(0);
        prisma.post.findMany.mockResolvedValue([]);

        await expect(service.findPublished(1, 9)).resolves.toMatchObject({
            items: [],
            total: 0,
            totalPages: 0,
        });
        expect(prisma.post.count).toHaveBeenCalledWith({ where: { isPublished: true } });
    });

    it('findPublishedBySlug filtra por slug publicado', async () => {
        const row = { slug: 'primer-post', isPublished: true };
        prisma.post.findFirst.mockResolvedValue(row);

        await expect(service.findPublishedBySlug('primer-post')).resolves.toEqual(row);
        expect(prisma.post.findFirst).toHaveBeenCalledWith({
            where: { slug: 'primer-post', isPublished: true },
        });
    });
});
