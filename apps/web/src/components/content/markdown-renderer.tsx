import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type MarkdownRendererProps = {
  content: string;
};

/** Renderiza el cuerpo Markdown de un post. */
export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="font-mono text-sm leading-relaxed text-retro-text sm:text-base [&_a]:text-retro-cyan [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-retro-border [&_blockquote]:pl-4 [&_blockquote]:text-retro-muted [&_code]:rounded-sm [&_code]:bg-retro-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-retro-green [&_h1]:mb-4 [&_h1]:font-pixel [&_h1]:text-base [&_h1]:sm:text-lg [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-pixel [&_h2]:text-sm [&_h2]:sm:text-base [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-pixel [&_h3]:text-xs [&_h3]:sm:text-sm [&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-4 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:border [&_pre]:border-retro-border [&_pre]:bg-retro-surface [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
