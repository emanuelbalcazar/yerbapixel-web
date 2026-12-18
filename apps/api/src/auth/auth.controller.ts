import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiForbiddenResponse,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { MeResponseDto } from '../me/dto/me-response.dto.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import { AuthBootstrapService } from './auth-bootstrap.service.js';
import { LoginDto, LoginResponseDto } from './dto/login.dto.js';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard.js';
import { SupabaseService } from './supabase.service.js';
import type { RequestUser } from './types/request-user.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {

    constructor(
        private readonly supabase: SupabaseService,
        private readonly bootstrap: AuthBootstrapService,
    ) {}

    @Post('login')
    @ApiOperation({
        summary: 'Login (Swagger / pruebas)',
        description:
            'Devuelve un JWT de Supabase. En Swagger: ejecutá este endpoint → copiá `accessToken` → ' +
            'Authorize (candado) → pegá el token en supabase-jwt → probá /me o /admin/*.',
    })
    @ApiOkResponse({ type: LoginResponseDto })
    @ApiUnauthorizedResponse({ type: ApiErrorResponseDto })
    async login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
        const session = await this.supabase.signInWithPassword(dto.email, dto.password);
        return {
            accessToken: session.accessToken,
            tokenType: 'bearer',
            expiresAt: session.expiresAt,
        };
    }

    @Post('claim-first-admin')
    @UseGuards(SupabaseAuthGuard)
    @ApiBearerAuth('supabase-jwt')
    @ApiOperation({
        summary: 'Reclamar admin si no hay ninguno (bootstrap tras wipe)',
    })
    @ApiOkResponse({ type: MeResponseDto })
    @ApiUnauthorizedResponse({ type: ApiErrorResponseDto })
    @ApiForbiddenResponse({ type: ApiErrorResponseDto })
    async claimFirstAdmin(@CurrentUser() user: RequestUser) {
        const profile = await this.bootstrap.claimFirstAdmin(user.id);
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
            email: user.email,
        };
    }
}
