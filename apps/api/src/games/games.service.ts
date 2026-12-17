import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { Game } from './entities/game.entity.js';

@Injectable()
export class GamesService {

    constructor(private readonly prisma: PrismaService) {}

    create(createGameDto: CreateGameDto) {
        return Game.create(this.prisma, createGameDto);
    }

    findAll() {
        return Game.findPublished(this.prisma);
    }

    findOne(slug: string) {
        return Game.findPublishedBySlug(this.prisma, slug);
    }

    update(id: string, _updateGameDto: UpdateGameDto) {
        return Game.update(this.prisma, id, _updateGameDto);
    }

    remove(id: string) {
        return Game.delete(this.prisma, id);
    }
}
