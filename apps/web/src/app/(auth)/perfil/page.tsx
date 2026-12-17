import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function ProfilePage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={pages.profile.title}
      description={pages.profile.comingSoon}
    />
  );
}
