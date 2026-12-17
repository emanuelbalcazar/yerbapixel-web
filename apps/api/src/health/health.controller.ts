import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { DatabaseHealthResponse, HealthResponse } from '../common/interfaces/index.js';
import { HealthService } from './health.service.js';

@ApiTags('health')
@Controller('health')
export class HealthController {

    constructor(private readonly healthService: HealthService) { }

    @Get()
    @ApiOperation({ summary: 'Health check (keep-alive / Render)' })
    @ApiOkResponse({
        description: 'API arriba',
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', example: 'ok' },
                message: { type: 'string', example: 'API conectada' },
            },
        },
    })
    getHealth(): HealthResponse {
        return this.healthService.getHealth();
    }

    @Get('db')
    @ApiOperation({ summary: 'Prueba de conexión a la base de datos' })
    @ApiOkResponse({
        description: 'DB alcanzable',
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', example: 'ok' },
                database: { type: 'string', example: 'up' },
                message: {
                    type: 'string',
                    example: 'Base de datos conectada',
                },
            },
        },
    })
    async getDatabaseHealth(
        @Res({ passthrough: true }) res: Response,
    ): Promise<DatabaseHealthResponse> {
        const result = await this.healthService.getDatabaseHealth();

        if (result.database === 'down') {
            res.status(HttpStatus.SERVICE_UNAVAILABLE);
        }

        return result;
    }
}
