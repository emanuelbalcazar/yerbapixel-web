import { Suspense } from 'react';
import { connection } from 'next/server';
import { AdminSection } from '@/components/admin/admin-section';
import { GameForm } from '@/components/admin/game-form';
import { PageLoader } from '@/components/shared/page-loader';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

export default function AdminGamesNewPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminGamesNewContent />
    </Suspense>
  );
}

async function AdminGamesNewContent() {
  await connection();

  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken('/admin/games/new');

  return (
    <AdminSection title={a.gamesNewTitle} description={a.gamesNewSubtitle}>
      <GameForm copy={a} accessToken={token} />
    </AdminSection>
  );
}
