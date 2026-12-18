import { isUsableMediaUrl } from '@/lib/media-url';
import { getSiteUrl } from '@/lib/site-url';

const MIN_DESCRIPTION = 100;
const SITE_BLURB =
  'YerbaPixel Games: arcade indie en el navegador, blog del estudio y portfolio pixel.';

/** LinkedIn pide descripción OG de al menos 100 caracteres. */
export function ogDescription(summary?: string | null): string {
  const text = summary?.trim() ?? '';
  if (text.length >= MIN_DESCRIPTION) {
    return text;
  }
  if (!text) {
    return SITE_BLURB;
  }
  return `${text} — ${SITE_BLURB}`;
}

/** URL absoluta de imagen OG (portada o banner del sitio). */
export function ogImageUrl(coverUrl?: string | null): string {
  const site = getSiteUrl();
  const cover = coverUrl?.trim() ?? '';
  if (isUsableMediaUrl(cover)) {
    if (cover.startsWith('/')) {
      return `${site}${cover}`;
    }
    if (/^https?:\/\//i.test(cover)) {
      return cover;
    }
  }
  return `${site}/brand/banner.jpeg`;
}
