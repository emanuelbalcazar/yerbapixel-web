import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function LoginPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon title={pages.login.title} description={pages.login.comingSoon} />
  );
}
