import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { ApiResponseInterceptor } from './api-response.interceptor.js';

describe('ApiResponseInterceptor', () => {
    const interceptor = new ApiResponseInterceptor();
    const context = {} as ExecutionContext;

    function nextWith(data: unknown): CallHandler {
        return { handle: () => of(data) };
    }

    it('envuelve data cruda en { success, data }', async () => {
        const result = await lastValueFrom(
            interceptor.intercept(context, nextWith({ id: 1, title: 'ok' })),
        );

        expect(result).toEqual({
            success: true,
            data: { id: 1, title: 'ok' },
        });
    });

    it('envuelve null, arrays y primitivos', async () => {
        await expect(
            lastValueFrom(interceptor.intercept(context, nextWith(null))),
        ).resolves.toEqual({ success: true, data: null });

        await expect(
            lastValueFrom(interceptor.intercept(context, nextWith([1, 2]))),
        ).resolves.toEqual({ success: true, data: [1, 2] });

        await expect(
            lastValueFrom(interceptor.intercept(context, nextWith('hola'))),
        ).resolves.toEqual({ success: true, data: 'hola' });
    });

    it('no vuelve a envolver si ya viene success: true', async () => {
        const already = { success: true as const, data: { slug: 'pixel-runner' } };

        const result = await lastValueFrom(interceptor.intercept(context, nextWith(already)));

        expect(result).toBe(already);
    });

    it('sí envuelve objetos con success distinto de true', async () => {
        const payload = { success: false, error: { message: 'x' } };

        const result = await lastValueFrom(interceptor.intercept(context, nextWith(payload)));

        expect(result).toEqual({
            success: true,
            data: payload,
        });
    });
});
