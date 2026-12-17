import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import type { RequestUser } from '../auth/types/request-user.js';
import { MeResponseDto } from './dto/me-response.dto.js';
import { UpdateMeDto } from './dto/update-me.dto.js';
import { MeService } from './me.service.js';

@ApiTags('me')
@ApiBearerAuth('supabase-jwt')
@UseGuards(SupabaseAuthGuard)
@Controller('me')
export class MeController {

    constructor(private readonly meService: MeService) {}

    @Get()
    @ApiOperation({ summary: 'Perfil del usuario autenticado' })
    @ApiOkResponse({ type: MeResponseDto })
    getMe(@CurrentUser() user: RequestUser): MeResponseDto {
        return toMeResponse(user);
    }

    @Patch()
    @ApiOperation({ summary: 'Actualizar nombre, apodo, bio o avatar' })
    @ApiOkResponse({ type: MeResponseDto })
    async updateMe(
        @CurrentUser() user: RequestUser,
        @Body() dto: UpdateMeDto,
    ): Promise<MeResponseDto> {
        const profile = await this.meService.update(user.id, dto);
        return {
            ...toMeResponse({ ...user, profile }),
            ...mapProfile(profile),
            email: user.email,
        };
    }
}

function mapProfile(profile: RequestUser['profile']) {
    return {
        id: profile.id,
        username: profile.username,
        name: profile.name,
        description: profile.description,
        avatarUrl: profile.avatarUrl,
        role: profile.role,
        bannedAt: profile.bannedAt,
        createdAt: profile.createdAt,
        updatedAt: profile.updatedAt,
    };
}

function toMeResponse(user: RequestUser): MeResponseDto {
    return {
        ...mapProfile(user.profile),
        email: user.email,
    };
}
