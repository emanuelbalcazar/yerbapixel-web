import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PostsController } from './posts.controller.js';
import { PostsService } from './posts.service.js';

describe('PostsController', () => {
    let controller: PostsController;
    const postsService = {
        findPublished: vi.fn(),
        findPublishedBySlug: vi.fn(),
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
});
