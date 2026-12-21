import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Game as GameRow } from '@prisma/client';
import { SupabaseService } from '../auth/supabase.service.js';
import type { Paginated } from '../common/interfaces/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { Game } from './entities/game.entity.js';
import { itchEmbedUrl, itchGamePageUrl, parseItchUploadId } from './itch-embed.js';

const ITCH_FETCH_MS = 15_000;
const ITCH_USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

@Injectable()
export class GamesService {

    constructor(
        private readonly prisma: PrismaService,
        private readonly supabase: SupabaseService,
        private readonly config: ConfigService,
    ) {}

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

    /** Devuelve solo el slug y la URL embed-upload guardada en la ficha publicada. */
    async findPublishedEmbed(
        slug: string,
    ): Promise<{ slug: string; gameEmbedUrl: string | null }> {
        const game = await Game.findPublishedBySlug(this.prisma, slug);
        return { slug: game.slug, gameEmbedUrl: game.gameEmbedUrl };
    }

    update(id: string, updateGameDto: UpdateGameDto): Promise<GameRow> {
        return Game.update(this.prisma, id, updateGameDto);
    }

    /** Lee el upload HTML actual en itch y guarda el embed-upload en la ficha. */
    async refreshItchEmbed(id: string): Promise<GameRow> {
        const game = await Game.findById(this.prisma, id);
        const user = this.config.get<string>('ITCH_USER')?.trim() ?? '';
        if (!user) {
            throw new BadRequestException('Falta ITCH_USER en el .env de la API');
        }

        let pageUrl: string;
        try {
            pageUrl = itchGamePageUrl(user, game.slug);
        } catch {
            throw new BadRequestException('ITCH_USER o slug de itch inválido');
        }

        let response: Response;
        try {
            response = await fetch(pageUrl, {
                headers: { 'User-Agent': ITCH_USER_AGENT, Accept: 'text/html' },
                redirect: 'follow',
                signal: AbortSignal.timeout(ITCH_FETCH_MS),
            });
        } catch {
            throw new BadRequestException('No se pudo leer la página de itch');
        }

        if (!response.ok) {
            throw new BadRequestException(`itch respondió ${response.status} al leer el juego`);
        }

        const html = await response.text();
        const uploadId = parseItchUploadId(html);
        if (!uploadId) {
            throw new BadRequestException(
                'itch no mostró el juego HTML. Revisá que el canal html5 esté marcado para jugarse en el navegador.',
            );
        }

        return Game.update(this.prisma, id, {
            gameEmbedUrl: itchEmbedUrl(uploadId, game.gameEmbedUrl),
        });
    }

    async remove(id: string): Promise<GameRow> {
        const deleted = await Game.delete(this.prisma, id);
        await this.supabase.removeGameAssets([
            deleted.coverUrl,
            deleted.bannerUrl,
            ...deleted.galleryUrls,
        ]);
        return deleted;
    }
}
