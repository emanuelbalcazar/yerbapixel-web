import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { isAdminRole, type RequestUser } from '../types/request-user.js';

type AuthedRequest = Request & { user?: RequestUser };

/** Requiere SupabaseAuthGuard antes. */
@Injectable()
export class AdminGuard implements CanActivate {

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<AuthedRequest>();
        if (!request.user) {
            throw new UnauthorizedException('Not authenticated');
        }
        if (!isAdminRole(request.user.profile.role)) {
            throw new ForbiddenException('Admin role required');
        }
        return true;
    }
}
