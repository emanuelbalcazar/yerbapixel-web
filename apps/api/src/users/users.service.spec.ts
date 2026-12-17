import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
    let service: UsersService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [UsersService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(UsersService);
        vi.clearAllMocks();
    });

    it('ban rechaza auto-baneo', async () => {
        await expect(service.ban('same-id', 'same-id')).rejects.toBeInstanceOf(BadRequestException);
    });

    it('ban marca bannedAt', async () => {
        const row = {
            id: 'u1',
            username: 'a',
            name: 'A',
            description: null,
            avatarUrl: null,
            role: 'user' as const,
            bannedAt: null,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        prisma.profile.findUnique.mockResolvedValue(row);
        prisma.profile.update.mockResolvedValue({ ...row, bannedAt: new Date() });

        const result = await service.ban('u1', 'admin');
        expect(result.bannedAt).toBeTruthy();
        expect(prisma.profile.update).toHaveBeenCalled();
    });

    it('unban lanza si no existe', async () => {
        prisma.profile.findUnique.mockResolvedValue(null);
        await expect(service.unban('missing')).rejects.toBeInstanceOf(NotFoundException);
    });
});
