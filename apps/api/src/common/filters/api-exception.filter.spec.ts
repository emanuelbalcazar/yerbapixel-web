import {
    BadRequestException,
    type ArgumentsHost,
    HttpException,
    HttpStatus,
    NotFoundException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiExceptionFilter } from './api-exception.filter.js';

describe('ApiExceptionFilter', () => {
    let filter: ApiExceptionFilter;
    let status: ReturnType<typeof vi.fn>;
    let json: ReturnType<typeof vi.fn>;
    let host: ArgumentsHost;

    beforeEach(() => {
        filter = new ApiExceptionFilter();
        json = vi.fn();
        status = vi.fn().mockReturnValue({ json });

        host = {
            switchToHttp: () => ({
                getResponse: () => ({ status }) as unknown as Response,
                getRequest: () =>
                    ({
                        method: 'GET',
                        url: '/api/games/missing',
                    }) as Request,
            }),
        } as ArgumentsHost;

        vi.spyOn(filter['logger'], 'error').mockImplementation(() => undefined);
        vi.spyOn(filter['logger'], 'warn').mockImplementation(() => undefined);
    });

    it('formatea HttpException con body string', () => {
        filter.catch(new HttpException('boom', HttpStatus.BAD_REQUEST), host);

        expect(status).toHaveBeenCalledWith(400);
        expect(json).toHaveBeenCalledWith(
            expect.objectContaining({
                success: false,
                error: expect.objectContaining({
                    statusCode: 400,
                    message: 'boom',
                    path: '/api/games/missing',
                }),
            }),
        );
        expect(filter['logger'].warn).toHaveBeenCalled();
    });

    it('lee message y error del body objeto (validación)', () => {
        filter.catch(
            new BadRequestException({
                message: ['slug must be a string', 'title should not be empty'],
                error: 'Bad Request',
            }),
            host,
        );

        expect(json).toHaveBeenCalledWith(
            expect.objectContaining({
                error: expect.objectContaining({
                    statusCode: 400,
                    message: ['slug must be a string', 'title should not be empty'],
                    error: 'Bad Request',
                }),
            }),
        );
    });

    it('NotFoundException usa status 404 y warn', () => {
        filter.catch(new NotFoundException('Game not found: x'), host);

        expect(status).toHaveBeenCalledWith(404);
        expect(json).toHaveBeenCalledWith(
            expect.objectContaining({
                error: expect.objectContaining({
                    statusCode: 404,
                    message: 'Game not found: x',
                }),
            }),
        );
        expect(filter['logger'].warn).toHaveBeenCalled();
        expect(filter['logger'].error).not.toHaveBeenCalled();
    });

    it('Error genérico responde 500 sin filtrar el detalle al cliente', () => {
        filter.catch(new Error('secret db url'), host);

        expect(status).toHaveBeenCalledWith(500);
        expect(json).toHaveBeenCalledWith(
            expect.objectContaining({
                error: expect.objectContaining({
                    statusCode: 500,
                    message: 'Internal server error',
                    error: 'Internal Server Error',
                }),
            }),
        );
        expect(filter['logger'].error).toHaveBeenCalled();
    });

    it('valor desconocido también es 500', () => {
        filter.catch('kaboom', host);

        expect(status).toHaveBeenCalledWith(500);
        expect(json).toHaveBeenCalledWith(
            expect.objectContaining({
                error: expect.objectContaining({
                    message: 'Internal server error',
                    error: 'Error',
                }),
            }),
        );
        expect(filter['logger'].error).toHaveBeenCalled();
    });
});
