import { AdminEmpty, AdminSection } from '@/components/admin/admin-section';
import { getMessages } from '@/lib/messages';

export default function AdminBlogPage() {
  const { pages } = getMessages('es');
  const a = pages.admin;

  return (
    <AdminSection title={a.blogTitle} description={a.blogSubtitle}>
      <AdminEmpty message={a.blogEmpty} />
    </AdminSection>
  );
}
