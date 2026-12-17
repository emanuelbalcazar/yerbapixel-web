import type { ReactNode } from 'react';
import { AdminNav } from '@/components/admin/admin-nav';
import { getMessages } from '@/lib/messages';

/** Shell del admin: nav fija + contenido. El middleware exige rol admin. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  const { pages, nav } = getMessages('es');
  const a = pages.admin;

  const items = [
    { href: '/admin', label: a.navOverview },
    { href: '/admin/blog', label: a.navBlog },
    { href: '/admin/games', label: a.navGames },
    { href: '/admin/users', label: a.navUsers },
    { href: '/admin/config', label: a.navConfig },
    { href: '/admin/stats', label: a.navStats },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row md:gap-8 md:px-6">
      <AdminNav items={items} siteLabel={nav.home} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
