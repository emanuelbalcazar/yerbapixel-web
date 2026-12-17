import { NotFoundException } from '@nestjs/common';
import type { Game as PrismaGame } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreateGameDto } from '../dto/create-game.dto.js';
import { UpdateGameDto } from '../dto/update-game.dto.js';

/**
 * Queries de Game. Devuelve la fila completa de Prisma.
 */
export class Game {

    /** POST /games — crear nuevo juego (solo para admin). */
    static create(prisma: PrismaService, createGameDto: CreateGameDto): Promise<PrismaGame> {
        return prisma.game.create({ data: createGameDto });
    }

    /** GET /games — solo publicados. */
    static findPublished(prisma: PrismaService): Promise<PrismaGame[]> {
        return prisma.game.findMany({
            where: { isPublished: true },
            orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        });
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

    /** PATCH /games/:id — actualizar juego (solo para admin). */
    static update(
        prisma: PrismaService,
        id: string,
        updateGameDto: UpdateGameDto,
    ): Promise<PrismaGame> {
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
