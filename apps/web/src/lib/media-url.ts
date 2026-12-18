/** URL usable para cover / galería / embed (no vacía ni placeholder de docs). */
export function isUsableMediaUrl(src?: string | null): boolean {
  const value = src?.trim();
  if (!value) {
    return false;
  }

  if (value.startsWith('/')) {
    return true;
  }

  try {
    const host = new URL(value).hostname.replace(/^www\./, '');
    // Placeholders de docs / seed (example.com, cdn.example, …).
    if (
      host === 'example.com' ||
      host.endsWith('.example.com') ||
      host === 'example' ||
      host.endsWith('.example')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/** Abre el origen del juego para el prompt PWA (el iframe no puede instalar). */
export function withInstallQuery(src: string): string {
  try {
    const url = new URL(src);
    url.searchParams.set('install', '1');
    return url.toString();
  } catch {
    const join = src.includes('?') ? '&' : '?';
    return `${src}${join}install=1`;
  }
}
