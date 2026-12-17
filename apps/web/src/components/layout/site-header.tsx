'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import type { PxlKitData } from '@pxlkit/core';
import {
  PixelBadge,
  PixelButton,
  PixelCluster,
  PixelContainer,
} from '@pxlkit/ui-kit';
import { Home, Palette, Play } from '@pxlkit/ui';
import { Scroll } from '@pxlkit/gamification';
import type { Messages } from '@/lib/messages';
import { PxlIcon } from '@/components/shared/pxl-icon';

const links = [
  { href: '/', labelKey: 'home' as const, icon: Home },
  { href: '/juegos', labelKey: 'games' as const, icon: Play },
  { href: '/blog', labelKey: 'blog' as const, icon: Scroll },
  { href: '/portfolio', labelKey: 'portfolio' as const, icon: Palette },
];

const navLinkClass =
  'inline-flex items-center gap-2 font-mono text-sm text-retro-muted transition-colors hover:text-retro-green';

type SiteHeaderProps = {
  messages: Messages;
};

type NavItemProps = {
  href: string;
  icon: PxlKitData;
  children: ReactNode;
  onNavigate?: () => void;
};

function NavItem({ href, icon, children, onNavigate }: NavItemProps) {
  const content = (
    <>
      <PxlIcon icon={icon} size={14} className="shrink-0" />
      {children}
    </>
  );

  if (href === '/') {
    return (
      <a href="/" className={navLinkClass} onClick={onNavigate}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={navLinkClass} onClick={onNavigate}>
      {content}
    </Link>
  );
}

export function SiteHeader({ messages }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const { nav, brand } = messages;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-retro-border/60 bg-retro-bg/85 backdrop-blur supports-[backdrop-filter]:bg-retro-bg/70">
      <PixelContainer as="div" maxWidth="xl" padding={{ x: 'lg', y: 'none' }}>
        <PixelCluster gap={4} align="center" justify="between" className="py-3">
          {/* <a> nativo: evita soft-nav RSC que en algunos browsers descarga HTML. */}
          <a href="/" className="inline-flex items-center gap-2 no-underline">
            <Image
              src="/brand/logo.jpeg"
              alt=""
              width={28}
              height={28}
              className="pointer-events-none size-7"
              priority
              draggable={false}
            />
            <span className="font-pixel text-sm text-retro-text">{brand.name}</span>
            <PixelBadge tone="green" size="sm">
              {brand.badge}
            </PixelBadge>
          </a>

          <nav aria-label="Principal" className="hidden md:block">
            <PixelCluster gap={5} align="center">
              {links.map((link) => (
                <NavItem key={link.href} href={link.href} icon={link.icon}>
                  {nav[link.labelKey]}
                </NavItem>
              ))}
            </PixelCluster>
          </nav>

          <PixelCluster gap={2} align="center" justify="end" className="hidden md:flex">
            <PixelButton tone="neutral" variant="ghost" size="sm" asChild>
              <Link href="/login">{nav.login}</Link>
            </PixelButton>
            <PixelButton tone="green" variant="solid" size="sm" asChild>
              <Link href="/juegos">{nav.cta} →</Link>
            </PixelButton>
          </PixelCluster>

          <PixelButton
            className="md:hidden"
            variant="outline"
            size="sm"
            tone="neutral"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? nav.closeMenu : nav.openMenu}
          </PixelButton>
        </PixelCluster>
      </PixelContainer>

      {open ? (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-3 border-t border-retro-border/60 px-4 py-4 md:hidden"
          aria-label="Principal móvil"
        >
          {links.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              icon={link.icon}
              onNavigate={() => setOpen(false)}
            >
              {nav[link.labelKey]}
            </NavItem>
          ))}
          <Link
            href="/login"
            className="font-mono text-sm text-retro-muted"
            onClick={() => setOpen(false)}
          >
            {nav.login}
          </Link>
          <PixelButton tone="green" size="sm" asChild>
            <Link href="/juegos" onClick={() => setOpen(false)}>
              {nav.cta} →
            </Link>
          </PixelButton>
        </nav>
      ) : null}
    </header>
  );
}
