import { Suspense } from 'react';
import { connection } from 'next/server';
import { AdminSection } from '@/components/admin/admin-section';
import { PostForm } from '@/components/admin/post-form';
import { PageLoader } from '@/components/shared/page-loader';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

export default function AdminBlogNewPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminBlogNewContent />
    </Suspense>
  );
}

async function AdminBlogNewContent() {
  await connection();

  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken('/admin/blog/new');

  return (
    <AdminSection title={a.blogNewTitle} description={a.blogNewSubtitle}>
      <PostForm copy={a} accessToken={token} />
    </AdminSection>
  );
}
