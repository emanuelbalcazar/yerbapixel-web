import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

describe('HealthController', () => {
    let healthController: HealthController;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [HealthController],
            providers: [
                HealthService,
                {
                    provide: PrismaService,
                    useValue: {
                        $queryRaw: async () => [{ '?column?': 1 }],
                    },
                },
            ],
        }).compile();

        healthController = module.get<HealthController>(HealthController);
    });

    it('should return status ok', () => {
        expect(healthController.getHealth()).toEqual({
            status: 'ok',
            message: 'API conectada',
        });
    });
});
