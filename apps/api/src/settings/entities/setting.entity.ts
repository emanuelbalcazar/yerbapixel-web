import { NotFoundException } from '@nestjs/common';
import type { Prisma, SiteSetting as PrismaSiteSetting } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSettingDto } from '../dto/create-setting.dto.js';
import { UpdateSettingDto } from '../dto/update-setting.dto.js';

/**
 * Queries de SiteSetting. Devuelve la fila completa de Prisma.
 */
export class Setting {

    /** POST /settings — crear setting (solo para admin). */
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

    /** PATCH /settings/:key — actualizar el JSON (solo para admin). */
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

    /** DELETE /settings/:key — eliminar setting (solo para admin). */
    static delete(prisma: PrismaService, key: string): Promise<PrismaSiteSetting> {
        return prisma.siteSetting.delete({ where: { key } });
    }
}
