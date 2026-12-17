import { NotFoundException } from '@nestjs/common';
import type { Post as PrismaPost } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../../test/prisma-mock.js';
import { Post } from './post.entity.js';

const samplePost = {
    id: '22222222-2222-2222-2222-222222222222',
    slug: 'primer-post',
    title: 'Primer post',
    summary: 'Resumen',
    content: 'Cuerpo',
    coverUrl: 'https://cdn.example/post.webp',
    youtubeUrls: [],
    isPublished: true,
    publishedAt: new Date('2026-02-01T00:00:00.000Z'),
    createdAt: new Date('2026-02-01T00:00:00.000Z'),
    updatedAt: new Date('2026-02-01T00:00:00.000Z'),
} satisfies PrismaPost;

const draftPost = {
    ...samplePost,
    id: '33333333-3333-3333-3333-333333333333',
    slug: 'borrador',
    isPublished: false,
} satisfies PrismaPost;

describe('Post', () => {
    let prisma: PrismaMock;

    beforeEach(() => {
        prisma = createPrismaMock();
        vi.clearAllMocks();
    });

    it('findPublished ordena por publishedAt y createdAt', async () => {
        prisma.post.count.mockResolvedValue(1);
        prisma.post.findMany.mockResolvedValue([samplePost]);

        const result = await Post.findPublished(prisma as unknown as PrismaService, 1, 9);

        expect(result.items).toEqual([samplePost]);
        expect(prisma.post.findMany).toHaveBeenCalledWith({
            where: { isPublished: true },
            orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
            skip: 0,
            take: 9,
        });
    });

    it('findAll lista sin filtrar publicados', async () => {
        prisma.post.count.mockResolvedValue(1);
        prisma.post.findMany.mockResolvedValue([draftPost]);

        await Post.findAll(prisma as unknown as PrismaService, 1, 20);

        expect(prisma.post.count).toHaveBeenCalledWith({ where: {} });
        expect(prisma.post.findMany).toHaveBeenCalledWith(
            expect.objectContaining({ where: {}, take: 20 }),
        );
    });

    it('findPublishedBySlug lanza NotFound si falta', async () => {
        prisma.post.findFirst.mockResolvedValue(null);

        await expect(
            Post.findPublishedBySlug(prisma as unknown as PrismaService, 'nope'),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('findById lanza NotFound si falta', async () => {
        prisma.post.findUnique.mockResolvedValue(null);

        await expect(
            Post.findById(prisma as unknown as PrismaService, samplePost.id),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('create sin publicar no fuerza publishedAt', async () => {
        const dto = {
            slug: samplePost.slug,
            title: samplePost.title,
            summary: samplePost.summary,
            content: samplePost.content,
            coverUrl: samplePost.coverUrl,
        };
        prisma.post.create.mockResolvedValue(draftPost);

        await Post.create(prisma as unknown as PrismaService, dto);

        expect(prisma.post.create).toHaveBeenCalledWith({ data: dto });
    });

    it('create publicado setea publishedAt', async () => {
        const dto = {
            slug: samplePost.slug,
            title: samplePost.title,
            summary: samplePost.summary,
            content: samplePost.content,
            coverUrl: samplePost.coverUrl,
            isPublished: true,
        };
        prisma.post.create.mockResolvedValue(samplePost);

        await Post.create(prisma as unknown as PrismaService, dto);

        expect(prisma.post.create).toHaveBeenCalledWith({
            data: expect.objectContaining({
                ...dto,
                publishedAt: expect.any(Date),
            }),
        });
    });

    it('update al publicar setea publishedAt', async () => {
        prisma.post.findUnique.mockResolvedValue(draftPost);
        prisma.post.update.mockResolvedValue({ ...draftPost, isPublished: true });

        await Post.update(prisma as unknown as PrismaService, draftPost.id, {
            isPublished: true,
        });

        expect(prisma.post.update).toHaveBeenCalledWith({
            where: { id: draftPost.id },
            data: expect.objectContaining({
                isPublished: true,
                publishedAt: expect.any(Date),
            }),
        });
    });

    it('update sin cambiar publicación no toca publishedAt', async () => {
        prisma.post.findUnique.mockResolvedValue(samplePost);
        prisma.post.update.mockResolvedValue(samplePost);

        await Post.update(prisma as unknown as PrismaService, samplePost.id, {
            title: 'Edit',
        });

        expect(prisma.post.update).toHaveBeenCalledWith({
            where: { id: samplePost.id },
            data: { title: 'Edit' },
        });
    });

    it('delete delega a prisma', async () => {
        prisma.post.delete.mockResolvedValue(samplePost);

        await Post.delete(prisma as unknown as PrismaService, samplePost.id);

        expect(prisma.post.delete).toHaveBeenCalledWith({ where: { id: samplePost.id } });
    });
});
