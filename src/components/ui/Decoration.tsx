import { cn } from "@/lib/cn";

/**
 * Decoration kit — deliberately quiet.
 *
 * The Apple system carries no ornament: rhythm comes from alternating surface
 * bands and generous whitespace, not from shapes scattered behind content.
 * These components are kept so existing callers continue to compile, but they
 * now render either nothing or a near-invisible neutral wash.
 *
 * Everything here is purely visual and therefore `aria-hidden`.
 */

type Tone = "accent" | "secondary" | "tertiary" | "quaternary" | "muted";

const fills: Record<Tone, string> = {
  accent: "var(--color-accent-soft)",
  secondary: "var(--surface-1)",
  tertiary: "var(--surface-1)",
  quaternary: "var(--surface-2)",
  muted: "var(--color-muted)",
};

/** A soft radial wash. Used sparingly behind hero imagery. */
export function Blob({
  tone = "tertiary",
  className,
  size = 320,
}: {
  tone?: Tone;
  className?: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        background: `radial-gradient(circle, ${fills[tone]} 0%, transparent 70%)`,
        width: size,
        height: size,
      }}
    />
  );
}

/** Was a hand-drawn underline; now a restrained hairline rule. */
export function Squiggle({
  className,
  width = 180,
}: {
  tone?: Tone;
  className?: string;
  width?: number;
}) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none block border-t border-border", className)}
      style={{ width }}
    />
  );
}

/** Intentionally renders nothing — the system has no confetti. */
export function Confetti(_: { className?: string }) {
  return null;
}

/** A very faint dotted field. */
export function DotField({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pattern-dots pointer-events-none absolute opacity-40", className)}
    />
  );
}

/** Section divider — a single hairline rule, edge to edge. */
export function DashRule({ className }: { tone?: Tone; className?: string }) {
  return <hr aria-hidden className={cn("border-0 border-t border-border", className)} />;
}
