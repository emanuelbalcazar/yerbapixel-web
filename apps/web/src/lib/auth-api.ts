import type { ApiSuccessResponse, Paginated } from './api-types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export type MeProfile = {
  id: string;
  username: string;
  name: string;
  description: string | null;
  avatarUrl: string | null;
  role: 'user' | 'admin';
  bannedAt: string | null;
  createdAt: string;
  updatedAt: string;
  email?: string;
};

export type AdminUser = Omit<MeProfile, 'email'>;

async function authFetch<T>(
  path: string,
  accessToken: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });

  const body = (await response.json()) as ApiSuccessResponse<T> & {
    error?: { message?: string };
  };

  if (!response.ok || !body.success) {
    throw new Error(body.error?.message ?? `API ${path} falló (${response.status})`);
  }

  return body.data;
}

export function getMe(accessToken: string) {
  return authFetch<MeProfile>('/me', accessToken);
}

/** Perfil vía Nest (sin tocar tablas desde el front). */
export async function getMeStatus(
  accessToken: string,
): Promise<{ ok: true; me: MeProfile } | { ok: false; reason: 'banned' | 'unauthorized' | 'error' }> {
  try {
    const response = await fetch(`${API_URL}/api/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: 'no-store',
    });
    if (response.status === 401) {
      return { ok: false, reason: 'unauthorized' };
    }
    if (response.status === 403) {
      return { ok: false, reason: 'banned' };
    }
    const body = (await response.json()) as ApiSuccessResponse<MeProfile> & {
      error?: { message?: string };
    };
    if (!response.ok || !body.success) {
      return { ok: false, reason: 'error' };
    }
    return { ok: true, me: body.data };
  } catch {
    return { ok: false, reason: 'error' };
  }
}

export function updateMe(
  accessToken: string,
  payload: Partial<Pick<MeProfile, 'description' | 'avatarUrl'>>,
) {
  return authFetch<MeProfile>('/me', accessToken, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function listAdminUsers(accessToken: string, page = 1, limit = 20) {
  return authFetch<Paginated<AdminUser>>(
    `/admin/users?page=${page}&limit=${limit}`,
    accessToken,
  );
}

export function banUser(accessToken: string, id: string) {
  return authFetch<AdminUser>(`/admin/users/${id}/ban`, accessToken, {
    method: 'PATCH',
  });
}

export function unbanUser(accessToken: string, id: string) {
  return authFetch<AdminUser>(`/admin/users/${id}/unban`, accessToken, {
    method: 'PATCH',
  });
}

/** Si no hay admin en la DB, promueve al usuario autenticado. */
export function claimFirstAdmin(accessToken: string) {
  return authFetch<MeProfile>('/auth/claim-first-admin', accessToken, {
    method: 'POST',
  });
}

