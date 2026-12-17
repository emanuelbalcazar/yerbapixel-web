import { Controller, Get, Param, ParseUUIDPipe, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import type { RequestUser } from '../auth/types/request-user.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { AdminUserDto } from './dto/admin-user.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('admin-users')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard, AdminGuard)
@Controller('admin/users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get()
    @ApiOperation({ summary: 'Listar perfiles (admin)' })
    async findAll(@Query() query: PaginationQueryDto) {
        return this.usersService.findAll(query.page ?? 1, query.limit ?? 20);
    }

    @Patch(':id/ban')
    @ApiOperation({ summary: 'Banear perfil (soft)' })
    @ApiOkResponse({ type: AdminUserDto })
    ban(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() actor: RequestUser) {
        return this.usersService.ban(id, actor.id);
    }

    @Patch(':id/unban')
    @ApiOperation({ summary: 'Quitar ban del perfil' })
    @ApiOkResponse({ type: AdminUserDto })
    unban(@Param('id', ParseUUIDPipe) id: string) {
        return this.usersService.unban(id);
    }
}
