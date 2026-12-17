import { Injectable } from '@nestjs/common';
import type { Post as PostRow } from '@prisma/client';
import type { Paginated } from '../common/interfaces/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { Post } from './entities/post.entity.js';

@Injectable()
export class PostsService {

    constructor(private readonly prisma: PrismaService) {}

    create(createPostDto: CreatePostDto): Promise<PostRow> {
        return Post.create(this.prisma, createPostDto);
    }

    findAll(page?: number, limit?: number): Promise<Paginated<PostRow>> {
        return Post.findAll(this.prisma, page, limit);
    }

    findPublished(page?: number, limit?: number): Promise<Paginated<PostRow>> {
        return Post.findPublished(this.prisma, page, limit);
    }

    findById(id: string): Promise<PostRow> {
        return Post.findById(this.prisma, id);
    }

    findPublishedBySlug(slug: string): Promise<PostRow> {
        return Post.findPublishedBySlug(this.prisma, slug);
    }

    update(id: string, updatePostDto: UpdatePostDto): Promise<PostRow> {
        return Post.update(this.prisma, id, updatePostDto);
    }

    remove(id: string): Promise<PostRow> {
        return Post.delete(this.prisma, id);
    }
}
