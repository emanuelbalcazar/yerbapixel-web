import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function AdminGamesPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.admin.title} · Juegos`}
      description={pages.admin.comingSoon}
    />
  );
}
