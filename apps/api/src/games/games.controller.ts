import { Controller, Get, Param, Query } from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiExtraModels,
    ApiInternalServerErrorResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { GameDetailDto } from './dto/game-detail.dto.js';
import {
    GameDetailSuccessDto,
    GamesListSuccessDto,
    GamesPageDto,
} from './dto/game-responses.dto.js';
import { GamesService } from './games.service.js';

@ApiTags('games')
@ApiExtraModels(
    GameDetailDto,
    GamesPageDto,
    GamesListSuccessDto,
    GameDetailSuccessDto,
    ApiErrorResponseDto,
)
@Controller('games')
export class GamesController {

    constructor(private readonly gamesService: GamesService) {}

    @Get()
    @ApiOperation({ summary: 'Listar juegos publicados (paginado)' })
    @ApiOkResponse({ type: GamesListSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findPublished(@Query() query: PaginationQueryDto) {
        return this.gamesService.findPublished(query.page, query.limit);
    }

    @Get(':slug')
    @ApiOperation({ summary: 'Obtener ficha de juego por slug' })
    @ApiParam({ name: 'slug', example: 'pixel-runner' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findOne(@Param('slug') slug: string) {
        return this.gamesService.findPublishedBySlug(slug);
    }
}
