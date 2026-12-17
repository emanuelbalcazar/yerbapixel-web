import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { MeService } from './me.service.js';

describe('MeService', () => {
    let service: MeService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [MeService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(MeService);
        vi.clearAllMocks();
    });

    it('update aplica bio y avatar', async () => {
        const row = {
            id: 'u1',
            username: 'emanuel',
            name: 'Emanuel',
            description: 'bio',
            avatarUrl: 'https://example.com/a.png',
            role: 'user' as const,
            bannedAt: null,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        prisma.profile.update.mockResolvedValue(row);

        await expect(
            service.update('u1', {
                description: 'bio',
                avatarUrl: 'https://example.com/a.png',
            }),
        ).resolves.toEqual(row);
        expect(prisma.profile.update).toHaveBeenCalledWith({
            where: { id: 'u1' },
            data: {
                description: 'bio',
                avatarUrl: 'https://example.com/a.png',
            },
        });
    });

    it('update propaga perfil inexistente', async () => {
        const err = new Prisma.PrismaClientKnownRequestError('missing', {
            code: 'P2025',
            clientVersion: 'test',
        });
        prisma.profile.update.mockRejectedValue(err);

        await expect(service.update('u1', { description: 'x' })).rejects.toBeInstanceOf(
            NotFoundException,
        );
    });
});
