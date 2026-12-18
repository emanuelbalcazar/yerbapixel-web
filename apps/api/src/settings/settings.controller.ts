import { Controller, Get, Param } from '@nestjs/common';
import {
    ApiExtraModels,
    ApiInternalServerErrorResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { SettingDetailDto } from './dto/setting-detail.dto.js';
import { SettingDetailSuccessDto, SettingsListSuccessDto } from './dto/setting-responses.dto.js';
import { SettingsService } from './settings.service.js';

@ApiTags('settings')
@ApiExtraModels(
    SettingDetailDto,
    SettingsListSuccessDto,
    SettingDetailSuccessDto,
    ApiErrorResponseDto,
)
@Controller('settings')
export class SettingsController {

    constructor(private readonly settingsService: SettingsService) {}

    @Get()
    @ApiOperation({ summary: 'Listar todos los settings' })
    @ApiOkResponse({ type: SettingsListSuccessDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findAll() {
        return this.settingsService.findAll();
    }

    @Get(':key')
    @ApiOperation({ summary: 'Obtener setting por key (ej. home.es)' })
    @ApiParam({ name: 'key', example: 'home.es' })
    @ApiOkResponse({ type: SettingDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findByKey(@Param('key') key: string) {
        return this.settingsService.findByKey(key);
    }
}
