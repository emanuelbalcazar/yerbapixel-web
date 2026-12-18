import { Suspense } from 'react';
import { PortfolioView } from '@/components/portfolio/portfolio-view';
import { PageLoader } from '@/components/shared/page-loader';
import { ApiError, getExperience } from '@/lib/api';
import type { ExperienceItem } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';

export default function PortfolioPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <PortfolioBody />
    </Suspense>
  );
}

async function loadExperience(): Promise<ExperienceItem[]> {
  try {
    return await getExperience();
  } catch (error) {
    if (error instanceof ApiError) {
      return [];
    }
    return [];
  }
}

async function PortfolioBody() {
  const { pages } = getMessages('es');
  const copy = pages.portfolio;
  const items = await loadExperience();

  return (
    <PortfolioView
      copy={{
        eyebrow: copy.eyebrow,
        name: copy.name,
        location: copy.location,
        bio: copy.bio,
        avatarAlt: copy.avatarAlt,
        timelineHeading: copy.timelineHeading,
        skillsHeading: copy.skillsHeading,
        linksHeading: copy.linksHeading,
        emptyTimeline: copy.emptyTimeline,
        emptySkills: copy.emptySkills,
        levelLabel: copy.levelLabel,
        links: copy.links,
      }}
      items={items}
    />
  );
}
