import { Award, Circle, CircleCheck, CircleDot } from "lucide-react";
import type { PointState } from "@/lib/grammar/progress";
import { POINT_STATE_LABEL } from "@/lib/grammar/progress";
import { cn } from "@/lib/cn";

const STATE_STYLE: Record<PointState, { Icon: typeof Circle; className: string }> = {
  "not-started": { Icon: Circle, className: "bg-surface-1 text-muted-foreground" },
  learning: { Icon: CircleDot, className: "bg-accent-soft text-foreground" },
  "ready-to-review": { Icon: CircleCheck, className: "bg-progress-soft text-foreground" },
  retained: { Icon: Award, className: "bg-progress-soft text-foreground" },
};

/**
 * A point's learning state. The label is always written out and carries an
 * icon, so the state never depends on colour (spec §2 UX req 4).
 */
export function PointStateBadge({ state, complete = false, className }: { state: PointState; complete?: boolean; className?: string }) {
  const { Icon, className: tone } = STATE_STYLE[state];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[length:var(--text-2xs)] font-semibold",
        tone,
        className,
      )}
    >
      <Icon size={14} aria-hidden="true" className={state === "not-started" ? "" : "text-progress"} />
      {POINT_STATE_LABEL[state]}
      {complete ? <span className="sr-only">, complete</span> : null}
    </span>
  );
}

/** An accessible progress meter: "3 of 14 points complete". */
export function TrackMeter({
  value,
  total,
  label,
  className,
}: {
  value: number;
  total: number;
  label: string;
  className?: string;
}) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className={cn("w-full", className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={value}
        aria-valuetext={`${value} of ${total} complete`}
        className="h-2 w-full overflow-hidden rounded-full bg-surface-2"
      >
        <div
          className="h-full rounded-full bg-progress transition-[width] duration-base ease-standard motion-reduce:transition-none"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-1.5 text-[length:var(--text-2xs)] font-semibold text-muted-foreground tabular-nums">
        {value} of {total} complete
      </p>
    </div>
  );
}
