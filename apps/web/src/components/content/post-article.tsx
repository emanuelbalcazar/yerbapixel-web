import Link from 'next/link';
import { PixelButton, PixelContainer } from '@pxlkit/ui-kit';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';
import { PostShare } from '@/components/content/post-share';
import { DetailBanner } from '@/components/shared/detail-banner';
import { VideoEmbed } from '@/components/shared/video-embed';
import type { Post } from '@/lib/api-types';

type PostArticleProps = {
  post: Post;
  backLabel: string;
  videosLabel: string;
  shareUrl: string;
};

export function PostArticle({
  post,
  backLabel,
  videosLabel,
  shareUrl,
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

      <DetailBanner src={post.coverUrl} alt={post.title} />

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

      <PostShare url={shareUrl} title={post.title} />
    </PixelContainer>
  );
}
