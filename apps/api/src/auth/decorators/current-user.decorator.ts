import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type { RequestUser } from '../types/request-user.js';

type AuthedRequest = Request & { user?: RequestUser };

/** Perfil + id Auth del request (requiere SupabaseAuthGuard). */
export const CurrentUser = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): RequestUser => {
        const request = ctx.switchToHttp().getRequest<AuthedRequest>();
        if (!request.user) {
            throw new Error('CurrentUser sin SupabaseAuthGuard');
        }
        return request.user;
    },
);
