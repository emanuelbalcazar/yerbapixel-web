import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthBootstrapService } from './auth-bootstrap.service.js';
import { AuthController } from './auth.controller.js';
import { SupabaseService } from './supabase.service.js';

describe('AuthController', () => {
    let controller: AuthController;
    const supabase = {
        signInWithPassword: vi.fn(),
    };
    const bootstrap = {
        claimFirstAdmin: vi.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                { provide: SupabaseService, useValue: supabase },
                { provide: AuthBootstrapService, useValue: bootstrap },
            ],
        }).compile();

        controller = module.get(AuthController);
        vi.clearAllMocks();
    });

    it('login devuelve accessToken y bearer', async () => {
        supabase.signInWithPassword.mockResolvedValue({
            accessToken: 'jwt-token',
            expiresAt: 1_700_000_000,
        });

        await expect(
            controller.login({ email: 'a@b.com', password: 'secreto1' }),
        ).resolves.toEqual({
            accessToken: 'jwt-token',
            tokenType: 'bearer',
            expiresAt: 1_700_000_000,
        });
        expect(supabase.signInWithPassword).toHaveBeenCalledWith('a@b.com', 'secreto1');
    });
});

