import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function AdminBlogPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.admin.title} · Blog`}
      description={pages.admin.comingSoon}
    />
  );
}
