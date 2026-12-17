import Link from 'next/link';
import {
  PixelButton,
  PixelContainer,
  PixelEqualHeightGrid,
  PixelSectionHeader,
} from '@pxlkit/ui-kit';
import { PostCard } from '@/components/content/post-card';
import type { Post } from '@/lib/api-types';

type LatestPostsProps = {
  eyebrow: string;
  title: string;
  description: string;
  emptyLabel: string;
  ctaLabel: string;
  posts: Post[];
};

export function LatestPosts({
  eyebrow,
  title,
  description,
  emptyLabel,
  ctaLabel,
  posts,
}: LatestPostsProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding={{ x: 'lg', y: 'md' }}
      aria-labelledby="latest-posts-title"
    >
      <PixelSectionHeader
        id="latest-posts-title"
        align="start"
        size="md"
        spacing="normal"
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleTone="cyan"
        actions={
          <PixelButton tone="cyan" variant="outline" size="sm" asChild>
            <Link href="/blog">{ctaLabel}</Link>
          </PixelButton>
        }
      />

      <div className="mt-6">
        {posts.length === 0 ? (
          <p className="font-mono text-sm text-retro-muted">{emptyLabel}</p>
        ) : (
          <PixelEqualHeightGrid cols={{ base: 1, sm: 2, lg: 3 }} gap={5}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </PixelEqualHeightGrid>
        )}
      </div>
    </PixelContainer>
  );
}
