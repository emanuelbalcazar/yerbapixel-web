import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {

    readonly client: SupabaseClient;

    constructor(config: ConfigService) {
        const url = config.getOrThrow<string>('SUPABASE_URL');
        const serviceRole = config.getOrThrow<string>('SUPABASE_SERVICE_ROLE_KEY');
        this.client = createClient(url, serviceRole, {
            auth: {
                persistSession: false,
                autoRefreshToken: false,
            },
        });
    }

    /** Valida el access token de Supabase Auth. */
    async userFromAccessToken(accessToken: string): Promise<User | null> {
        const { data, error } = await this.client.auth.getUser(accessToken);
        if (error || !data.user) {
            return null;
        }
        return data.user;
    }

    /** Login email/password (Swagger / pruebas). Devuelve el JWT de sesión. */
    async signInWithPassword(
        email: string,
        password: string,
    ): Promise<{ accessToken: string; expiresAt: number | null }> {
        const { data, error } = await this.client.auth.signInWithPassword({
            email,
            password,
        });
        if (error || !data.session?.access_token) {
            throw new UnauthorizedException(error?.message ?? 'Credenciales inválidas');
        }
        return {
            accessToken: data.session.access_token,
            expiresAt: data.session.expires_at ?? null,
        };
    }
}

