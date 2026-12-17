import { NotFoundException } from '@nestjs/common';
import type { Post as PrismaPost } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreatePostDto } from '../dto/create-post.dto.js';
import { UpdatePostDto } from '../dto/update-post.dto.js';

/**
 * Queries de Post. Devuelve la fila completa de Prisma.
 */
export class Post {

    /** POST /posts — crear nuevo post (solo para admin). */
    static create(prisma: PrismaService, createPostDto: CreatePostDto): Promise<PrismaPost> {
        return prisma.post.create({ data: createPostDto });
    }

    /** GET /posts — solo publicados. */
    static findPublished(prisma: PrismaService): Promise<PrismaPost[]> {
        return prisma.post.findMany({
            where: { isPublished: true },
            orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        });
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

    /** PATCH /posts/:id — actualizar post (solo para admin). */
    static update(
        prisma: PrismaService,
        id: string,
        updatePostDto: UpdatePostDto,
    ): Promise<PrismaPost> {
        return prisma.post.update({
            where: { id },
            data: updatePostDto,
        });
    }

    /** DELETE /posts/:id — eliminar post (solo para admin). */
    static delete(prisma: PrismaService, id: string): Promise<PrismaPost> {
        return prisma.post.delete({ where: { id } });
    }
}
