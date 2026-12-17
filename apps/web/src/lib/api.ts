import type {
  ApiSuccessResponse,
  Game,
  Paginated,
  Post,
  PostsQuery,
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

export function getGames() {
  return apiFetch<Game[]>("/games");
}

export function getPosts(query: PostsQuery = {}) {
  const params = new URLSearchParams();
  if (query.page != null) params.set("page", String(query.page));
  if (query.limit != null) params.set("limit", String(query.limit));
  const qs = params.toString();
  return apiFetch<Paginated<Post>>(`/posts${qs ? `?${qs}` : ""}`);
}

export function getPostBySlug(slug: string) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(slug)}`);
}

export function getSetting(key: string) {
  return apiFetch<SiteSetting>(`/settings/${encodeURIComponent(key)}`);
}
