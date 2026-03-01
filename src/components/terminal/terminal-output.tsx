"use client";

import { useEffect, useRef } from "react";

export function TerminalOutput({ content }: { content: string }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [content]);

  return (
    <pre
      ref={ref}
      className="bg-[#0d0d14] border border-border rounded-xl p-4 font-mono text-xs leading-relaxed text-green overflow-auto flex-1 min-h-[400px] max-h-[calc(100vh-280px)] whitespace-pre-wrap break-all"
    >
      {content || (
        <span className="text-text-dim">
          Select a tmux pane to start streaming...
        </span>
      )}
    </pre>
  );
}
