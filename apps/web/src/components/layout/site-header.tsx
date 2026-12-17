'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  PixelBadge,
  PixelButton,
  PixelCluster,
  PixelContainer,
} from '@pxlkit/ui-kit';
import type { Messages } from '@/lib/messages';

const links = [
  { href: '/juegos', labelKey: 'games' as const },
  { href: '/blog', labelKey: 'blog' as const },
  { href: '/portfolio', labelKey: 'portfolio' as const },
];

type SiteHeaderProps = {
  messages: Messages;
};

export function SiteHeader({ messages }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const { nav, brand } = messages;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-retro-border/60 bg-retro-bg/85 backdrop-blur supports-[backdrop-filter]:bg-retro-bg/70">
      <PixelContainer as="div" maxWidth="xl" padding={{ x: 'lg', y: 'none' }}>
        <PixelCluster gap={4} align="center" justify="between" className="py-3">
          <Link href="/" className="inline-flex items-center gap-2 no-underline">
            <Image
              src="/brand/logo.jpeg"
              alt={brand.name}
              width={28}
              height={28}
              className="size-7"
              priority
            />
            <span className="font-pixel text-sm text-retro-text">{brand.name}</span>
            <PixelBadge tone="green" size="sm">
              {brand.badge}
            </PixelBadge>
          </Link>

          <nav aria-label="Principal" className="hidden md:block">
            <PixelCluster gap={5} align="center">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-sm text-retro-muted transition-colors hover:text-retro-green"
                >
                  {nav[link.labelKey]}
                </Link>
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
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-retro-muted"
              onClick={() => setOpen(false)}
            >
              {nav[link.labelKey]}
            </Link>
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
