'use client';

import MDEditor, { commands } from '@uiw/react-md-editor/nohighlight';
import { MarkdownRenderer } from '@/components/content/markdown-renderer';

export type MarkdownEditorInnerProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

const TOOLBAR = [
  commands.bold,
  commands.italic,
  commands.strikethrough,
  commands.hr,
  commands.title,
  commands.divider,
  commands.quote,
  commands.code,
  commands.codeBlock,
  commands.unorderedListCommand,
  commands.orderedListCommand,
  commands.checkedListCommand,
  commands.divider,
  commands.link,
  commands.image,
  commands.table,
];

const VIEW_TOGGLE = [
  commands.codeEdit,
  commands.codeLive,
  commands.codePreview,
  commands.fullscreen,
];

/** Editor Markdown (solo cliente): toolbar + preview con el renderer del blog. */
export function MarkdownEditorInner({
  value,
  onChange,
  disabled,
  placeholder,
}: MarkdownEditorInnerProps) {
  return (
    <div className="markdown-editor" data-color-mode="dark">
      <MDEditor
        value={value}
        onChange={(next) => onChange(next ?? '')}
        height={420}
        preview="live"
        visibleDragbar
        commands={TOOLBAR}
        extraCommands={VIEW_TOGGLE}
        textareaProps={{
          disabled,
          placeholder,
        }}
        components={{
          preview: (source) =>
            source.trim() ? (
              <MarkdownRenderer content={source} />
            ) : (
              <p className="font-mono text-xs text-retro-muted">Vista previa</p>
            ),
        }}
      />
    </div>
  );
}
