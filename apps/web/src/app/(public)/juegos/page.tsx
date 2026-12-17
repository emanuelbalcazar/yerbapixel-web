import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function GamesPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon title={pages.games.title} description={pages.games.comingSoon} />
  );
}
