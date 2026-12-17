import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { Game } from './entities/game.entity.js';

@Injectable()
export class GamesService {

    constructor(private readonly prisma: PrismaService) {}

    create(createGameDto: CreateGameDto): Promise<Game> {
        return Game.create(this.prisma, createGameDto);
    }

    findAll(): Promise<Game[]> {
        return Game.findPublished(this.prisma);
    }

    findOne(slug: string): Promise<Game> {
        return Game.findPublishedBySlug(this.prisma, slug);
    }

    update(id: string, _updateGameDto: UpdateGameDto): Promise<Game | null> {
        return Game.update(this.prisma, id, _updateGameDto);
    }

    remove(id: string): Promise<Game | null> {
        return Game.delete(this.prisma, id).then(() => null);
    }
}
