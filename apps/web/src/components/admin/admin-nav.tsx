'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type AdminNavItem = {
  href: string;
  label: string;
};

type AdminNavProps = {
  items: AdminNavItem[];
  siteLabel: string;
};

function isActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNav({ items, siteLabel }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col gap-3 md:w-44 md:shrink-0">
      <p className="font-pixel text-xs text-retro-gold">Admin</p>
      <nav
        aria-label="Admin"
        className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0"
      >
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                'whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-sm transition-colors',
                active
                  ? 'bg-retro-surface text-retro-green'
                  : 'text-retro-muted hover:text-retro-text',
              ].join(' ')}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/"
        className="font-mono text-xs text-retro-muted hover:text-retro-green"
      >
        ← {siteLabel}
      </Link>
    </aside>
  );
}
