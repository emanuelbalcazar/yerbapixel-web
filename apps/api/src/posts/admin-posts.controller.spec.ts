import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import { AdminPostsController } from './admin-posts.controller.js';
import { PostsService } from './posts.service.js';

describe('AdminPostsController', () => {
    let controller: AdminPostsController;
    const postsService = {
        findAll: vi.fn(),
        findById: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        remove: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AdminPostsController],
            providers: [{ provide: PostsService, useValue: postsService }],
        })
            .overrideGuard(SupabaseAuthGuard)
            .useValue({ canActivate: () => true })
            .overrideGuard(AdminGuard)
            .useValue({ canActivate: () => true })
            .compile();

        controller = module.get(AdminPostsController);
        vi.clearAllMocks();
    });

    it('findAll pasa page y limit', async () => {
        const page = { items: [], page: 1, limit: 20, total: 0, totalPages: 0 };
        postsService.findAll.mockResolvedValue(page);

        await expect(controller.findAll({ page: 2, limit: 10 })).resolves.toEqual(page);
        expect(postsService.findAll).toHaveBeenCalledWith(2, 10);
    });

    it('findOne / create / update / remove delegan', async () => {
        const row = { id: 'id-1', slug: 'x' };
        postsService.findById.mockResolvedValue(row);
        postsService.create.mockResolvedValue(row);
        postsService.update.mockResolvedValue(row);
        postsService.remove.mockResolvedValue(row);

        await controller.findOne('id-1');
        await controller.create({ slug: 'x' } as never);
        await controller.update('id-1', { title: 'Y' } as never);
        await controller.remove('id-1');

        expect(postsService.findById).toHaveBeenCalledWith('id-1');
        expect(postsService.create).toHaveBeenCalled();
        expect(postsService.update).toHaveBeenCalledWith('id-1', { title: 'Y' });
        expect(postsService.remove).toHaveBeenCalledWith('id-1');
    });
});
