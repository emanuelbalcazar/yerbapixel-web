import { Injectable } from '@nestjs/common';
import type { SiteSetting as SettingRow } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSettingDto } from './dto/create-setting.dto.js';
import { UpdateSettingDto } from './dto/update-setting.dto.js';
import { Setting } from './entities/setting.entity.js';

@Injectable()
export class SettingsService {

    constructor(private readonly prisma: PrismaService) {}

    create(createSettingDto: CreateSettingDto): Promise<SettingRow> {
        return Setting.create(this.prisma, createSettingDto);
    }

    findAll(): Promise<SettingRow[]> {
        return Setting.findAll(this.prisma);
    }

    findByKey(key: string): Promise<SettingRow> {
        return Setting.findByKey(this.prisma, key);
    }

    upsert(key: string, updateSettingDto: UpdateSettingDto): Promise<SettingRow> {
        return Setting.upsert(this.prisma, key, updateSettingDto);
    }

    update(key: string, updateSettingDto: UpdateSettingDto): Promise<SettingRow> {
        return Setting.update(this.prisma, key, updateSettingDto);
    }

    remove(key: string): Promise<SettingRow> {
        return Setting.delete(this.prisma, key);
    }
}
