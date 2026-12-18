import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SettingsController } from './settings.controller.js';
import { SettingsService } from './settings.service.js';

describe('SettingsController', () => {
    let controller: SettingsController;
    const settingsService = {
        findAll: vi.fn(),
        findByKey: vi.fn(),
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
});
