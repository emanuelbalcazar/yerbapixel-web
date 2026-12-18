import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

/** Bootstrap: el primer perfil puede reclamarse como admin (DB vacía). */
@Injectable()
export class AuthBootstrapService {

    constructor(private readonly prisma: PrismaService) {}

    async claimFirstAdmin(userId: string) {
        const admins = await this.prisma.profile.count({
            where: { role: 'admin' },
        });
        if (admins > 0) {
            throw new ForbiddenException('Ya existe un admin; no se puede reclamar.');
        }

        try {
            return await this.prisma.profile.update({
                where: { id: userId },
                data: { role: 'admin' },
            });
        } catch {
            throw new NotFoundException('Perfil no encontrado; registrate de nuevo.');
        }
    }
}
