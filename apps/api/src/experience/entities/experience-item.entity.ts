import type { ExperienceItem as PrismaExperienceItem } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service.js';

/**
 * Queries de ExperienceItem. Devuelve la fila completa de Prisma.
 */
export class ExperienceItem {

    /** GET /experience — todos, por sortOrder. */
    static findAll(prisma: PrismaService): Promise<PrismaExperienceItem[]> {
        return prisma.experienceItem.findMany({
            orderBy: [{ sortOrder: 'asc' }, { roleTitle: 'asc' }],
        });
    }
}
