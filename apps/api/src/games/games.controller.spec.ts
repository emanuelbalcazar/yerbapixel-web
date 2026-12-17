import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GamesController } from './games.controller.js';
import { GamesService } from './games.service.js';

describe('GamesController', () => {
    let controller: GamesController;
    const gamesService = {
        findPublished: vi.fn(),
        findPublishedBySlug: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [GamesController],
            providers: [{ provide: GamesService, useValue: gamesService }],
        }).compile();

        controller = module.get(GamesController);
        vi.clearAllMocks();
    });

    it('findPublished pasa page y limit al service', async () => {
        const page = { items: [], page: 2, limit: 5, total: 0, totalPages: 0 };
        gamesService.findPublished.mockResolvedValue(page);

        await expect(controller.findPublished({ page: 2, limit: 5 })).resolves.toEqual(page);
        expect(gamesService.findPublished).toHaveBeenCalledWith(2, 5);
    });

    it('findOne pide por slug', async () => {
        const game = { slug: 'pixel-runner' };
        gamesService.findPublishedBySlug.mockResolvedValue(game);

        await expect(controller.findOne('pixel-runner')).resolves.toEqual(game);
        expect(gamesService.findPublishedBySlug).toHaveBeenCalledWith('pixel-runner');
    });
});
