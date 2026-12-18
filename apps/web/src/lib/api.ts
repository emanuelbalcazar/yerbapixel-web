import type {
  ApiSuccessResponse,
  ExperienceItem,
  Game,
  ListQuery,
  Paginated,
  Post,
  SiteSetting,
} from "./api-types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

/** Evita colgar el `next build` si Render/API no responde (cold start). */
const API_FETCH_TIMEOUT_MS = 8_000;

/** Error de API: no se lanza automáticamente, se debe capturar y manejar. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    options?: { cause?: unknown },
  ) {
    super(message, options);
    this.name = "ApiError";
  }

  /** Red caída, timeout o 5xx: el servicio no está usable. */
  get isUnavailable(): boolean {
    return this.status === 0 || this.status >= 500;
  }
}

/**
 * Realiza una solicitud a la API y devuelve los datos.
 * @param path URL de la API
 * @returns Datos de la API
 */
async function apiFetch<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/api${path}`, {
      // Sin admin CRUD + revalidateTag, ISR deja posts/juegos borrados en pantalla.
      cache: 'no-store',
      signal: AbortSignal.timeout(API_FETCH_TIMEOUT_MS),
    });
  } catch (cause) {
    throw new ApiError(`API ${path} no alcanzable`, 0, { cause });
  }

  if (!response.ok) {
    throw new ApiError(`API ${path} falló`, response.status);
  }

  let body: ApiSuccessResponse<T>;
  try {
    body = (await response.json()) as ApiSuccessResponse<T>;
  } catch (cause) {
    throw new ApiError(`API ${path} respuesta inválida`, response.status, {
      cause,
    });
  }

  if (!body.success) {
    throw new ApiError(`API ${path} sin éxito`, response.status);
  }

  return body.data;
}

/**
 * Añade los parámetros de la consulta a la URL.
 * @param path URL de la API
 * @param query Parámetros de la consulta
 * @returns URL con los parámetros de la consulta
 */
function withQuery(path: string, query: ListQuery = {}): string {
  const params = new URLSearchParams();
  if (query.page != null) params.set("page", String(query.page));
  if (query.limit != null) params.set("limit", String(query.limit));
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

/**
 * Obtiene los juegos de la API.
 * @param query Parámetros de la consulta
 * @returns Juegos de la API
 */
export function getGames(query: ListQuery = {}) {
  return apiFetch<Paginated<Game>>(withQuery("/games", query));
}

/**
 * Obtiene un juego por su slug.
 * @param slug Slug del juego
 * @returns Juego de la API
 */
export function getGameBySlug(slug: string) {
  return apiFetch<Game>(`/games/${encodeURIComponent(slug)}`);
}

/**
 * Obtiene los posts de la API.
 * @param query Parámetros de la consulta
 * @returns Posts de la API
 */
export function getPosts(query: ListQuery = {}) {
  return apiFetch<Paginated<Post>>(withQuery("/posts", query));
}

/**
 * Obtiene un post por su slug.
 * @param slug Slug del post
 * @returns Post de la API
 */
export function getPostBySlug(slug: string) {
  return apiFetch<Post>(`/posts/${encodeURIComponent(slug)}`);
}

/**
 * Obtiene un setting por su clave.
 * @param key Clave del setting
 * @returns Setting de la API
 */
export function getSetting(key: string) {
  return apiFetch<SiteSetting>(`/settings/${encodeURIComponent(key)}`);
}

/** Ítems del portfolio (timeline + skills). */
export function getExperience() {
  return apiFetch<ExperienceItem[]>('/experience');
}
