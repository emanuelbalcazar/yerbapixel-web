/** Arma y lee el embed-upload de itch a partir de la página pública del juego. */

const ITCH_USER_PATTERN = /^[A-Za-z0-9._-]+$/;
const ITCH_SLUG_PATTERN = /^[A-Za-z0-9._-]+$/;
const HTML_UPLOAD_PATTERN = /html(?:-classic)?\.itch\.zone\/html\/(\d+)/i;
const EMBED_COLOR_PATTERN = /[?&]color=([A-Fa-f0-9]{6})\b/;
const DEFAULT_EMBED_COLOR = '414141';

export function itchGamePageUrl(user: string, slug: string): string {
    if (!ITCH_USER_PATTERN.test(user) || !ITCH_SLUG_PATTERN.test(slug)) {
        throw new Error('ITCH_USER o slug de itch inválido');
    }
    return `https://${user}.itch.io/${slug}`;
}

/** El iframe de itch apunta a html.itch.zone/html/{upload} o {upload}-{build}. */
export function parseItchUploadId(html: string): string | null {
    const match = HTML_UPLOAD_PATTERN.exec(html);
    return match?.[1] ?? null;
}

export function itchEmbedUrl(uploadId: string, currentEmbedUrl?: string | null): string {
    const colorMatch = currentEmbedUrl ? EMBED_COLOR_PATTERN.exec(currentEmbedUrl) : null;
    const color = colorMatch?.[1] ?? DEFAULT_EMBED_COLOR;
    return `https://itch.io/embed-upload/${uploadId}?color=${color}`;
}
