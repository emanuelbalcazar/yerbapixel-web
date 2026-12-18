'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  PixelBadge,
  PixelBounce,
  PixelButton,
  PixelCluster,
  PixelContainer,
  PixelDivider,
  PixelFadeIn,
  PixelFlicker,
  PixelFloat,
  PixelProgress,
  PixelPulse,
  PixelSectionHeader,
  PixelStack,
  PixelTimeline,
  PixelTimelineItem,
} from '@pxlkit/ui-kit';
import { Flag, Gem, Scroll, Target } from '@pxlkit/gamification';
import type { PxlKitData } from '@pxlkit/core';
import { PxlIcon } from '@/components/shared/pxl-icon';
import type { ExperienceItem } from '@/lib/api-types';

type PortfolioLink = {
  label: string;
  href: string;
};

type PortfolioViewCopy = {
  eyebrow: string;
  name: string;
  location: string;
  bio: string;
  avatarAlt: string;
  timelineHeading: string;
  skillsHeading: string;
  linksHeading: string;
  emptyTimeline: string;
  emptySkills: string;
  levelLabel: string;
  links: PortfolioLink[];
};

type PortfolioViewProps = {
  copy: PortfolioViewCopy;
  items: ExperienceItem[];
};

export function PortfolioView({ copy, items }: PortfolioViewProps) {
  const timeline = items
    .filter((item) => item.category === 'experience')
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const skills = items
    .filter((item) => item.category === 'skill')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <PixelContainer as="article" maxWidth="xl" padding="lg" className="flex-1">
      <PixelFadeIn duration={350}>
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="relative mx-auto size-36 shrink-0 overflow-hidden rounded-md border border-retro-border bg-retro-surface sm:mx-0 sm:size-40">
            <Image
              src="/brand/profile.jpeg"
              alt={copy.avatarAlt}
              fill
              priority
              className="object-cover"
              sizes="160px"
            />
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <PixelSectionHeader
              align="start"
              size="lg"
              spacing="tight"
              eyebrow={copy.eyebrow}
              title={copy.name}
              description={copy.location}
              titleTone="green"
              as="h1"
            />
            <p className="mx-auto mt-4 max-w-2xl font-mono text-sm leading-relaxed text-retro-muted sm:mx-0 sm:text-base">
              {copy.bio}
            </p>
          </div>
        </header>

        <PixelDivider spacing="lg" />

        <section className="flex flex-col gap-4" aria-label={copy.timelineHeading}>
          <div className="flex items-center gap-2 text-retro-cyan">
            <AnimatedIcon icon={Scroll} size={24} motion="float" />
            <h2 className="font-pixel text-xs uppercase tracking-wide sm:text-sm">
              {copy.timelineHeading}
            </h2>
          </div>

          {timeline.length === 0 ? (
            <p className="font-mono text-sm text-retro-muted">
              {copy.emptyTimeline}
            </p>
          ) : (
            <PixelTimeline active={timeline.length - 1} bulletSize="lg">
              {timeline.map((item) => (
                <PixelTimelineItem
                  key={item.id}
                  label={item.roleTitle}
                  time={item.period}
                  bullet={
                    <AnimatedIcon icon={Flag} size={20} motion="bounce" />
                  }
                >
                  <PixelStack gap={2} align="stretch" className="mt-1">
                    <p className="font-mono text-xs text-retro-cyan">
                      {item.companyOrProject}
                    </p>
                    <p className="font-mono text-sm leading-relaxed text-retro-muted">
                      {item.description}
                    </p>
                    {item.tags.length > 0 ? (
                      <PixelCluster gap={2}>
                        {item.tags.map((tag) => (
                          <PixelBadge key={tag} tone="green" variant="soft" size="sm">
                            {tag}
                          </PixelBadge>
                        ))}
                      </PixelCluster>
                    ) : null}
                  </PixelStack>
                </PixelTimelineItem>
              ))}
            </PixelTimeline>
          )}
        </section>

        <PixelDivider spacing="lg" />

        <section className="flex flex-col gap-4" aria-label={copy.skillsHeading}>
          <div className="flex items-center gap-2 text-retro-pink">
            <AnimatedIcon icon={Gem} size={24} motion="pulse" />
            <h2 className="font-pixel text-xs uppercase tracking-wide sm:text-sm">
              {copy.skillsHeading}
            </h2>
          </div>

          {skills.length === 0 ? (
            <p className="font-mono text-sm text-retro-muted">
              {copy.emptySkills}
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => {
                const level = parseLevel(skill.period);
                return (
                  <li
                    key={skill.id}
                    className="rounded-md border border-retro-border/70 bg-retro-surface/30 px-4 py-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-start gap-2">
                        <AnimatedIcon
                          icon={Gem}
                          size={20}
                          motion="pulse"
                          className="mt-0.5 shrink-0 text-retro-pink"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-pixel text-xs text-retro-text sm:text-sm">
                            {skill.roleTitle}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-retro-muted">
                            {skill.companyOrProject}
                          </p>
                        </div>
                      </div>
                      <PixelBadge tone="gold" size="sm">
                        {copy.levelLabel.replace('{level}', String(level))}
                      </PixelBadge>
                    </div>
                    <div className="mt-3">
                      <PixelProgress
                        value={(level / 5) * 100}
                        tone="green"
                        showValue={false}
                        label={skill.roleTitle}
                      />
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-retro-muted">
                      {skill.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <PixelDivider spacing="lg" />

        <section className="flex flex-col gap-4" aria-label={copy.linksHeading}>
          <div className="flex items-center gap-2 text-retro-green">
            <AnimatedIcon icon={Target} size={24} motion="flicker" />
            <h2 className="font-pixel text-xs uppercase tracking-wide sm:text-sm">
              {copy.linksHeading}
            </h2>
          </div>
          <PixelCluster gap={3}>
            {copy.links.map((link) => (
              <PixelButton
                key={link.href}
                tone="cyan"
                variant="outline"
                size="sm"
                asChild
              >
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <AnimatedIcon
                    icon={Target}
                    size={16}
                    motion="flicker"
                    className="shrink-0"
                  />
                  {link.label}
                </Link>
              </PixelButton>
            ))}
          </PixelCluster>
        </section>
      </PixelFadeIn>
    </PixelContainer>
  );
}

function parseLevel(period: string): number {
  const n = Number.parseInt(period, 10);
  if (!Number.isFinite(n)) return 1;
  return Math.min(5, Math.max(1, n));
}

type IconMotion = 'float' | 'bounce' | 'pulse' | 'flicker';

type AnimatedIconProps = {
  icon: PxlKitData;
  size: number;
  motion: IconMotion;
  className?: string;
};

function AnimatedIcon({ icon, size, motion, className }: AnimatedIconProps) {
  const inner = <PxlIcon icon={icon} size={size} className={className} />;
  const wrap = 'inline-flex';

  switch (motion) {
    case 'bounce':
      return (
        <PixelBounce className={wrap} height={3} duration={1400}>
          {inner}
        </PixelBounce>
      );
    case 'pulse':
      return (
        <PixelPulse className={wrap} duration={1800}>
          {inner}
        </PixelPulse>
      );
    case 'flicker':
      return (
        <PixelFlicker className={wrap} duration={2600}>
          {inner}
        </PixelFlicker>
      );
    default:
      return (
        <PixelFloat className={wrap} distance={4} duration={2400}>
          {inner}
        </PixelFloat>
      );
  }
}
