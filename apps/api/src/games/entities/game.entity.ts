import { NotFoundException } from '@nestjs/common';
import type { Game as PrismaGame } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreateGameDto } from '../dto/create-game.dto.js';
import { UpdateGameDto } from '../dto/update-game.dto.js';

/**
 * Entidad de dominio Game.
 * El esquema de DB vive en Prisma; esta clase mapea filas y concentra queries de lectura.
 */
export class Game {

    id!: string;
    slug!: string;
    title!: string;
    subtitle!: string | null;
    description!: string;
    coverUrl!: string;
    bannerUrl!: string | null;
    galleryUrls!: string[];
    youtubeUrls!: string[];
    gameEmbedUrl!: string;
    tags!: string[];
    isPublished!: boolean;
    sortOrder!: number;
    createdAt!: Date;
    updatedAt!: Date;

    static fromPrisma(row: PrismaGame): Game {
        const game = new Game();
        game.id = row.id;
        game.slug = row.slug;
        game.title = row.title;
        game.subtitle = row.subtitle;
        game.description = row.description;
        game.coverUrl = row.coverUrl;
        game.bannerUrl = row.bannerUrl;
        game.galleryUrls = row.galleryUrls;
        game.youtubeUrls = row.youtubeUrls;
        game.gameEmbedUrl = row.gameEmbedUrl;
        game.tags = row.tags;
        game.isPublished = row.isPublished;
        game.sortOrder = row.sortOrder;
        game.createdAt = row.createdAt;
        game.updatedAt = row.updatedAt;
        return game;
    }

    /** GET /games — solo publicados, con todos los campos. */
    static async findPublished(prisma: PrismaService): Promise<Game[]> {
        const rows = await prisma.game.findMany({
            where: { isPublished: true },
            orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        });
        return rows.map((row) => Game.fromPrisma(row));
    }

    /** GET /games/:slug — ficha publicada. */
    static async findPublishedBySlug(prisma: PrismaService, slug: string): Promise<Game> {
        const row = await prisma.game.findFirst({
            where: { slug, isPublished: true },
        });
        if (!row) {
            throw new NotFoundException(`Game not found: ${slug}`);
        }
        return Game.fromPrisma(row);
    }

    /** POST /games — crear nuevo juego (solo para admin). */
    static async create(prisma: PrismaService, createGameDto: CreateGameDto) {
        const row = await prisma.game.create({
            data: {
                slug: createGameDto.slug,
                title: createGameDto.title,
                subtitle: createGameDto.subtitle,
                description: createGameDto.description,
                coverUrl: createGameDto.coverUrl,
                bannerUrl: createGameDto.bannerUrl,
                galleryUrls: createGameDto.galleryUrls ?? [],
                youtubeUrls: createGameDto.youtubeUrls ?? [],
                gameEmbedUrl: createGameDto.gameEmbedUrl,
                tags: createGameDto.tags ?? [],
                isPublished: createGameDto.isPublished ?? false,
                sortOrder: createGameDto.sortOrder ?? 0,
            },
        });
        return Game.fromPrisma(row);
    }

    /** PATCH /games/:id — actualizar juego (solo para admin). */
    static async update(prisma: PrismaService, id: string, updateGameDto: UpdateGameDto) {
        const row = await prisma.game.update({
            where: { id },
            data: updateGameDto,
        });
        return Game.fromPrisma(row);
    }

    /** DELETE /games/:id — eliminar juego (solo para admin). */
    static async delete(prisma: PrismaService, id: string) {
        await prisma.game.delete({
            where: { id },
        });
    }
}
