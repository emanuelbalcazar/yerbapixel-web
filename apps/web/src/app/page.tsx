import { Suspense } from 'react';
import { SectionBuilder } from '@/components/home/section-builder';
import { PageLoader } from '@/components/shared/page-loader';
import { loadHomePageData } from '@/lib/home-data';
import { getMessages } from '@/lib/messages';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <HomeBody />
    </Suspense>
  );
}

async function HomeBody() {
  const messages = getMessages('es');
  const { home, games, posts } = await loadHomePageData('es');

  return (
    <div className={styles.page}>
      <SectionBuilder
        messages={messages}
        home={home}
        games={games}
        posts={posts}
      />
    </div>
  );
}
