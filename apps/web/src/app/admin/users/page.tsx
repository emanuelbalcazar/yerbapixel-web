import { Suspense } from 'react';
import { connection } from 'next/server';
import { AdminSection } from '@/components/admin/admin-section';
import { UsersTable } from '@/components/admin/users-table';
import { PageLoader } from '@/components/shared/page-loader';
import { requireAdminSession } from '@/lib/admin-session';
import { listAdminUsers } from '@/lib/auth-api';
import { getMessages } from '@/lib/messages';

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminUsersContent />
    </Suspense>
  );
}

async function AdminUsersContent() {
  await connection();

  const { pages } = getMessages('es');
  const a = pages.admin;
  const { accessToken, userId } = await requireAdminSession('/admin/users');
  const page = await listAdminUsers(accessToken, 1, 50);

  return (
    <AdminSection title={a.usersTitle} description={a.usersSubtitle}>
      <UsersTable
        copy={a}
        initial={page.items}
        accessToken={accessToken}
        currentUserId={userId}
      />
    </AdminSection>
  );
}
