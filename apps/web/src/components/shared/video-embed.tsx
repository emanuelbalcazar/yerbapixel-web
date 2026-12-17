import { youtubeEmbedUrl } from '@/lib/youtube';

type VideoEmbedProps = {
  url: string;
  title?: string;
};

/** iframe de YouTube a partir de una URL watch / short / embed. */
export function VideoEmbed({ url, title = 'YouTube' }: VideoEmbedProps) {
  const embed = youtubeEmbedUrl(url);
  if (!embed) {
    return null;
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-md border border-retro-border bg-retro-bg">
      <iframe
        src={embed}
        title={title}
        className="absolute inset-0 size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
