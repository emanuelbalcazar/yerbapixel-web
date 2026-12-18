import { NotFoundException } from '@nestjs/common';
import type { Prisma, SiteSetting as PrismaSiteSetting } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSettingDto } from '../dto/create-setting.dto.js';
import { UpdateSettingDto } from '../dto/update-setting.dto.js';

/**
 * Queries de SiteSetting. Devuelve la fila completa de Prisma.
 */
export class Setting {

    /** POST /admin/settings — crear setting. */
    static create(
        prisma: PrismaService,
        createSettingDto: CreateSettingDto,
    ): Promise<PrismaSiteSetting> {
        return prisma.siteSetting.create({
            data: {
                key: createSettingDto.key,
                value: createSettingDto.value as Prisma.InputJsonValue,
            },
        });
    }

    /** GET /settings — listar todos. */
    static findAll(prisma: PrismaService): Promise<PrismaSiteSetting[]> {
        return prisma.siteSetting.findMany({
            orderBy: { key: 'asc' },
        });
    }

    /** GET /settings/:key — una key (ej. home.es). */
    static async findByKey(prisma: PrismaService, key: string): Promise<PrismaSiteSetting> {
        const row = await prisma.siteSetting.findUnique({
            where: { key },
        });
        if (!row) {
            throw new NotFoundException(`Setting not found: ${key}`);
        }
        return row;
    }

    /** PUT /admin/settings/:key — crear o actualizar el JSON. */
    static upsert(
        prisma: PrismaService,
        key: string,
        updateSettingDto: UpdateSettingDto,
    ): Promise<PrismaSiteSetting> {
        const value = updateSettingDto.value as Prisma.InputJsonValue;
        return prisma.siteSetting.upsert({
            where: { key },
            create: { key, value },
            update: { value },
        });
    }

    /** PATCH /admin/settings/:key — actualizar el JSON. */
    static update(
        prisma: PrismaService,
        key: string,
        updateSettingDto: UpdateSettingDto,
    ): Promise<PrismaSiteSetting> {
        return prisma.siteSetting.update({
            where: { key },
            data: { value: updateSettingDto.value as Prisma.InputJsonValue },
        });
    }

    /** DELETE /admin/settings/:key — eliminar setting. */
    static delete(prisma: PrismaService, key: string): Promise<PrismaSiteSetting> {
        return prisma.siteSetting.delete({ where: { key } });
    }
}
