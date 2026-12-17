import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { HealthResponse } from '../common/interfaces/index.js';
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
}
