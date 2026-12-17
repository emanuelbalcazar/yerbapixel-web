import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PostsController } from './posts.controller.js';
import { PostsService } from './posts.service.js';

describe('PostsController', () => {
    let controller: PostsController;
    const postsService = {
        create: vi.fn(),
        findPublished: vi.fn(),
        findPublishedBySlug: vi.fn(),
        update: vi.fn(),
        remove: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [PostsController],
            providers: [{ provide: PostsService, useValue: postsService }],
        }).compile();

        controller = module.get(PostsController);
        vi.clearAllMocks();
    });

    it('findPublished pasa page y limit', async () => {
        const page = { items: [], page: 1, limit: 9, total: 0, totalPages: 0 };
        postsService.findPublished.mockResolvedValue(page);

        await expect(controller.findPublished({ page: 1, limit: 9 })).resolves.toEqual(page);
        expect(postsService.findPublished).toHaveBeenCalledWith(1, 9);
    });

    it('findPublishedBySlug pide por slug', async () => {
        const post = { slug: 'primer-post' };
        postsService.findPublishedBySlug.mockResolvedValue(post);

        await expect(controller.findPublishedBySlug('primer-post')).resolves.toEqual(post);
        expect(postsService.findPublishedBySlug).toHaveBeenCalledWith('primer-post');
    });

    it('create / update / remove delegan', async () => {
        const dto = { slug: 'x', title: 'X' };
        postsService.create.mockResolvedValue(dto);
        postsService.update.mockResolvedValue(dto);
        postsService.remove.mockResolvedValue(dto);

        await controller.create(dto as never);
        await controller.update('id-1', { title: 'Y' } as never);
        await controller.remove('id-1');

        expect(postsService.create).toHaveBeenCalledWith(dto);
        expect(postsService.update).toHaveBeenCalledWith('id-1', { title: 'Y' });
        expect(postsService.remove).toHaveBeenCalledWith('id-1');
    });
});
