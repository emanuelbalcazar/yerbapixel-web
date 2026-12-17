import Image from 'next/image';
import Link from 'next/link';
import {
  PixelBadge,
  PixelCluster,
  PixelContainer,
  PixelDivider,
  PixelGrid,
  PixelStack,
} from '@pxlkit/ui-kit';
import type { Messages } from '@/lib/messages';

type SiteFooterProps = {
  messages: Messages;
};

export function SiteFooter({ messages }: SiteFooterProps) {
  const { brand, footer } = messages;
  const columns = [footer.columns.explore, footer.columns.studio];

  return (
    <footer
      className="mt-auto border-t border-retro-border/60 bg-retro-bg"
      aria-labelledby="footer-title"
    >
      <h2 id="footer-title" className="sr-only">
        {footer.rights}
      </h2>
      <PixelContainer as="div" maxWidth="xl" padding="lg">
        <PixelGrid cols={{ base: 1, sm: 2, lg: 3 }} gap={8}>
          <PixelStack gap={3} align="start">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hard nav a / */}
            <a href="/" className="inline-flex items-center gap-2 no-underline">
              <Image
                src="/brand/logo.jpeg"
                alt=""
                width={28}
                height={28}
                className="pointer-events-none size-7"
                draggable={false}
              />
              <span className="font-pixel text-sm text-retro-text">{brand.name}</span>
            </a>
            <p className="max-w-[28ch] font-mono text-xs leading-relaxed text-retro-muted">
              {footer.tagline}
            </p>
          </PixelStack>

          {columns.map((col) => (
            <PixelStack key={col.heading} gap={2} align="start">
              <span className="font-pixel text-xs uppercase tracking-wider text-retro-text">
                {col.heading}
              </span>
              <PixelStack as="ul" gap={1} align="start">
                {col.links.map((link) => (
                  <li key={link.href} className="font-mono text-sm">
                    <Link
                      href={link.href}
                      className="text-retro-muted transition-colors hover:text-retro-green"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </PixelStack>
            </PixelStack>
          ))}
        </PixelGrid>

        <PixelDivider tone="neutral" spacing="md" />

        <PixelCluster gap={3} align="center" justify="between">
          <span className="font-mono text-xs text-retro-muted">
            © {brand.fullName}
          </span>
          <PixelBadge tone="green" variant="soft" size="sm">
            {brand.badge}
          </PixelBadge>
        </PixelCluster>
      </PixelContainer>
    </footer>
  );
}
