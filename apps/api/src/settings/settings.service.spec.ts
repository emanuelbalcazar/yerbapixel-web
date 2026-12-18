import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../test/prisma-mock.js';
import { SettingsService } from './settings.service.js';

describe('SettingsService', () => {
    let service: SettingsService;
    let prisma: PrismaMock;

    beforeEach(async () => {
        prisma = createPrismaMock();
        const module: TestingModule = await Test.createTestingModule({
            providers: [SettingsService, { provide: PrismaService, useValue: prisma }],
        }).compile();

        service = module.get(SettingsService);
        vi.clearAllMocks();
    });

    it('findAll lista settings', async () => {
        const rows = [{ key: 'home.es', value: {}, updatedAt: new Date() }];
        prisma.siteSetting.findMany.mockResolvedValue(rows);

        await expect(service.findAll()).resolves.toEqual(rows);
    });

    it('findByKey reenvía la key', async () => {
        const row = { key: 'home.es', value: { ok: true }, updatedAt: new Date() };
        prisma.siteSetting.findUnique.mockResolvedValue(row);

        await expect(service.findByKey('home.es')).resolves.toEqual(row);
        expect(prisma.siteSetting.findUnique).toHaveBeenCalledWith({ where: { key: 'home.es' } });
    });

    it('upsert crea o actualiza por key', async () => {
        const row = { key: 'home.es', value: { ok: true }, updatedAt: new Date() };
        prisma.siteSetting.upsert.mockResolvedValue(row);

        await expect(
            service.upsert('home.es', { value: { ok: true } }),
        ).resolves.toEqual(row);
        expect(prisma.siteSetting.upsert).toHaveBeenCalledWith({
            where: { key: 'home.es' },
            create: { key: 'home.es', value: { ok: true } },
            update: { value: { ok: true } },
        });
    });
});
