import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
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
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { PostDetailDto } from './dto/post-detail.dto.js';
import {
    PostDetailSuccessDto,
    PostsListSuccessDto,
    PostsPageDto,
} from './dto/post-responses.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { PostsService } from './posts.service.js';

@ApiTags('posts')
@ApiExtraModels(
    PostDetailDto,
    PostsPageDto,
    PostsListSuccessDto,
    PostDetailSuccessDto,
    ApiErrorResponseDto,
)
@Controller('posts')
export class PostsController {

    constructor(private readonly postsService: PostsService) {}

    @Post()
    @ApiOperation({ summary: 'Crear nuevo post (solo para admin)' })
    @ApiCreatedResponse({ type: PostDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    create(@Body() createPostDto: CreatePostDto) {
        return this.postsService.create(createPostDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar posts publicados (paginado, por fecha)' })
    @ApiOkResponse({ type: PostsListSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findPublished(@Query() query: PaginationQueryDto) {
        return this.postsService.findPublished(query.page, query.limit);
    }

    @Get(':slug')
    @ApiOperation({ summary: 'Obtener ficha de post por slug' })
    @ApiParam({ name: 'slug', example: 'mi-primer-post' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    @ApiInternalServerErrorResponse({ type: ApiErrorResponseDto })
    findPublishedBySlug(@Param('slug') slug: string) {
        return this.postsService.findPublishedBySlug(slug);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar información del post (solo para admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
        return this.postsService.update(id, updatePostDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un post (solo para admin); baja física' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    remove(@Param('id') id: string) {
        return this.postsService.remove(id);
    }
}
