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
    if (error instanceof ApiError && error.status === 404) {
      return undefined;
    }
    return undefined;
  }
}

async function loadList<T>(loader: () => Promise<T[]>): Promise<T[]> {
  try {
    return await loader();
  } catch {
    return [];
  }
}

/** Arma los datos de la home. Si falta settings o la API, la UI usa messages. */
export async function loadHomePageData(locale = "es"): Promise<HomePageData> {
  const [home, games, posts] = await Promise.all([
    loadOptionalSetting(`home.${locale}`),
    loadList(getGames),
    loadList(getPosts),
  ]);

  return { home, games, posts };
}
