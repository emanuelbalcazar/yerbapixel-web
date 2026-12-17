import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import { AdminStatsService } from './admin-stats.service.js';
import { AdminStatsDto } from './dto/admin-stats.dto.js';

@ApiTags('admin-stats')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard, AdminGuard)
@Controller('admin/stats')
export class AdminStatsController {

    constructor(private readonly adminStatsService: AdminStatsService) {}

    @Get()
    @ApiOperation({ summary: 'Resumen de métricas del estudio (admin)' })
    @ApiOkResponse({ type: AdminStatsDto })
    getSummary() {
        return this.adminStatsService.getSummary();
    }
}
