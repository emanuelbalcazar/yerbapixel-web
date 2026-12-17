import type { Profile, Role } from '@prisma/client';

/** Usuario autenticado adjunto al request tras SupabaseAuthGuard. */
export type RequestUser = {
    id: string;
    email: string | undefined;
    profile: Profile;
};

export function isAdminRole(role: Role): boolean {
    return role === 'admin';
}
