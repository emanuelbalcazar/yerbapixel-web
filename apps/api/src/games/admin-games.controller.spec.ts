import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import { AdminGamesController } from './admin-games.controller.js';
import { GamesService } from './games.service.js';

describe('AdminGamesController', () => {
    let controller: AdminGamesController;
    const gamesService = {
        findAll: vi.fn(),
        findById: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        remove: vi.fn(),
        refreshItchEmbed: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AdminGamesController],
            providers: [{ provide: GamesService, useValue: gamesService }],
        })
            .overrideGuard(SupabaseAuthGuard)
            .useValue({ canActivate: () => true })
            .overrideGuard(AdminGuard)
            .useValue({ canActivate: () => true })
            .compile();

        controller = module.get(AdminGamesController);
        vi.clearAllMocks();
    });

    it('findAll pasa page y limit', async () => {
        const page = { items: [], page: 1, limit: 20, total: 0, totalPages: 0 };
        gamesService.findAll.mockResolvedValue(page);

        await expect(controller.findAll({ page: 1, limit: 20 })).resolves.toEqual(page);
        expect(gamesService.findAll).toHaveBeenCalledWith(1, 20);
    });

    it('findOne / create / update / remove delegan', async () => {
        const row = { id: 'id-1', slug: 'x' };
        gamesService.findById.mockResolvedValue(row);
        gamesService.create.mockResolvedValue(row);
        gamesService.update.mockResolvedValue(row);
        gamesService.remove.mockResolvedValue(row);

        await controller.findOne('id-1');
        await controller.create({ slug: 'x' } as never);
        await controller.update('id-1', { title: 'Y' } as never);
        await controller.remove('id-1');

        expect(gamesService.findById).toHaveBeenCalledWith('id-1');
        expect(gamesService.create).toHaveBeenCalled();
        expect(gamesService.update).toHaveBeenCalledWith('id-1', { title: 'Y' });
        expect(gamesService.remove).toHaveBeenCalledWith('id-1');
    });

    it('refreshItchEmbed delega el id', async () => {
        const row = { id: 'id-1', gameEmbedUrl: 'https://itch.io/embed-upload/2' };
        gamesService.refreshItchEmbed.mockResolvedValue(row);

        await expect(controller.refreshItchEmbed('id-1')).resolves.toEqual(row);
        expect(gamesService.refreshItchEmbed).toHaveBeenCalledWith('id-1');
    });
});
