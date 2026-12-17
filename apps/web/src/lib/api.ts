import type { ApiSuccessResponse } from "./api-types";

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
  return apiFetch<import("./api-types").Game[]>("/games");
}

export function getPosts() {
  return apiFetch<import("./api-types").Post[]>("/posts");
}

export function getSetting(key: string) {
  return apiFetch<import("./api-types").SiteSetting>(
    `/settings/${encodeURIComponent(key)}`,
  );
}
