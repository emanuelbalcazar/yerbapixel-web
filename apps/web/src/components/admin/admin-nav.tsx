'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { PxlKitData } from '@pxlkit/core';
import { Gear, Grid, Home, Play } from '@pxlkit/ui';
import { Helmet, Scroll, Trophy } from '@pxlkit/gamification';
import { PxlIcon } from '@/components/shared/pxl-icon';

type AdminNavItem = {
  href: string;
  label: string;
};

type AdminNavProps = {
  items: AdminNavItem[];
  siteLabel: string;
};

const NAV_ICONS: Record<string, PxlKitData> = {
  '/admin': Home,
  '/admin/blog': Scroll,
  '/admin/games': Play,
  '/admin/users': Helmet,
  '/admin/config': Gear,
  '/admin/stats': Trophy,
};

function isActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNav({ items, siteLabel }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col gap-3 md:w-48 md:shrink-0">
      <p className="font-pixel text-sm text-retro-gold">Admin</p>
      <nav
        aria-label="Admin"
        className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0"
      >
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          const icon = NAV_ICONS[item.href] ?? Grid;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                'inline-flex items-center gap-2 whitespace-nowrap rounded-md px-2.5 py-2 font-mono text-sm transition-colors',
                active
                  ? 'bg-retro-surface text-retro-green'
                  : 'text-retro-muted hover:text-retro-text',
              ].join(' ')}
            >
              <PxlIcon icon={icon} size={16} className="shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/"
        className="font-mono text-sm text-retro-muted hover:text-retro-green"
      >
        ← {siteLabel}
      </Link>
    </aside>
  );
}
