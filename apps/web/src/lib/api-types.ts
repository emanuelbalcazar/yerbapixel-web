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

export type PostsQuery = {
  page?: number;
  limit?: number;
};

export type Game = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  coverUrl: string;
  bannerUrl: string | null;
  galleryUrls: string[];
  youtubeUrls: string[];
  gameEmbedUrl: string;
  tags: string[];
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverUrl: string;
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
  featuredGameSlugs?: string[];
  latestPostsLimit?: number;
  sections?: Array<"hero" | "featuredGames" | "latestPosts" | "cta">;
};
