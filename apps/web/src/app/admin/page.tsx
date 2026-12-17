import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function AdminHomePage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon title={pages.admin.title} description={pages.admin.comingSoon} />
  );
}
