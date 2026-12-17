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
import { CreatePostDto } from './dto/create-post.dto.js';
import { PostDetailDto } from './dto/post-detail.dto.js';
import {
    PostDetailSuccessDto,
    PostsListSuccessDto,
    PostsPageDto,
} from './dto/post-responses.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { PostsService } from './posts.service.js';

@ApiTags('admin-posts')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard, AdminGuard)
@ApiExtraModels(
    PostDetailDto,
    PostsPageDto,
    PostsListSuccessDto,
    PostDetailSuccessDto,
    ApiErrorResponseDto,
)
@Controller('admin/posts')
export class AdminPostsController {

    constructor(private readonly postsService: PostsService) {}

    @Get()
    @ApiOperation({ summary: 'Listar todos los posts (admin)' })
    @ApiOkResponse({ type: PostsListSuccessDto })
    findAll(@Query() query: PaginationQueryDto) {
        return this.postsService.findAll(query.page ?? 1, query.limit ?? 20);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtener post por id (admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.postsService.findById(id);
    }

    @Post()
    @ApiOperation({ summary: 'Crear post (admin)' })
    @ApiCreatedResponse({ type: PostDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    create(@Body() createPostDto: CreatePostDto) {
        return this.postsService.create(createPostDto);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar post (admin)' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiBadRequestResponse({ type: ApiErrorResponseDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updatePostDto: UpdatePostDto,
    ) {
        return this.postsService.update(id, updatePostDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar post (admin); baja física' })
    @ApiParam({ name: 'id', format: 'uuid' })
    @ApiOkResponse({ type: PostDetailSuccessDto })
    @ApiNotFoundResponse({ type: ApiErrorResponseDto })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.postsService.remove(id);
    }
}
