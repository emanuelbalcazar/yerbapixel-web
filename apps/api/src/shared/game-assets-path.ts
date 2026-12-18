/** Prefijo público de objetos en el bucket `game-assets`. */
const PUBLIC_MARKER = '/storage/v1/object/public/game-assets/';

/**
 * Path relativo dentro de `game-assets` a partir de una URL pública de Supabase.
 * URLs externas o de otro bucket → null (no se borran).
 */
export function gameAssetPathFromPublicUrl(url: string): string | null {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        return null;
    }

    const index = parsed.pathname.indexOf(PUBLIC_MARKER);
    if (index < 0) {
        return null;
    }

    const path = decodeURIComponent(parsed.pathname.slice(index + PUBLIC_MARKER.length));
    if (!path || path.includes('..')) {
        return null;
    }
    return path;
}

/** Deduplica paths válidos de una lista de URLs públicas. */
export function gameAssetPathsFromUrls(
    urls: Array<string | null | undefined>,
): string[] {
    const paths = new Set<string>();
    for (const url of urls) {
        if (!url) continue;
        const path = gameAssetPathFromPublicUrl(url);
        if (path) paths.add(path);
    }
    return [...paths];
}
