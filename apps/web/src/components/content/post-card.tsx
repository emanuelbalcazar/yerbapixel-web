import Image from "next/image";
import { PixelCard } from "@pxlkit/ui-kit";
import type { Post } from "@/lib/api-types";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const date = new Date(post.publishedAt).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <PixelCard
      href={`/blog/${post.slug}`}
      interactive
      className="h-full"
      media={
        <div className="relative aspect-[16/9] bg-retro-bg">
          <Image
            src={post.coverUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      }
      title={post.title}
      description={post.summary}
      descriptionLines={3}
    >
      <p className="text-xs text-retro-muted">{date}</p>
    </PixelCard>
  );
}
