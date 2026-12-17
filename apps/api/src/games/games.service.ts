import { Injectable } from '@nestjs/common';
import type { Game as GameRow } from '@prisma/client';
import type { Paginated } from '../common/interfaces/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { Game } from './entities/game.entity.js';

@Injectable()
export class GamesService {

    constructor(private readonly prisma: PrismaService) {}

    create(createGameDto: CreateGameDto): Promise<GameRow> {
        return Game.create(this.prisma, createGameDto);
    }

    findAll(page?: number, limit?: number): Promise<Paginated<GameRow>> {
        return Game.findAll(this.prisma, page, limit);
    }

    findPublished(page?: number, limit?: number): Promise<Paginated<GameRow>> {
        return Game.findPublished(this.prisma, page, limit);
    }

    findById(id: string): Promise<GameRow> {
        return Game.findById(this.prisma, id);
    }

    findPublishedBySlug(slug: string): Promise<GameRow> {
        return Game.findPublishedBySlug(this.prisma, slug);
    }

    update(id: string, updateGameDto: UpdateGameDto): Promise<GameRow> {
        return Game.update(this.prisma, id, updateGameDto);
    }

    remove(id: string): Promise<GameRow> {
        return Game.delete(this.prisma, id);
    }
}
