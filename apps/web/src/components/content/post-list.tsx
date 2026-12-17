import {
  PixelContainer,
  PixelEqualHeightGrid,
  PixelSectionHeader,
} from '@pxlkit/ui-kit';
import { BlogPagination } from '@/components/content/blog-pagination';
import { PostCard } from '@/components/content/post-card';
import type { Post } from '@/lib/api-types';

type PostListProps = {
  eyebrow: string;
  title: string;
  description: string;
  emptyLabel: string;
  posts: Post[];
  page: number;
  totalPages: number;
  prevLabel: string;
  nextLabel: string;
  paginationLabel: string;
};

export function PostList({
  eyebrow,
  title,
  description,
  emptyLabel,
  posts,
  page,
  totalPages,
  prevLabel,
  nextLabel,
  paginationLabel,
}: PostListProps) {
  return (
    <PixelContainer
      as="section"
      maxWidth="xl"
      padding="lg"
      className="flex-1"
      aria-labelledby="blog-list-title"
    >
      <PixelSectionHeader
        id="blog-list-title"
        align="start"
        size="md"
        spacing="normal"
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleTone="cyan"
      />

      <div className="mt-10">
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

      <BlogPagination
        page={page}
        totalPages={totalPages}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        ariaLabel={paginationLabel}
      />
    </PixelContainer>
  );
}
