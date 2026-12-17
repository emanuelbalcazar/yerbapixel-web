import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    private readonly logger = new Logger(PrismaService.name);

    async onModuleInit(): Promise<void> {
        try {
            await this.$connect();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Prisma no conectó (¿DATABASE_URL listo en .env?): ${message}`);
        }
    }

    async onModuleDestroy(): Promise<void> {
        await this.$disconnect();
    }
}
