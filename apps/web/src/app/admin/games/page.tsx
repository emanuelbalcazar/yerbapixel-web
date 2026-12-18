import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { PixelButton } from '@pxlkit/ui-kit';
import { AdminSection } from '@/components/admin/admin-section';
import { GamesTable } from '@/components/admin/games-table';
import { PageLoader } from '@/components/shared/page-loader';
import { listAdminGames } from '@/lib/admin-content-api';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

export default function AdminGamesPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminGamesContent />
    </Suspense>
  );
}

async function AdminGamesContent() {
  await connection();

  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken('/admin/games');
  const page = await listAdminGames(token, 1, 50);

  return (
    <AdminSection
      title={a.gamesTitle}
      description={a.gamesSubtitle}
      actions={
        <PixelButton tone="green" size="sm" asChild>
          <Link href="/admin/games/new">{a.gamesNew}</Link>
        </PixelButton>
      }
    >
      <GamesTable copy={a} initial={page.items} accessToken={token} />
    </AdminSection>
  );
}
