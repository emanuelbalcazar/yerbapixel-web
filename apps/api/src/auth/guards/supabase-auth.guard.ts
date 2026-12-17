import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { PrismaService } from '../../prisma/prisma.service.js';
import { SupabaseService } from '../supabase.service.js';
import type { RequestUser } from '../types/request-user.js';

type AuthedRequest = Request & { user?: RequestUser };

@Injectable()
export class SupabaseAuthGuard implements CanActivate {

    constructor(
        private readonly supabase: SupabaseService,
        private readonly prisma: PrismaService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthedRequest>();
        const token = bearerToken(request);
        if (!token) {
            throw new UnauthorizedException('Missing bearer token');
        }

        const authUser = await this.supabase.userFromAccessToken(token);
        if (!authUser) {
            throw new UnauthorizedException('Invalid or expired token');
        }

        const profile = await this.prisma.profile.findUnique({
            where: { id: authUser.id },
        });
        if (!profile) {
            throw new UnauthorizedException('Profile not found');
        }
        if (profile.bannedAt) {
            throw new ForbiddenException('Profile banned');
        }

        request.user = {
            id: authUser.id,
            email: authUser.email,
            profile,
        };
        return true;
    }
}

function bearerToken(request: Request): string | null {
    const header = request.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        return null;
    }
    const token = header.slice('Bearer '.length).trim();
    return token.length > 0 ? token : null;
}
