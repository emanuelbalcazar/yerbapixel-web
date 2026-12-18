import { AboutStudio } from '@/components/home/about-studio';
import { FeaturedGames } from '@/components/home/featured-games';
import { HeroBanner } from '@/components/home/hero-banner';
import { HomeCta } from '@/components/home/home-cta';
import { LatestPosts } from '@/components/home/latest-posts';
import type { Game, HomeSettingValue, Post } from '@/lib/api-types';
import type { Messages } from '@/lib/messages';

type SectionBuilderProps = {
  messages: Messages;
  home?: HomeSettingValue;
  games: Game[];
  posts: Post[];
};

export function SectionBuilder({
  messages,
  home,
  games,
  posts,
}: SectionBuilderProps) {
  const sections = home?.sections ?? [
    'hero',
    'about',
    'featuredGames',
    'latestPosts',
    'cta',
  ];
  const hero = home?.hero;
  const cta = home?.cta;
  const featuredSlugs = home?.featuredGameSlugs;
  const postsLimit = home?.latestPostsLimit ?? 3;

  const featuredGames = featuredSlugs?.length
    ? games.filter((game) => featuredSlugs.includes(game.slug))
    : games.slice(0, 3);

  const latestPosts = posts.slice(0, postsLimit);

  return (
    <>
      {sections.map((section) => {
        switch (section) {
          case 'hero':
            return (
              <HeroBanner
                key={section}
                eyebrow={hero?.eyebrow?.trim() || messages.home.heroEyebrow}
                title={hero?.title?.trim() || messages.home.heroTitle}
                subtitle={
                  hero?.subtitle?.trim() || messages.home.heroSubtitle
                }
                ctaLabel={hero?.ctaLabel?.trim() || messages.home.heroCta}
                ctaHref={hero?.ctaHref?.trim() || '/juegos'}
                secondaryCtaLabel={
                  hero?.secondaryCtaLabel?.trim() ||
                  messages.home.heroSecondaryCta
                }
                secondaryCtaHref={
                  hero?.secondaryCtaHref?.trim() || '/blog'
                }
                meta={
                  hero?.meta?.length ? hero.meta : messages.home.heroMeta
                }
                imageUrl={hero?.imageUrl}
              />
            );
          case 'about':
            return (
              <AboutStudio
                key={section}
                eyebrow={messages.home.aboutEyebrow}
                title={messages.home.aboutTitle}
                intro={messages.home.aboutIntro}
                items={messages.home.aboutItems}
              />
            );
          case 'featuredGames':
            return (
              <FeaturedGames
                key={section}
                eyebrow={messages.home.featuredEyebrow}
                title={messages.home.featuredTitle}
                description={messages.home.featuredDescription}
                emptyLabel={messages.home.featuredEmpty}
                games={featuredGames}
              />
            );
          case 'latestPosts':
            return (
              <LatestPosts
                key={section}
                eyebrow={messages.home.postsEyebrow}
                title={messages.home.postsTitle}
                description={messages.home.postsDescription}
                emptyLabel={messages.home.postsEmpty}
                ctaLabel={messages.home.postsCta}
                posts={latestPosts}
              />
            );
          case 'cta':
            return (
              <HomeCta
                key={section}
                eyebrow={cta?.eyebrow?.trim() || messages.home.ctaEyebrow}
                title={cta?.title?.trim() || messages.home.ctaTitle}
                subtitle={cta?.subtitle?.trim() || messages.home.ctaSubtitle}
                primaryLabel={
                  cta?.primaryLabel?.trim() || messages.home.ctaPrimary
                }
                primaryHref={cta?.primaryHref?.trim() || '/juegos'}
                secondaryLabel={
                  cta?.secondaryLabel?.trim() || messages.home.ctaSecondary
                }
                secondaryHref={cta?.secondaryHref?.trim() || '/portfolio'}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
