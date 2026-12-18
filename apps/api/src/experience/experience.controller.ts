import { Controller, Get } from '@nestjs/common';
import {
    ApiExtraModels,
    ApiInternalServerErrorResponse,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { ExperienceItemDto } from './dto/experience-item.dto.js';
import { ExperienceListSuccessDto } from './dto/experience-responses.dto.js';
import { ExperienceService } from './experience.service.js';

@ApiTags('experience')
@ApiExtraModels(ExperienceItemDto, ExperienceListSuccessDto, ApiErrorResponseDto)
@Controller('experience')
export class ExperienceController {

    constructor(private readonly experienceService: ExperienceService) {}

    @Get()
    @ApiOperation({ summary: 'Listar ítems del portfolio (timeline + skills)' })
    @ApiOkResponse({ type: ExperienceListSuccessDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findAll() {
        return this.experienceService.findAll();
    }
}
