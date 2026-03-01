"use client";

export function MarkdownRenderer({ content }: { content: string }) {
  // Simple markdown-to-HTML: headers, bold, code blocks, lists, links
  const html = content
    // Code blocks (fenced)
    .replace(
      /```(\w*)\n([\s\S]*?)```/g,
      '<pre class="bg-surface-3 border border-border rounded-lg p-3 my-3 overflow-x-auto"><code class="text-xs font-mono text-green">$2</code></pre>'
    )
    // Inline code
    .replace(
      /`([^`]+)`/g,
      '<code class="bg-surface-3 px-1.5 py-0.5 rounded text-xs font-mono text-accent">$1</code>'
    )
    // Headers
    .replace(
      /^### (.+)$/gm,
      '<h3 class="text-sm font-semibold mt-4 mb-2">$1</h3>'
    )
    .replace(
      /^## (.+)$/gm,
      '<h2 class="text-base font-semibold mt-5 mb-2 text-accent">$1</h2>'
    )
    .replace(
      /^# (.+)$/gm,
      '<h1 class="text-lg font-bold mt-6 mb-3">$1</h1>'
    )
    // Bold
    .replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="font-semibold text-text">$1</strong>'
    )
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Unordered lists
    .replace(
      /^[-*] (.+)$/gm,
      '<li class="text-sm ml-4 list-disc text-text-dim leading-relaxed">$1</li>'
    )
    // Links
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="text-accent hover:underline" target="_blank" rel="noopener">$1</a>'
    )
    // Horizontal rules
    .replace(
      /^---$/gm,
      '<hr class="border-border my-4" />'
    )
    // Paragraphs (lines not already wrapped)
    .replace(
      /^(?!<[hlupai]|<code|<pre|<strong|<em|<hr)(.+)$/gm,
      '<p class="text-sm text-text leading-relaxed mb-2">$1</p>'
    );

  return (
    <div
      className="prose-dark"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
