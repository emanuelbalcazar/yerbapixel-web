import { NotFoundException } from '@nestjs/common';
import type { Post as PrismaPost } from '@prisma/client';
import { toPaginated, type Paginated } from '../../common/interfaces/index.js';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreatePostDto } from '../dto/create-post.dto.js';
import { UpdatePostDto } from '../dto/update-post.dto.js';

/**
 * Queries de Post. Devuelve la fila completa de Prisma.
 */
export class Post {

    /** POST /admin/posts — crear post. */
    static create(prisma: PrismaService, createPostDto: CreatePostDto): Promise<PrismaPost> {
        const publishedAt =
            createPostDto.isPublished === true ? new Date() : undefined;
        return prisma.post.create({
            data: {
                ...createPostDto,
                ...(publishedAt ? { publishedAt } : {}),
            },
        });
    }

    /** GET /posts — publicados, por fecha, paginado. */
    static async findPublished(
        prisma: PrismaService,
        page = 1,
        limit = 9,
    ): Promise<Paginated<PrismaPost>> {
        return Post.list(prisma, page, limit, { isPublished: true });
    }

    /** GET /admin/posts — todos (borrador + publicado). */
    static findAll(
        prisma: PrismaService,
        page = 1,
        limit = 20,
    ): Promise<Paginated<PrismaPost>> {
        return Post.list(prisma, page, limit);
    }

    private static async list(
        prisma: PrismaService,
        page: number,
        limit: number,
        where: { isPublished?: boolean } = {},
    ): Promise<Paginated<PrismaPost>> {
        const total = await prisma.post.count({ where });
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
        const safePage = totalPages === 0 ? 1 : Math.min(Math.max(1, page), totalPages);

        const items = await prisma.post.findMany({
            where,
            orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
            skip: (safePage - 1) * limit,
            take: limit,
        });

        return toPaginated(items, total, safePage, limit);
    }

    /** GET /posts/:slug — ficha publicada. */
    static async findPublishedBySlug(prisma: PrismaService, slug: string): Promise<PrismaPost> {
        const row = await prisma.post.findFirst({
            where: { slug, isPublished: true },
        });
        if (!row) {
            throw new NotFoundException(`Post not found: ${slug}`);
        }
        return row;
    }

    /** GET /admin/posts/:id — por UUID (incluye borrador). */
    static async findById(prisma: PrismaService, id: string): Promise<PrismaPost> {
        const row = await prisma.post.findUnique({ where: { id } });
        if (!row) {
            throw new NotFoundException(`Post not found: ${id}`);
        }
        return row;
    }

    /** PATCH /admin/posts/:id — actualizar; al publicar setea publishedAt. */
    static async update(
        prisma: PrismaService,
        id: string,
        updatePostDto: UpdatePostDto,
    ): Promise<PrismaPost> {
        const existing = await Post.findById(prisma, id);
        const publishing = updatePostDto.isPublished === true && !existing.isPublished;
        return prisma.post.update({
            where: { id },
            data: {
                ...updatePostDto,
                ...(publishing ? { publishedAt: new Date() } : {}),
            },
        });
    }

    /** DELETE /posts/:id — eliminar post (solo para admin). */
    static delete(prisma: PrismaService, id: string): Promise<PrismaPost> {
        return prisma.post.delete({ where: { id } });
    }
}
