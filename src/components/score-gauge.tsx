"use client";

const TIER_COLORS = {
  Hot: { stroke: "#EF4444", glow: "rgba(239, 68, 68, 0.25)" },
  Warm: { stroke: "#F59E0B", glow: "rgba(245, 158, 11, 0.25)" },
  Cold: { stroke: "#3B82F6", glow: "rgba(59, 130, 246, 0.25)" },
} as const;

const RADIUS = 80;
const STROKE_WIDTH = 10;
const ARC_DEGREES = 270;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS * (ARC_DEGREES / 360);
const ROTATION = 135;

export function ScoreGauge({
  score,
  tier,
}: {
  score: number;
  tier: "Hot" | "Warm" | "Cold";
}) {
  const offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;
  const colors = TIER_COLORS[tier];
  const size = (RADIUS + STROKE_WIDTH) * 2;
  const center = size / 2;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="drop-shadow-lg"
        >
          <circle
            cx={center}
            cy={center}
            r={RADIUS}
            fill="none"
            stroke="var(--border)"
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE - CIRCUMFERENCE}
            strokeLinecap="round"
            transform={`rotate(${ROTATION} ${center} ${center})`}
          />
          <circle
            cx={center}
            cy={center}
            r={RADIUS}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeLinecap="round"
            transform={`rotate(${ROTATION} ${center} ${center})`}
            className="animate-gauge-fill"
            style={
              {
                "--gauge-circumference": CIRCUMFERENCE,
                "--gauge-offset": offset,
                strokeDashoffset: CIRCUMFERENCE,
                filter: `drop-shadow(0 0 8px ${colors.glow})`,
              } as React.CSSProperties
            }
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-5xl font-bold tabular-nums tracking-tight"
            style={{ color: colors.stroke }}
          >
            {score}
          </span>
          <span className="text-xs text-text-muted font-mono -mt-1">
            / 100
          </span>
        </div>
      </div>
      <span
        className="inline-flex items-center rounded-full px-4 py-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase font-mono"
        style={{
          color: colors.stroke,
          backgroundColor: colors.glow,
          border: `1px solid ${colors.stroke}22`,
        }}
      >
        {tier}
      </span>
    </div>
  );
}
