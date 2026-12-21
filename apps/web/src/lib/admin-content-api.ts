import type { Game, HomeSettingValue, Paginated, Post, SiteSetting } from './api-types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export type AdminStats = {
  gamesPublished: number;
  gamesDraft: number;
  postsPublished: number;
  postsDraft: number;
  usersTotal: number;
  usersBanned: number;
  viewsTotal: number;
  topGames: Array<{ slug: string; title: string; views: number }>;
};

export type AdminPostInput = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverUrl?: string | null;
  youtubeUrls?: string[];
  isPublished?: boolean;
};

export type AdminGameInput = {
  slug: string;
  title: string;
  subtitle?: string | null;
  description: string;
  coverUrl?: string | null;
  bannerUrl?: string | null;
  galleryUrls?: string[];
  youtubeUrls?: string[];
  gameEmbedUrl?: string | null;
  tags?: string[];
  isPublished?: boolean;
  sortOrder?: number;
};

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

  const body = (await response.json()) as {
    success?: boolean;
    data?: T;
    error?: { message?: string };
  };

  if (!response.ok || !body.success || body.data === undefined) {
    throw new Error(body.error?.message ?? `API ${path} falló (${response.status})`);
  }

  return body.data;
}

export function getAdminStats(accessToken: string) {
  return authFetch<AdminStats>('/admin/stats', accessToken);
}

export function listAdminPosts(accessToken: string, page = 1, limit = 20) {
  return authFetch<Paginated<Post>>(
    `/admin/posts?page=${page}&limit=${limit}`,
    accessToken,
  );
}

export function getAdminPost(accessToken: string, id: string) {
  return authFetch<Post>(`/admin/posts/${id}`, accessToken);
}

export function createAdminPost(accessToken: string, payload: AdminPostInput) {
  return authFetch<Post>('/admin/posts', accessToken, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateAdminPost(
  accessToken: string,
  id: string,
  payload: Partial<AdminPostInput>,
) {
  return authFetch<Post>(`/admin/posts/${id}`, accessToken, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteAdminPost(accessToken: string, id: string) {
  return authFetch<Post>(`/admin/posts/${id}`, accessToken, {
    method: 'DELETE',
  });
}

export function listAdminGames(accessToken: string, page = 1, limit = 20) {
  return authFetch<Paginated<Game>>(
    `/admin/games?page=${page}&limit=${limit}`,
    accessToken,
  );
}

export function getAdminGame(accessToken: string, id: string) {
  return authFetch<Game>(`/admin/games/${id}`, accessToken);
}

export function createAdminGame(accessToken: string, payload: AdminGameInput) {
  return authFetch<Game>('/admin/games', accessToken, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateAdminGame(
  accessToken: string,
  id: string,
  payload: Partial<AdminGameInput>,
) {
  return authFetch<Game>(`/admin/games/${id}`, accessToken, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function refreshAdminGameEmbed(accessToken: string, id: string) {
  return authFetch<Game>(`/admin/games/${id}/itch-embed`, accessToken, {
    method: 'POST',
  });
}

export function deleteAdminGame(accessToken: string, id: string) {
  return authFetch<Game>(`/admin/games/${id}`, accessToken, {
    method: 'DELETE',
  });
}

export function getAdminSetting(accessToken: string, key: string) {
  return authFetch<SiteSetting>(
    `/admin/settings/${encodeURIComponent(key)}`,
    accessToken,
  );
}

export function upsertAdminSetting(
  accessToken: string,
  key: string,
  value: HomeSettingValue,
) {
  return authFetch<SiteSetting>(
    `/admin/settings/${encodeURIComponent(key)}`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({ value }),
    },
  );
}
