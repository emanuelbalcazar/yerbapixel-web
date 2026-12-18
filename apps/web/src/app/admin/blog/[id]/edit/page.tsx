import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { AdminSection } from '@/components/admin/admin-section';
import { PostForm } from '@/components/admin/post-form';
import { PageLoader } from '@/components/shared/page-loader';
import { getAdminPost } from '@/lib/admin-content-api';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

type Props = {
  params: Promise<{ id: string }>;
};

export default function AdminBlogEditPage({ params }: Props) {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminBlogEditContent params={params} />
    </Suspense>
  );
}

async function AdminBlogEditContent({ params }: Props) {
  await connection();

  const { id } = await params;
  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken(`/admin/blog/${id}/edit`);

  let post;
  try {
    post = await getAdminPost(token, id);
  } catch {
    notFound();
  }

  return (
    <AdminSection title={a.blogEditTitle} description={a.blogEditSubtitle}>
      <PostForm copy={a} accessToken={token} initial={post} />
    </AdminSection>
  );
}
