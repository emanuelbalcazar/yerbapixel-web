import type {
  ApiSuccessResponse,
  Game,
  ListQuery,
  Paginated,
  Post,
  SiteSetting,
} from "./api-types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}/api${path}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new ApiError(`API ${path} falló`, response.status);
  }

  const body = (await response.json()) as ApiSuccessResponse<T>;
  if (!body.success) {
    throw new ApiError(`API ${path} sin éxito`, response.status);
  }

  return body.data;
}

function withQuery(path: string, query: ListQuery = {}): string {
  const params = new URLSearchParams();
  if (query.page != null) params.set("page", String(query.page));
  if (query.limit != null) params.set("limit", String(query.limit));
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

export function getGames(query: ListQuery = {}) {
  return apiFetch<Paginated<Game>>(withQuery("/games", query));
}

export function getGameBySlug(slug: string) {
  return apiFetch<Game>(`/games/${encodeURIComponent(slug)}`);
}

export function getPosts(query: ListQuery = {}) {
  return apiFetch<Paginated<Post>>(withQuery("/posts", query));
}

export function getPostBySlug(slug: string) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(slug)}`);
}

export function getSetting(key: string) {
  return apiFetch<SiteSetting>(`/settings/${encodeURIComponent(key)}`);
}
