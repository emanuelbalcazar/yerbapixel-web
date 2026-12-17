import { Suspense } from "react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function GameDetailPage({
  params,
}: PageProps<"/juegos/[slug]">) {
  return (
    <Suspense fallback={null}>
      <GameDetailBody params={params} />
    </Suspense>
  );
}

async function GameDetailBody({
  params,
}: {
  params: PageProps<"/juegos/[slug]">["params"];
}) {
  const { slug } = await params;
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.gameDetail.title}: ${slug}`}
      description={pages.gameDetail.comingSoon}
    />
  );
}
