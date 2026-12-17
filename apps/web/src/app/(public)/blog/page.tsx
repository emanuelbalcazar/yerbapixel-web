import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function BlogPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon title={pages.blog.title} description={pages.blog.comingSoon} />
  );
}
