import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { HealthService } from './health.service.js';

describe('HealthService', () => {
    let service: HealthService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [HealthService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(HealthService);
        vi.clearAllMocks();
    });

    it('getHealth responde ok', () => {
        expect(service.getHealth()).toEqual({
            status: 'ok',
            message: 'API conectada',
        });
    });

    it('getDatabaseHealth ok cuando la query responde', async () => {
        prisma.$queryRaw.mockResolvedValue([{ '?column?': 1 }]);

        await expect(service.getDatabaseHealth()).resolves.toEqual({
            status: 'ok',
            database: 'up',
            message: 'Base de datos conectada',
        });
    });

    it('getDatabaseHealth marca down si falla la query', async () => {
        prisma.$queryRaw.mockRejectedValue(new Error('connection refused'));

        await expect(service.getDatabaseHealth()).resolves.toEqual({
            status: 'error',
            database: 'down',
            message: 'No se pudo conectar a la base de datos',
        });
    });
});
