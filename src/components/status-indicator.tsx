type Status = "online" | "degraded" | "offline";

const statusColors: Record<Status, string> = {
  online: "bg-green shadow-[0_0_8px_var(--color-green-glow)]",
  degraded: "bg-amber shadow-[0_0_8px_var(--color-amber-glow)]",
  offline: "bg-red",
};

export function StatusIndicator({
  status,
  size = "sm",
}: {
  status: Status;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "md" ? "w-3 h-3" : "w-2 h-2";
  return (
    <span
      className={`inline-block rounded-full ${sizeClass} ${statusColors[status]}`}
    />
  );
}
