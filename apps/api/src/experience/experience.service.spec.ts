import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { ExperienceService } from './experience.service.js';

describe('ExperienceService', () => {
    let service: ExperienceService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ExperienceService,
                { provide: PrismaService, useValue: prisma },
            ],
        }).compile();

        service = module.get(ExperienceService);
        vi.clearAllMocks();
    });

    it('findAll lista por sortOrder', async () => {
        const rows = [
            {
                id: '1',
                roleTitle: 'Inicio',
                companyOrProject: 'Personal',
                period: '2018–hoy',
                description: '…',
                tags: [],
                category: 'experience',
                sortOrder: 0,
            },
        ];
        prisma.experienceItem.findMany.mockResolvedValue(rows);

        await expect(service.findAll()).resolves.toEqual(rows);
        expect(prisma.experienceItem.findMany).toHaveBeenCalledWith({
            orderBy: [{ sortOrder: 'asc' }, { roleTitle: 'asc' }],
        });
    });
});
