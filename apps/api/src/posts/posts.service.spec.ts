import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SupabaseService } from '../auth/supabase.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { PostsService } from './posts.service.js';

describe('PostsService', () => {
    let service: PostsService;
    let prisma: PrismaMock;
    const supabase = {
        removeGameAssets: vi.fn(),
    };

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                PostsService,
                { provide: PrismaService, useValue: prisma },
                { provide: SupabaseService, useValue: supabase },
            ],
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

    it('findAll y findById delegan a la entidad', async () => {
        prisma.post.count.mockResolvedValue(0);
        prisma.post.findMany.mockResolvedValue([]);
        const row = { id: 'p1', slug: 'x' };
        prisma.post.findUnique.mockResolvedValue(row);

        await expect(service.findAll(1, 20)).resolves.toMatchObject({ items: [], total: 0 });
        await expect(service.findById('p1')).resolves.toEqual(row);
        expect(prisma.post.findUnique).toHaveBeenCalledWith({ where: { id: 'p1' } });
    });

    it('remove borra la fila y limpia coverUrl del storage', async () => {
        const row = {
            id: 'p1',
            coverUrl: 'https://abc.supabase.co/storage/v1/object/public/game-assets/posts/a.webp',
        };
        prisma.post.delete.mockResolvedValue(row);
        supabase.removeGameAssets.mockResolvedValue(undefined);

        await expect(service.remove('p1')).resolves.toEqual(row);
        expect(prisma.post.delete).toHaveBeenCalledWith({ where: { id: 'p1' } });
        expect(supabase.removeGameAssets).toHaveBeenCalledWith([row.coverUrl]);
    });
});

