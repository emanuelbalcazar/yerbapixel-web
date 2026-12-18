'use client';

import dynamic from 'next/dynamic';
import type { MarkdownEditorInnerProps } from '@/components/admin/markdown-editor-inner';

function MarkdownEditorSkeleton() {
  return (
    <div
      className="h-[420px] animate-pulse rounded-md border border-retro-border bg-retro-surface/40"
      aria-hidden
    />
  );
}

/** Carga el editor Markdown sin SSR (el paquete usa APIs del browser). */
export const MarkdownEditor = dynamic(
  () =>
    import('@/components/admin/markdown-editor-inner').then(
      (mod) => mod.MarkdownEditorInner,
    ),
  { ssr: false, loading: () => <MarkdownEditorSkeleton /> },
);

export type MarkdownEditorProps = MarkdownEditorInnerProps;
