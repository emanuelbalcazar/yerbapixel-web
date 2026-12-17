import Link from 'next/link';
import { PixelButton, PixelStack } from '@pxlkit/ui-kit';
import { AdminEmpty, AdminSection } from '@/components/admin/admin-section';
import { getMessages } from '@/lib/messages';

export default function AdminHomePage() {
  const { pages } = getMessages('es');
  const a = pages.admin;

  const shortcuts = [
    { href: '/admin/blog', label: a.navBlog },
    { href: '/admin/games', label: a.navGames },
    { href: '/admin/users', label: a.navUsers },
    { href: '/admin/config', label: a.navConfig },
    { href: '/admin/stats', label: a.navStats },
  ];

  return (
    <AdminSection title={a.overviewTitle} description={a.overviewSubtitle}>
      <PixelStack gap={3} align="start">
        <div className="flex flex-wrap gap-2">
          {shortcuts.map((item) => (
            <PixelButton key={item.href} tone="neutral" variant="outline" size="sm" asChild>
              <Link href={item.href}>{item.label}</Link>
            </PixelButton>
          ))}
        </div>
        <AdminEmpty message={a.overviewEmpty} />
      </PixelStack>
    </AdminSection>
  );
}
