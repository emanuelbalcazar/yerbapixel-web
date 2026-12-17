import { Injectable, NotFoundException } from '@nestjs/common';
import type { Profile } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateMeDto } from './dto/update-me.dto.js';

@Injectable()
export class MeService {

    constructor(private readonly prisma: PrismaService) {}

    findById(id: string): Promise<Profile | null> {
        return this.prisma.profile.findUnique({ where: { id } });
    }

    async update(id: string, dto: UpdateMeDto): Promise<Profile> {
        const data: Prisma.ProfileUpdateInput = {};
        if (dto.description !== undefined) data.description = dto.description;
        if (dto.avatarUrl !== undefined) data.avatarUrl = dto.avatarUrl;

        try {
            return await this.prisma.profile.update({
                where: { id },
                data,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
                throw new NotFoundException('Profile not found');
            }
            throw error;
        }
    }
}
