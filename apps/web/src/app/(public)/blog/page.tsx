import { Suspense } from 'react';
import { PostList } from '@/components/content/post-list';
import { ApiError, getPosts } from '@/lib/api';
import type { Paginated, Post } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';

const BLOG_PAGE_SIZE = 9;

type BlogPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function emptyPage(page: number): Paginated<Post> {
  return { items: [], page, limit: BLOG_PAGE_SIZE, total: 0, totalPages: 0 };
}

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

async function loadPublishedPosts(page: number): Promise<Paginated<Post>> {
  try {
    return await getPosts({ page, limit: BLOG_PAGE_SIZE });
  } catch (error) {
    if (error instanceof ApiError) {
      return emptyPage(page);
    }
    return emptyPage(page);
  }
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <Suspense fallback={null}>
      <BlogBody searchParams={searchParams} />
    </Suspense>
  );
}

async function BlogBody({
  searchParams,
}: {
  searchParams: BlogPageProps['searchParams'];
}) {
  const messages = getMessages('es');
  const { page: pageParam } = await searchParams;
  const requestedPage = parsePage(pageParam);
  const result = await loadPublishedPosts(requestedPage);
  const { blog } = messages.pages;

  return (
    <PostList
      eyebrow={blog.eyebrow}
      title={blog.title}
      description={blog.description}
      emptyLabel={blog.empty}
      posts={result.items}
      page={result.page}
      totalPages={result.totalPages}
      prevLabel={blog.prevPage}
      nextLabel={blog.nextPage}
      paginationLabel={blog.paginationLabel}
    />
  );
}
