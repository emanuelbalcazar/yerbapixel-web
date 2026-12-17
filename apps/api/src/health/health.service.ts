import { Injectable } from '@nestjs/common';
import type { DatabaseHealthResponse, HealthResponse } from '../common/interfaces/index.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {

    constructor(private readonly prisma: PrismaService) {}

    getHealth(): HealthResponse {
        return { status: 'ok', message: 'API conectada' };
    }

    async getDatabaseHealth(): Promise<DatabaseHealthResponse> {
        try {
            await this.prisma.$queryRaw`SELECT 1`;
            return {
                status: 'ok',
                database: 'up',
                message: 'Base de datos conectada',
            };
        } catch {
            return {
                status: 'error',
                database: 'down',
                message: 'No se pudo conectar a la base de datos',
            };
        }
    }
}
