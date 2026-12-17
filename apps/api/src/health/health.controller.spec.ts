import { ServiceUnavailableException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

describe('HealthController', () => {
    let controller: HealthController;
    const healthService = {
        getHealth: vi.fn(),
        getDatabaseHealth: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [HealthController],
            providers: [{ provide: HealthService, useValue: healthService }],
        }).compile();

        controller = module.get(HealthController);
        vi.clearAllMocks();
    });

    it('getHealth reenvía el service', () => {
        healthService.getHealth.mockReturnValue({
            status: 'ok',
            message: 'API conectada',
        });

        expect(controller.getHealth()).toEqual({
            status: 'ok',
            message: 'API conectada',
        });
    });

    it('getDatabaseHealth devuelve el resultado si la DB está up', async () => {
        const result = {
            status: 'ok',
            database: 'up',
            message: 'Base de datos conectada',
        };
        healthService.getDatabaseHealth.mockResolvedValue(result);

        await expect(controller.getDatabaseHealth()).resolves.toEqual(result);
    });

    it('getDatabaseHealth lanza 503 si la DB está down', async () => {
        healthService.getDatabaseHealth.mockResolvedValue({
            status: 'error',
            database: 'down',
            message: 'No se pudo conectar a la base de datos',
        });

        await expect(controller.getDatabaseHealth()).rejects.toBeInstanceOf(
            ServiceUnavailableException,
        );
    });
});
