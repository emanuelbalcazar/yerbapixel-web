import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PostArticle } from '@/components/content/post-article';
import { PageLoader } from '@/components/shared/page-loader';
import { ApiError, getPostBySlug } from '@/lib/api';
import type { Post } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';
import { ogDescription, ogImageUrl } from '@/lib/og-meta';
import { getSiteUrl } from '@/lib/site-url';

export async function generateMetadata({
  params,
}: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) {
    return { title: 'Post' };
  }

  const site = getSiteUrl();
  const url = `${site}/blog/${post.slug}`;
  const description = ogDescription(post.summary);
  const image = ogImageUrl(post.coverUrl);

  return {
    metadataBase: new URL(site),
    title: post.title,
    description,
    alternates: { canonical: url },
    authors: [{ name: 'Carlos Emanuel Balcazar', url: 'https://www.linkedin.com/in/emanuel-balcazar/' }],
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description,
      siteName: 'YerbaPixel Games',
      locale: 'es_AR',
      publishedTime: post.publishedAt,
      authors: ['Carlos Emanuel Balcazar'],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    other: {
      'article:author': 'https://www.linkedin.com/in/emanuel-balcazar/',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [image],
    },
  };
}

export default function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  return (
    <Suspense fallback={<PageLoader />}>
      <BlogPostBody params={params} />
    </Suspense>
  );
}

async function loadPost(slug: string): Promise<Post | null> {
  try {
    return await getPostBySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

async function BlogPostBody({
  params,
}: {
  params: PageProps<'/blog/[slug]'>['params'];
}) {
  const { slug } = await params;
  const messages = getMessages('es');
  const post = await loadPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <PostArticle
      post={post}
      backLabel={messages.pages.blogPost.backToList}
      videosLabel={messages.pages.blogPost.videos}
      shareUrl={`${getSiteUrl()}/blog/${post.slug}`}
      author={messages.pages.blogPost.author}
      authorUrl={messages.pages.blogPost.authorUrl}
    />
  );
}
