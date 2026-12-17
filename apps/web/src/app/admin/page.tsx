import Link from 'next/link';
import { PixelButton, PixelStack } from '@pxlkit/ui-kit';
import { getMessages } from '@/lib/messages';

export default function AdminHomePage() {
  const { pages, nav } = getMessages('es');

  return (
    <PixelStack gap={4} align="start">
      <div>
        <h1 className="font-pixel text-lg text-retro-text">{pages.admin.title}</h1>
        <p className="mt-1 font-mono text-sm text-retro-muted">
          {pages.admin.usersSubtitle}
        </p>
      </div>
      <PixelButton tone="green" size="sm" asChild>
        <Link href="/admin/users">{pages.admin.usersTitle}</Link>
      </PixelButton>
      <p className="font-mono text-xs text-retro-muted">
        Blog / juegos / config: siguientes pasos del admin.
      </p>
      <Link href="/" className="font-mono text-sm text-retro-muted hover:text-retro-green">
        ← {nav.home}
      </Link>
    </PixelStack>
  );
}
