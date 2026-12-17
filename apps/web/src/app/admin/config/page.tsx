import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function AdminConfigPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.admin.title} · Config`}
      description={pages.admin.comingSoon}
    />
  );
}
