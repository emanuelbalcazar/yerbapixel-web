import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { AdminSection } from '@/components/admin/admin-section';
import { GameForm } from '@/components/admin/game-form';
import { PageLoader } from '@/components/shared/page-loader';
import { getAdminGame } from '@/lib/admin-content-api';
import { requireAdminAccessToken } from '@/lib/admin-session';
import { getMessages } from '@/lib/messages';

type Props = {
  params: Promise<{ id: string }>;
};

export default function AdminGamesEditPage({ params }: Props) {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminGamesEditContent params={params} />
    </Suspense>
  );
}

async function AdminGamesEditContent({ params }: Props) {
  await connection();

  const { id } = await params;
  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken(`/admin/games/${id}/edit`);

  let game;
  try {
    game = await getAdminGame(token, id);
  } catch {
    notFound();
  }

  return (
    <AdminSection title={a.gamesEditTitle} description={a.gamesEditSubtitle}>
      <GameForm copy={a} accessToken={token} initial={game} />
    </AdminSection>
  );
}
