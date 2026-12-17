import { ApiError, getGames, getPosts, getSetting } from "@/lib/api";
import type { Game, HomeSettingValue, Post } from "@/lib/api-types";

export type HomePageData = {
  home?: HomeSettingValue;
  games: Game[];
  posts: Post[];
};

async function loadOptionalSetting(key: string): Promise<HomeSettingValue | undefined> {
  try {
    const setting = await getSetting(key);
    return setting.value as HomeSettingValue;
  } catch (error) {
    // Settings es opcional: 404 o API caída → la home usa messages.
    if (error instanceof ApiError) {
      return undefined;
    }
    return undefined;
  }
}

async function loadFeaturedGames(limit: number): Promise<Game[]> {
  try {
    const page = await getGames({ page: 1, limit });
    return page.items;
  } catch {
    return [];
  }
}

async function loadLatestPosts(limit: number): Promise<Post[]> {
  try {
    const page = await getPosts({ page: 1, limit });
    return page.items;
  } catch {
    return [];
  }
}

/** Arma los datos de la home. Si falta settings o la API, la UI usa messages. */
export async function loadHomePageData(locale = "es"): Promise<HomePageData> {
  const home = await loadOptionalSetting(`home.${locale}`);
  const postsLimit = home?.latestPostsLimit ?? 3;
  const [games, posts] = await Promise.all([
    loadFeaturedGames(6),
    loadLatestPosts(postsLimit),
  ]);

  return { home, games, posts };
}
