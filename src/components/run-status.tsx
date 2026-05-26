"use client";

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; animate: boolean }
> = {
  QUEUED: {
    label: "Queued",
    color: "var(--text-muted)",
    animate: true,
  },
  EXECUTING: {
    label: "Analyzing",
    color: "var(--accent)",
    animate: true,
  },
  REATTEMPTING: {
    label: "Retrying",
    color: "var(--tier-warm)",
    animate: true,
  },
  COMPLETED: {
    label: "Complete",
    color: "var(--success)",
    animate: false,
  },
  FAILED: {
    label: "Failed",
    color: "var(--error)",
    animate: false,
  },
  CANCELED: {
    label: "Canceled",
    color: "var(--text-muted)",
    animate: false,
  },
};

export function RunStatus({ status }: { status: string }) {
  const config = STATUS_CONFIG[status] ?? {
    label: status,
    color: "var(--text-muted)",
    animate: true,
  };

  return (
    <div className="flex flex-col items-center gap-6 py-16">
      <div className="relative">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-transparent"
          style={{
            borderRightColor: config.animate ? config.color : "transparent",
            borderBottomColor: config.animate ? config.color : "transparent",
            borderLeftColor: config.animate ? config.color : "transparent",
            borderTopColor: "transparent",
            animation: config.animate ? "spin-slow 3s linear infinite" : "none",
          }}
        />
        <div
          className={`absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 ${config.animate ? "animate-pulse-dot" : ""}`}
          style={{ backgroundColor: config.color }}
        />
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <span
          className="text-sm font-medium tracking-wide font-mono uppercase"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
        {config.animate && (
          <span className="text-xs text-text-muted">
            Usually 10–30 seconds
          </span>
        )}
      </div>
    </div>
  );
}
