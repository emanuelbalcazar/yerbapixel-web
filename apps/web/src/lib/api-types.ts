export type ApiSuccessResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ListQuery = {
  page?: number;
  limit?: number;
};

/** @deprecated Usar ListQuery */
export type PostsQuery = ListQuery;

export type Game = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  coverUrl: string | null;
  bannerUrl: string | null;
  galleryUrls: string[];
  youtubeUrls: string[];
  gameEmbedUrl: string | null;
  tags: string[];
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

/**
 * Resumen de ratings de la ficha.
 * `average` = promedio de todos los `Rating.score` del juego (lo calcula la API).
 */
export type GameRatingSummary = {
  average: number | null;
  count: number;
  userScore: number | null;
};

/** Comentario de ficha de juego (score viene del Rating del mismo usuario). */
export type GameComment = {
  id: string;
  content: string;
  createdAt: string;
  /** 1–5 si el autor puntuó el juego; null si solo comentó. */
  score: number | null;
  author: {
    username: string;
    name: string;
    avatarUrl: string | null;
  };
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverUrl: string | null;
  youtubeUrls: string[];
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type SiteSetting = {
  key: string;
  value: HomeSettingValue | Record<string, unknown>;
  updatedAt: string;
};

/** Ítem del portfolio: timeline (`experience`) o skill (`skill`). */
export type ExperienceItem = {
  id: string;
  roleTitle: string;
  companyOrProject: string;
  period: string;
  description: string;
  tags: string[];
  category: string;
  sortOrder: number;
};

/** Shape esperado en home.es / home.en. Campos opcionales: la UI completa con messages. */
export type HomeSettingValue = {
  hero?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    imageUrl?: string;
    ctaLabel?: string;
    ctaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
    meta?: string[];
  };
  /** Bloque CTA final de la home. */
  cta?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
  featuredGameSlugs?: string[];
  latestPostsLimit?: number;
  sections?: Array<
    "hero" | "about" | "featuredGames" | "latestPosts" | "cta"
  >;
};
