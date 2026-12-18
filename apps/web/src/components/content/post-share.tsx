'use client';

import { PixelButton, PixelCluster, useToast } from '@pxlkit/ui-kit';
import es from '@/messages/es.json';

type PostShareProps = {
  url: string;
  title: string;
  summary?: string | null;
};

export function PostShare({ url, title, summary }: PostShareProps) {
  const { toast } = useToast();
  const copy = es.pages.blogPost;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareText = [title, summary?.trim(), url].filter(Boolean).join('\n\n');
  const linkedin = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(shareText)}`;
  const twitter = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(es.toast.savedTitle, copy.shareCopied);
    } catch {
      toast.error(es.toast.errorTitle, copy.shareCopy);
    }
  }

  return (
    <div className="mt-8 flex flex-col gap-2 border-t border-retro-border/60 pt-6">
      <p className="font-pixel text-[10px] uppercase tracking-wide text-retro-muted sm:text-xs">
        {copy.share}
      </p>
      <PixelCluster gap={2}>
        <PixelButton tone="cyan" variant="outline" size="sm" asChild>
          <a href={linkedin} target="_blank" rel="noreferrer">
            {copy.shareLinkedin}
          </a>
        </PixelButton>
        <PixelButton tone="neutral" variant="outline" size="sm" asChild>
          <a href={twitter} target="_blank" rel="noreferrer">
            {copy.shareX}
          </a>
        </PixelButton>
        <PixelButton
          type="button"
          tone="green"
          variant="outline"
          size="sm"
          onClick={() => void onCopy()}
        >
          {copy.shareCopy}
        </PixelButton>
      </PixelCluster>
    </div>
  );
}
