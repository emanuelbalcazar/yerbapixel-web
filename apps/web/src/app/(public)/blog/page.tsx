import { Suspense } from 'react';
import { PostList } from '@/components/content/post-list';
import { PageLoader } from '@/components/shared/page-loader';
import { getPosts } from '@/lib/api';
import { getMessages } from '@/lib/messages';

const BLOG_PAGE_SIZE = 9;

type BlogPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <Suspense fallback={<PageLoader />}>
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
  // Si la API cae, el error sube a app/error.tsx.
  const result = await getPosts({
    page: parsePage(pageParam),
    limit: BLOG_PAGE_SIZE,
  });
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
