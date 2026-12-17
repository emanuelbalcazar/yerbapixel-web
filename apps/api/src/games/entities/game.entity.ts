import { NotFoundException } from '@nestjs/common';
import type { Game as PrismaGame } from '@prisma/client';
import { toPaginated, type Paginated } from '../../common/interfaces/index.js';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreateGameDto } from '../dto/create-game.dto.js';
import { UpdateGameDto } from '../dto/update-game.dto.js';

/**
 * Queries de Game. Devuelve la fila completa de Prisma.
 */
export class Game {

    /** POST /admin/games — crear juego. */
    static create(prisma: PrismaService, createGameDto: CreateGameDto): Promise<PrismaGame> {
        return prisma.game.create({ data: createGameDto });
    }

    /** GET /games — publicados, por sortOrder, paginado. */
    static findPublished(
        prisma: PrismaService,
        page = 1,
        limit = 9,
    ): Promise<Paginated<PrismaGame>> {
        return Game.list(prisma, page, limit, { isPublished: true });
    }

    /** GET /admin/games — todos (borrador + publicado). */
    static findAll(
        prisma: PrismaService,
        page = 1,
        limit = 20,
    ): Promise<Paginated<PrismaGame>> {
        return Game.list(prisma, page, limit);
    }

    private static async list(
        prisma: PrismaService,
        page: number,
        limit: number,
        where: { isPublished?: boolean } = {},
    ): Promise<Paginated<PrismaGame>> {
        const total = await prisma.game.count({ where });
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
        const safePage = totalPages === 0 ? 1 : Math.min(Math.max(1, page), totalPages);

        const items = await prisma.game.findMany({
            where,
            orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
            skip: (safePage - 1) * limit,
            take: limit,
        });

        return toPaginated(items, total, safePage, limit);
    }

    /** GET /games/:slug — ficha publicada. */
    static async findPublishedBySlug(prisma: PrismaService, slug: string): Promise<PrismaGame> {
        const row = await prisma.game.findFirst({
            where: { slug, isPublished: true },
        });
        if (!row) {
            throw new NotFoundException(`Game not found: ${slug}`);
        }
        return row;
    }

    /** GET /admin/games/:id — por UUID (incluye borrador). */
    static async findById(prisma: PrismaService, id: string): Promise<PrismaGame> {
        const row = await prisma.game.findUnique({ where: { id } });
        if (!row) {
            throw new NotFoundException(`Game not found: ${id}`);
        }
        return row;
    }

    /** PATCH /admin/games/:id — actualizar juego. */
    static async update(
        prisma: PrismaService,
        id: string,
        updateGameDto: UpdateGameDto,
    ): Promise<PrismaGame> {
        await Game.findById(prisma, id);
        return prisma.game.update({
            where: { id },
            data: updateGameDto,
        });
    }

    /** DELETE /games/:id — eliminar juego (solo para admin). */
    static delete(prisma: PrismaService, id: string): Promise<PrismaGame> {
        return prisma.game.delete({ where: { id } });
    }
}
