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
import { PostDetailDto } from './dto/post-detail.dto.js';
import {
    PostDetailSuccessDto,
    PostsListSuccessDto,
    PostsPageDto,
} from './dto/post-responses.dto.js';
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
}
