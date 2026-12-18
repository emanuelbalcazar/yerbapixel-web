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
import { AuthNav } from '@/components/auth/auth-nav';
import { InstallAppButton } from '@/components/pwa/install-app-button';
import { PxlIcon } from '@/components/shared/pxl-icon';

const links = [
  { href: '/', labelKey: 'home' as const, icon: Home },
  { href: '/juegos', labelKey: 'games' as const, icon: Play },
  { href: '/blog', labelKey: 'blog' as const, icon: Scroll },
  { href: '/portfolio', labelKey: 'portfolio' as const, icon: Palette },
];

const navLinkClass =
  'inline-flex items-center gap-2 whitespace-nowrap font-mono text-sm text-retro-muted transition-colors hover:text-retro-green';

const NAV_ICON_SIZE = 16;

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
      <PxlIcon icon={icon} size={NAV_ICON_SIZE} className="shrink-0" />
      {children}
    </>
  );

  if (href === '/') {
    return (
      // <a> nativo: evita soft-nav RSC que en algunos browsers descarga HTML.
      // eslint-disable-next-line @next/next/no-html-link-for-pages -- hard nav a /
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
  const { nav, brand, pwa } = messages;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-retro-border/60 bg-retro-bg/85 backdrop-blur supports-[backdrop-filter]:bg-retro-bg/70">
      <PixelContainer as="div" maxWidth="3xl" padding={{ x: 'md', y: 'none' }}>
        <PixelCluster
          gap={3}
          align="center"
          justify="between"
          className="flex-nowrap py-2"
        >
          {/* <a> nativo: evita soft-nav RSC que en algunos browsers descarga HTML. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hard nav a / */}
          <a href="/" className="inline-flex shrink-0 items-center gap-1.5 no-underline">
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

          <nav aria-label="Principal" className="hidden min-w-0 md:block">
            <PixelCluster gap={4} align="center" className="flex-nowrap">
              {links.map((link) => (
                <NavItem key={link.href} href={link.href} icon={link.icon}>
                  {nav[link.labelKey]}
                </NavItem>
              ))}
            </PixelCluster>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <InstallAppButton
              installLabel={pwa.install}
              installAria={pwa.installAria}
              iosTitle={pwa.iosTitle}
              iosSteps={pwa.iosSteps}
              manualTitle={pwa.manualTitle}
              manualSteps={pwa.manualSteps}
              closeLabel={pwa.close}
            />
            <AuthNav
              loginLabel={nav.login}
              logoutLabel={nav.logout}
              profileLabel={nav.profile}
              adminLabel={nav.admin}
            />
          </div>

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
          className="flex flex-col gap-2 border-t border-retro-border/60 px-3 py-3 md:hidden"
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
          <AuthNav
            loginLabel={nav.login}
            logoutLabel={nav.logout}
            profileLabel={nav.profile}
            adminLabel={nav.admin}
            mobile
            onNavigate={() => setOpen(false)}
          />
          <InstallAppButton
            installLabel={pwa.install}
            installAria={pwa.installAria}
            iosTitle={pwa.iosTitle}
            iosSteps={pwa.iosSteps}
            manualTitle={pwa.manualTitle}
            manualSteps={pwa.manualSteps}
            closeLabel={pwa.close}
            fullWidth
          />
        </nav>
      ) : null}
    </header>
  );
}
