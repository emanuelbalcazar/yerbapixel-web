import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function AdminStatsPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.admin.title} · Stats`}
      description={pages.admin.comingSoon}
    />
  );
}
