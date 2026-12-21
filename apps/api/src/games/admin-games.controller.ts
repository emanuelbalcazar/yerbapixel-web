import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBearerAuth,
    ApiCreatedResponse,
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
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { GameDetailDto } from './dto/game-detail.dto.js';
import {
    GameDetailSuccessDto,
    GamesListSuccessDto,
    GamesPageDto,
} from './dto/game-responses.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { GamesService } from './games.service.js';

@ApiTags('admin-games')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard, AdminGuard)
@ApiExtraModels(
    GameDetailDto,
    GamesPageDto,
    GamesListSuccessDto,
    GameDetailSuccessDto,
    ApiErrorResponseDto,
)
@Controller('admin/games')
export class AdminGamesController {

    constructor(private readonly gamesService: GamesService) {}

    @Get()
    @ApiOperation({ summary: 'Listar todos los juegos (admin)' })
    @ApiOkResponse({ type: GamesListSuccessDto })
    findAll(@Query() query: PaginationQueryDto) {
        return this.gamesService.findAll(query.page ?? 1, query.limit ?? 20);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtener juego por id (admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.gamesService.findById(id);
    }

    @Post(':id/itch-embed')
    @ApiOperation({ summary: 'Leer el upload HTML de itch y actualizar el embed' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    refreshItchEmbed(@Param('id', ParseUUIDPipe) id: string) {
        return this.gamesService.refreshItchEmbed(id);
    }

    @Post()
    @ApiOperation({ summary: 'Crear juego (admin)' })
    @ApiCreatedResponse({ type: GameDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    create(@Body() createGameDto: CreateGameDto) {
        return this.gamesService.create(createGameDto);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar juego (admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateGameDto: UpdateGameDto,
    ) {
        return this.gamesService.update(id, updateGameDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar juego (admin); baja física' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: GameDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.gamesService.remove(id);
    }
}
