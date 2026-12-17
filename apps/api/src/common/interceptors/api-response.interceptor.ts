import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import type { ApiSuccessResponse } from '../interfaces/response/api-success-response.interface.js';

@Injectable()
export class ApiResponseInterceptor implements NestInterceptor {

    /**
     * Interceptor de respuesta para la API
     * @param _context - El contexto de la solicitud
     * @param next - El manejador de la solicitud
     * @returns La respuesta observable con el formato de éxito de la API
     */
    intercept(_context: ExecutionContext, next: CallHandler): Observable<ApiSuccessResponse> {
        return next.handle().pipe(
            map((data: unknown) => {
                if (
                    data !== null &&
                    typeof data === 'object' &&
                    'success' in data &&
                    (data as { success: unknown }).success === true
                ) {
                    return data as ApiSuccessResponse;
                }

                return {
                    success: true as const,
                    data,
                };
            }),
        );
    }
}
