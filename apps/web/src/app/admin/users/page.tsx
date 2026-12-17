import { Suspense } from 'react';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { AdminSection } from '@/components/admin/admin-section';
import { UsersTable } from '@/components/admin/users-table';
import { PageLoader } from '@/components/shared/page-loader';
import { listAdminUsers } from '@/lib/auth-api';
import { getMessages } from '@/lib/messages';
import { createClient } from '@/lib/supabase/server';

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
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login?next=/admin/users');
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const token = session?.access_token;
  if (!token) {
    redirect('/login?next=/admin/users');
  }

  const page = await listAdminUsers(token, 1, 20);

  return (
    <AdminSection title={pages.admin.usersTitle} description={pages.admin.usersSubtitle}>
      <UsersTable
        copy={pages.admin}
        initial={page.items}
        accessToken={token}
        currentUserId={user.id}
      />
    </AdminSection>
  );
}
