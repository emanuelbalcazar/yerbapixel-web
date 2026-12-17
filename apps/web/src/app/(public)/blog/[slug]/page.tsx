import { Suspense } from "react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { getMessages } from "@/lib/messages";

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={null}>
      <BlogPostBody params={params} />
    </Suspense>
  );
}

async function BlogPostBody({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const { pages } = getMessages("es");

  return (
    <ComingSoon
      title={`${pages.blogPost.title}: ${slug}`}
      description={pages.blogPost.comingSoon}
    />
  );
}
