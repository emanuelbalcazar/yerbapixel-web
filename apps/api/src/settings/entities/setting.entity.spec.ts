import { NotFoundException } from '@nestjs/common';
import type { SiteSetting as PrismaSiteSetting } from '@prisma/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { createPrismaMock, type PrismaMock } from '../../test/prisma-mock.js';
import { Setting } from './setting.entity.js';

const sampleSetting = {
    key: 'home.es',
    value: { hero: { title: 'YerbaPixel' } },
    updatedAt: new Date('2026-03-01T00:00:00.000Z'),
} satisfies PrismaSiteSetting;

describe('Setting', () => {
    let prisma: PrismaMock;

    beforeEach(() => {
        prisma = createPrismaMock();
        vi.clearAllMocks();
    });

    it('findAll ordena por key', async () => {
        prisma.siteSetting.findMany.mockResolvedValue([sampleSetting]);

        await expect(Setting.findAll(prisma as unknown as PrismaService)).resolves.toEqual([
            sampleSetting,
        ]);
        expect(prisma.siteSetting.findMany).toHaveBeenCalledWith({
            orderBy: { key: 'asc' },
        });
    });

    it('findByKey lanza NotFound si no existe', async () => {
        prisma.siteSetting.findUnique.mockResolvedValue(null);

        await expect(
            Setting.findByKey(prisma as unknown as PrismaService, 'missing'),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('findByKey / create / update / delete delegan', async () => {
        prisma.siteSetting.findUnique.mockResolvedValue(sampleSetting);
        prisma.siteSetting.create.mockResolvedValue(sampleSetting);
        prisma.siteSetting.update.mockResolvedValue(sampleSetting);
        prisma.siteSetting.delete.mockResolvedValue(sampleSetting);

        await Setting.findByKey(prisma as unknown as PrismaService, 'home.es');
        await Setting.create(prisma as unknown as PrismaService, {
            key: 'home.es',
            value: sampleSetting.value,
        });
        await Setting.update(prisma as unknown as PrismaService, 'home.es', {
            value: { hero: { title: 'Nuevo' } },
        });
        await Setting.delete(prisma as unknown as PrismaService, 'home.es');

        expect(prisma.siteSetting.findUnique).toHaveBeenCalledWith({ where: { key: 'home.es' } });
        expect(prisma.siteSetting.create).toHaveBeenCalledWith({
            data: { key: 'home.es', value: sampleSetting.value },
        });
        expect(prisma.siteSetting.update).toHaveBeenCalledWith({
            where: { key: 'home.es' },
            data: { value: { hero: { title: 'Nuevo' } } },
        });
        expect(prisma.siteSetting.delete).toHaveBeenCalledWith({ where: { key: 'home.es' } });
    });
});
