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
import { CreateGameDto } from './dto/create-game.dto.js';
import { GameDetailDto } from './dto/game-detail.dto.js';
import { GameListItemDto } from './dto/game-list-item.dto.js';
import {
    GameDetailSuccessDto,
    GamesListSuccessDto,
    GameStubSuccessDto,
} from './dto/game-responses.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { GamesService } from './games.service.js';

@ApiTags('games')
@ApiExtraModels(
    GameListItemDto,
    GameDetailDto,
    GamesListSuccessDto,
    GameDetailSuccessDto,
    GameStubSuccessDto,
    ApiErrorResponseDto,
)
@Controller('games')
export class GamesController {

    constructor(private readonly gamesService: GamesService) {}

    @Post()
    @ApiOperation({ summary: 'Crear nuevo juego (solo para admin)' })
    @ApiCreatedResponse({ type: GameDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    create(@Body() createGameDto: CreateGameDto) {
        return this.gamesService.create(createGameDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todos los juegos publicados' })
    @ApiOkResponse({ type: GamesListSuccessDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findAll() {
        return this.gamesService.findAll();
    }

    @Get(':slug')
    @ApiOperation({ summary: 'Obtener ficha de juego por slug' })
    @ApiParam({ name: 'slug', example: 'pixel-runner' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findOne(@Param('slug') slug: string) {
        return this.gamesService.findOne(slug);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar información del juego (solo para admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameStubSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    update(@Param('id') id: string, @Body() updateGameDto: UpdateGameDto) {
        return this.gamesService.update(id, updateGameDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un juego publicado (solo para admin) es una baja física' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameStubSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    remove(@Param('id') id: string) {
        return this.gamesService.remove(id);
    }
}
