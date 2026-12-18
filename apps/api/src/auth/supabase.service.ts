import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import { gameAssetPathsFromUrls } from '../shared/game-assets-path.js';

const GAME_ASSETS_BUCKET = 'game-assets';

@Injectable()
export class SupabaseService {

    readonly client: SupabaseClient;
    private readonly logger = new Logger(SupabaseService.name);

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

    /**
     * Borra objetos de `game-assets` a partir de URLs públicas.
     * Ignora URLs externas; fallos de Storage se loguean y no tiran.
     */
    async removeGameAssets(
        publicUrls: Array<string | null | undefined>,
    ): Promise<void> {
        const paths = gameAssetPathsFromUrls(publicUrls);
        if (paths.length === 0) {
            return;
        }

        const { error } = await this.client.storage
            .from(GAME_ASSETS_BUCKET)
            .remove(paths);
        if (error) {
            this.logger.warn(
                `No se pudieron borrar ${paths.length} asset(s) de ${GAME_ASSETS_BUCKET}: ${error.message}`,
            );
        }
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

