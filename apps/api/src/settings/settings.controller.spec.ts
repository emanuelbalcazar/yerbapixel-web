import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SettingsController } from './settings.controller.js';
import { SettingsService } from './settings.service.js';

describe('SettingsController', () => {
    let controller: SettingsController;
    const settingsService = {
        create: vi.fn(),
        findAll: vi.fn(),
        findByKey: vi.fn(),
        update: vi.fn(),
        remove: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [SettingsController],
            providers: [{ provide: SettingsService, useValue: settingsService }],
        }).compile();

        controller = module.get(SettingsController);
        vi.clearAllMocks();
    });

    it('findAll y findByKey delegan', async () => {
        const list = [{ key: 'home.es' }];
        const one = { key: 'home.es', value: {} };
        settingsService.findAll.mockResolvedValue(list);
        settingsService.findByKey.mockResolvedValue(one);

        await expect(controller.findAll()).resolves.toEqual(list);
        await expect(controller.findByKey('home.es')).resolves.toEqual(one);
        expect(settingsService.findByKey).toHaveBeenCalledWith('home.es');
    });

    it('create / update / remove delegan', async () => {
        const dto = { key: 'home.es', value: { a: 1 } };
        settingsService.create.mockResolvedValue(dto);
        settingsService.update.mockResolvedValue(dto);
        settingsService.remove.mockResolvedValue(dto);

        await controller.create(dto as never);
        await controller.update('home.es', { value: { a: 2 } } as never);
        await controller.remove('home.es');

        expect(settingsService.create).toHaveBeenCalledWith(dto);
        expect(settingsService.update).toHaveBeenCalledWith('home.es', { value: { a: 2 } });
        expect(settingsService.remove).toHaveBeenCalledWith('home.es');
    });
});
