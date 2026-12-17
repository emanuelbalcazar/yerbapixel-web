import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { Profile } from '@prisma/client';
import { toPaginated, type Paginated } from '../common/interfaces/index.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {

    constructor(private readonly prisma: PrismaService) {}

    async findAll(page = 1, limit = 20): Promise<Paginated<Profile>> {
        const total = await this.prisma.profile.count();
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
        const safePage = totalPages === 0 ? 1 : Math.min(Math.max(1, page), totalPages);

        const items = await this.prisma.profile.findMany({
            orderBy: { createdAt: 'desc' },
            skip: (safePage - 1) * limit,
            take: limit,
        });

        return toPaginated(items, total, safePage, limit);
    }

    async ban(id: string, actorId: string): Promise<Profile> {
        if (id === actorId) {
            throw new BadRequestException('Cannot ban yourself');
        }
        const existing = await this.prisma.profile.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundException(`User not found: ${id}`);
        }
        if (existing.bannedAt) {
            return existing;
        }
        return this.prisma.profile.update({
            where: { id },
            data: { bannedAt: new Date() },
        });
    }

    async unban(id: string): Promise<Profile> {
        const existing = await this.prisma.profile.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundException(`User not found: ${id}`);
        }
        if (!existing.bannedAt) {
            return existing;
        }
        return this.prisma.profile.update({
            where: { id },
            data: { bannedAt: null },
        });
    }
}
