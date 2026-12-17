import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiCreatedResponse,
    ApiExtraModels,
    ApiInternalServerErrorResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { CreateSettingDto } from './dto/create-setting.dto.js';
import { SettingDetailDto } from './dto/setting-detail.dto.js';
import {
    SettingDetailSuccessDto,
    SettingsListSuccessDto,
} from './dto/setting-responses.dto.js';
import { UpdateSettingDto } from './dto/update-setting.dto.js';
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

    @Post()
    @ApiOperation({ summary: 'Crear setting (solo para admin)' })
    @ApiCreatedResponse({ type: SettingDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    create(@Body() createSettingDto: CreateSettingDto) {
        return this.settingsService.create(createSettingDto);
    }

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

    @Patch(':key')
    @ApiOperation({ summary: 'Actualizar el JSON del setting (solo para admin)' })
    @ApiParam({ name: 'key', example: 'home.es' })
    @ApiOkResponse({ type: SettingDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    update(@Param('key') key: string, @Body() updateSettingDto: UpdateSettingDto) {
        return this.settingsService.update(key, updateSettingDto);
    }

    @Delete(':key')
    @ApiOperation({ summary: 'Eliminar setting (solo para admin)' })
    @ApiParam({ name: 'key', example: 'home.es' })
    @ApiOkResponse({ type: SettingDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    remove(@Param('key') key: string) {
        return this.settingsService.remove(key);
    }
}
