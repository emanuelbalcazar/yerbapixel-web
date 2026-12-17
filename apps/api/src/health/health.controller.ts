import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import {
    ApiExtraModels,
    ApiOkResponse,
    ApiOperation,
    ApiServiceUnavailableResponse,
    ApiTags,
} from '@nestjs/swagger';
import type { DatabaseHealthResponse, HealthResponse } from '../common/interfaces/index.js';
import { DatabaseHealthSuccessDto } from './dto/database-health-response.dto.js';
import { HealthSuccessDto } from './dto/health-response.dto.js';
import { HealthService } from './health.service.js';

@ApiTags('health')
@ApiExtraModels(HealthSuccessDto, DatabaseHealthSuccessDto)
@Controller('health')
export class HealthController {

    constructor(private readonly healthService: HealthService) {}

    @Get()
    @ApiOperation({ summary: 'Health check (keep-alive / Render)' })
    @ApiOkResponse({
        description: 'API arriba',
        type: HealthSuccessDto,
    })
    getHealth(): HealthResponse {
        return this.healthService.getHealth();
    }

    @Get('db')
    @ApiOperation({ summary: 'Prueba de conexión a la base de datos' })
    @ApiOkResponse({
        description: 'DB alcanzable',
        type: DatabaseHealthSuccessDto,
    })
    @ApiServiceUnavailableResponse({
        description: 'DB no alcanzable',
        schema: {
            example: {
                success: false,
                error: {
                    statusCode: 503,
                    message: 'No se pudo conectar a la base de datos',
                    error: 'Service Unavailable',
                    path: '/api/health/db',
                    timestamp: '2026-12-17T03:00:00.000Z',
                },
            },
        },
    })
    async getDatabaseHealth(): Promise<DatabaseHealthResponse> {
        const result = await this.healthService.getDatabaseHealth();

        if (result.database === 'down') {
            throw new ServiceUnavailableException(result.message);
        }

        return result;
    }
}
