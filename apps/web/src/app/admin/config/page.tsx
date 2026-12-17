import { AdminEmpty, AdminSection } from '@/components/admin/admin-section';
import { getMessages } from '@/lib/messages';

export default function AdminConfigPage() {
  const { pages } = getMessages('es');
  const a = pages.admin;

  return (
    <AdminSection title={a.configTitle} description={a.configSubtitle}>
      <AdminEmpty message={a.configEmpty} />
    </AdminSection>
  );
}
