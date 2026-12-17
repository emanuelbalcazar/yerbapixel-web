import { AdminEmpty, AdminSection } from '@/components/admin/admin-section';
import { getMessages } from '@/lib/messages';

export default function AdminStatsPage() {
  const { pages } = getMessages('es');
  const a = pages.admin;

  return (
    <AdminSection title={a.statsTitle} description={a.statsSubtitle}>
      <AdminEmpty message={a.statsEmpty} />
    </AdminSection>
  );
}
