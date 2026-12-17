import { Body, Controller, Post } from '@nestjs/common';
import {
    ApiOkResponse,
    ApiOperation,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { LoginDto, LoginResponseDto } from './dto/login.dto.js';
import { SupabaseService } from './supabase.service.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {

    constructor(private readonly supabase: SupabaseService) {}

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
}
