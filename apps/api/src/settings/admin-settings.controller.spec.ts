import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import { AdminSettingsController } from './admin-settings.controller.js';
import { SettingsService } from './settings.service.js';

describe('AdminSettingsController', () => {
    let controller: AdminSettingsController;
    const settingsService = {
        findByKey: vi.fn(),
        upsert: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AdminSettingsController],
            providers: [{ provide: SettingsService, useValue: settingsService }],
        })
            .overrideGuard(SupabaseAuthGuard)
            .useValue({ canActivate: () => true })
            .overrideGuard(AdminGuard)
            .useValue({ canActivate: () => true })
            .compile();

        controller = module.get(AdminSettingsController);
        vi.clearAllMocks();
    });

    it('findByKey y upsert delegan', async () => {
        const row = { key: 'home.es', value: { a: 1 } };
        settingsService.findByKey.mockResolvedValue(row);
        settingsService.upsert.mockResolvedValue(row);

        await expect(controller.findByKey('home.es')).resolves.toEqual(row);
        await expect(
            controller.upsert('home.es', { value: { a: 1 } } as never),
        ).resolves.toEqual(row);

        expect(settingsService.findByKey).toHaveBeenCalledWith('home.es');
        expect(settingsService.upsert).toHaveBeenCalledWith('home.es', {
            value: { a: 1 },
        });
    });
});
