import Link from 'next/link';
import { PixelButton, PixelContainer } from '@pxlkit/ui-kit';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { CoverImage } from '@/components/shared/cover-image';
import { VideoEmbed } from '@/components/shared/video-embed';
import type { Post } from '@/lib/api-types';

type PostArticleProps = {
  post: Post;
  backLabel: string;
  videosLabel: string;
};

export function PostArticle({
  post,
  backLabel,
  videosLabel,
}: PostArticleProps) {
  const date = new Date(post.publishedAt).toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const videos = post.youtubeUrls ?? [];

  return (
    <PixelContainer
      as="article"
      maxWidth="xl"
      padding="lg"
      className="flex-1"
    >
      <PixelButton tone="cyan" variant="outline" size="sm" asChild>
        <Link href="/blog">{backLabel}</Link>
      </PixelButton>

      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-md border border-retro-border bg-retro-bg sm:mt-8">
        <CoverImage
          src={post.coverUrl}
          alt={post.title}
          sizes="(max-width: 768px) 100vw, 960px"
          priority
        />
      </div>

      <header className="mt-6 flex flex-col gap-3 sm:mt-8">
        <p className="font-mono text-xs text-retro-muted sm:text-sm">{date}</p>
        <h1 className="font-pixel text-base leading-relaxed text-retro-text sm:text-xl md:text-2xl">
          {post.title}
        </h1>
        {post.summary ? (
          <p className="max-w-2xl font-mono text-sm leading-relaxed text-retro-muted sm:text-base">
            {post.summary}
          </p>
        ) : null}
      </header>

      <div className="mt-8 border-t border-retro-border/60 pt-8">
        <MarkdownRenderer content={post.content} />
      </div>

      {videos.length > 0 ? (
        <section className="mt-10 flex flex-col gap-4" aria-label={videosLabel}>
          <h2 className="font-pixel text-xs text-retro-text sm:text-sm">
            {videosLabel}
          </h2>
          {videos.map((url) => (
            <VideoEmbed key={url} url={url} title={`${post.title} — video`} />
          ))}
        </section>
      ) : null}
    </PixelContainer>
  );
}
