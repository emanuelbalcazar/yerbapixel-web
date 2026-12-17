import { AdminEmpty, AdminSection } from '@/components/admin/admin-section';
import { getMessages } from '@/lib/messages';

export default function AdminGamesPage() {
  const { pages } = getMessages('es');
  const a = pages.admin;

  return (
    <AdminSection title={a.gamesTitle} description={a.gamesSubtitle}>
      <AdminEmpty message={a.gamesEmpty} />
    </AdminSection>
  );
}
