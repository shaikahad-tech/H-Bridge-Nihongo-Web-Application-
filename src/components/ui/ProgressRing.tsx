import { cn } from "@/lib/cn";

/** Calm circular progress used for mastery, streak, and goal completion. */
export function ProgressRing({
  value,
  size = 56,
  stroke = 5,
  color = "var(--color-accent)",
  track = "var(--color-line)",
  label,
  className,
}: {
  value: number; // 0..1
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  label?: React.ReactNode;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(1, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped);
  return (
    <div
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={typeof label === "string" ? label : `${Math.round(clamped * 100)}%`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset var(--duration-slow) var(--ease-standard)" }}
        />
      </svg>
      {label ? (
        <span className="absolute text-[length:var(--text-sm)] font-semibold tabular-nums">
          {label}
        </span>
      ) : null}
    </div>
  );
}
