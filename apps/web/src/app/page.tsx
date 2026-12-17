import { SectionBuilder } from "@/components/home/section-builder";
import { loadHomePageData } from "@/lib/home-data";
import { getMessages } from "@/lib/messages";
import styles from "./page.module.css";

export default async function HomePage() {
  const messages = getMessages("es");
  const { home, games, posts } = await loadHomePageData("es");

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
