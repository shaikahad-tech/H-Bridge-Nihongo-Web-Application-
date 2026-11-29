import { cn } from "@/lib/cn";
import type { JlptLevel } from "@/lib/types";

type Tone = "neutral" | "accent" | "secondary" | "tertiary" | "quaternary" | "sky" | "ember";

/**
 * Quiet pill badge — soft fill, no border, sentence-height text. Colour never
 * carries meaning alone; the label is always present alongside it.
 */
export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
}) {
  const tones: Record<Tone, string> = {
    neutral: "bg-surface-1 text-muted-foreground",
    accent: "bg-accent-soft text-link",
    secondary: "bg-surface-2 text-foreground",
    tertiary: "bg-surface-1 text-foreground",
    quaternary: "bg-surface-2 text-muted-foreground",
    sky: "bg-sky text-foreground",
    ember: "bg-warning-soft text-warning",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5",
        "text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * JLPT level chip. Levels map onto the design system's product finish swatches
 * — muted surfaces with a readable ink, so levels stay scannable without
 * competing with the electric-blue action colour.
 */
const JLPT_STYLE: Record<JlptLevel, string> = {
  N5: "bg-n5 text-n5-ink",
  N4: "bg-n4 text-n4-ink",
  N3: "bg-n3 text-n3-ink",
  N2: "bg-n2 text-n2-ink",
  N1: "bg-n1 text-n1-ink",
};

export function JlptBadge({
  level,
  className,
}: {
  level: JlptLevel | null | undefined;
  className?: string;
}) {
  if (!level) return null;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5",
        "text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide",
        JLPT_STYLE[level],
        className,
      )}
    >
      {level}
    </span>
  );
}
