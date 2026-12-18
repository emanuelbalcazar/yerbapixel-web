import {
    Body,
    Controller,
    Get,
    Param,
    Put,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBearerAuth,
    ApiExtraModels,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { SettingDetailDto } from './dto/setting-detail.dto.js';
import { SettingDetailSuccessDto } from './dto/setting-responses.dto.js';
import { UpdateSettingDto } from './dto/update-setting.dto.js';
import { SettingsService } from './settings.service.js';

@ApiTags('admin-settings')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard, AdminGuard)
@ApiExtraModels(SettingDetailDto, SettingDetailSuccessDto, ApiErrorResponseDto)
@Controller('admin/settings')
export class AdminSettingsController {

    constructor(private readonly settingsService: SettingsService) {}

    @Get(':key')
    @ApiOperation({ summary: 'Obtener setting por key (admin)' })
    @ApiParam({ name: 'key', example: 'home.es' })
    @ApiOkResponse({ type: SettingDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    findByKey(@Param('key') key: string) {
        return this.settingsService.findByKey(key);
    }

    @Put(':key')
    @ApiOperation({ summary: 'Crear o actualizar setting (admin)' })
    @ApiParam({ name: 'key', example: 'home.es' })
    @ApiOkResponse({ type: SettingDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    upsert(
        @Param('key') key: string,
        @Body() updateSettingDto: UpdateSettingDto,
    ) {
        return this.settingsService.upsert(key, updateSettingDto);
    }
}
