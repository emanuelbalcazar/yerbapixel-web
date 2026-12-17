import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function PortfolioPage() {
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={pages.portfolio.title}
      description={pages.portfolio.comingSoon}
    />
  );
}
