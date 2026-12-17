import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import type { ApiErrorResponse } from '../interfaces/response/api-error-response.interface.js';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {

    private readonly logger = new Logger(ApiExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        let message: string | string[] = 'Internal server error';
        let errorName: string | undefined = 'Error';

        if (exception instanceof HttpException) {
            const body = exception.getResponse();

            if (typeof body === 'string') {
                message = body;
            } else if (typeof body === 'object' && body !== null) {
                const record = body as Record<string, unknown>;

                if (typeof record.message === 'string' || Array.isArray(record.message)) {
                    message = record.message as string | string[];
                }

                if (typeof record.error === 'string') {
                    errorName = record.error;
                }
            }

            if (!errorName || errorName === 'Error') {
                errorName = exception.name.replace(/Exception$/, '') || 'Error';
            }
        } else if (exception instanceof Error) {
            // No filtrar el detalle interno al cliente; sí al log.
            message = 'Internal server error';
            errorName = 'Internal Server Error';
        }

        this.logException(exception, status, request);

        const payload: ApiErrorResponse = {
            success: false,
            error: {
                statusCode: status,
                message,
                error: errorName,
                path: request.url,
                timestamp: new Date().toISOString(),
            },
        };

        response.status(status).json(payload);
    }

    private logException(exception: unknown, status: number, request: Request): void {
        const line = `${request.method} ${request.url} → ${status}`;

        if (status >= 500) {
            if (exception instanceof Error) {
                this.logger.error(line, exception.stack);
            } else {
                this.logger.error(`${line} ${String(exception)}`);
            }
            return;
        }

        // 4xx esperados (404, validación): aviso corto, sin stack.
        const detail =
            exception instanceof HttpException
                ? exception.message
                : String(exception);
        this.logger.warn(`${line} — ${detail}`);
    }
}
