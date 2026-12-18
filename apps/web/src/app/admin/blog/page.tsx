import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { PixelButton } from '@pxlkit/ui-kit';
import { AdminSection } from '@/components/admin/admin-section';
import { PostsTable } from '@/components/admin/posts-table';
import { PageLoader } from '@/components/shared/page-loader';
import { listAdminPosts } from '@/lib/admin-content-api';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

export default function AdminBlogPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminBlogContent />
    </Suspense>
  );
}

async function AdminBlogContent() {
  await connection();

  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken('/admin/blog');
  const page = await listAdminPosts(token, 1, 50);

  return (
    <AdminSection
      title={a.blogTitle}
      description={a.blogSubtitle}
      actions={
        <PixelButton tone="green" size="sm" asChild>
          <Link href="/admin/blog/new">{a.blogNew}</Link>
        </PixelButton>
      }
    >
      <PostsTable copy={a} initial={page.items} accessToken={token} />
    </AdminSection>
  );
}
