const levelColors: Record<string, string> = {
  info: "text-green",
  warn: "text-amber",
  warning: "text-amber",
  error: "text-red",
  debug: "text-text-dim",
};

export function LogLine({ line }: { line: string }) {
  const lower = line.toLowerCase();
  let colorClass = "text-text";

  for (const [level, color] of Object.entries(levelColors)) {
    if (lower.includes(level)) {
      colorClass = color;
      break;
    }
  }

  return (
    <div className={`font-mono text-xs leading-relaxed ${colorClass} hover:bg-surface-2/50 px-2 -mx-2 rounded`}>
      {line}
    </div>
  );
}
