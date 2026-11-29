import { cn } from "@/lib/cn";

/**
 * Elevation, not decoration.
 *
 * A card is a white surface with a hairline border and a generous radius. It
 * carries no shadow at rest — depth reads from tone, so a card on the
 * canvas-gray band already looks lifted. `interactive` adds a soft diffuse
 * shadow on hover; nothing rotates, nothing overshoots.
 *
 * The `shadow` prop is retained for API compatibility with existing callers.
 * In this system every value except "none"resolves to the same quiet surface.
 */
type Shadow = "default" | "pink" | "violet" | "amber" | "mint" | "none";

export function Card({
  className,
  children,
  as: Tag = "div",
  interactive = false,
  shadow = "default",
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
  interactive?: boolean;
  shadow?: Shadow;
}) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-border bg-card p-6",
        shadow === "none" && "border-transparent",
        interactive &&
          "cursor-pointer transition-shadow duration-base ease-standard hover:shadow-md",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({
  title,
  eyebrow,
  action,
}: {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? <div className="eyebrow mb-1.5">{eyebrow}</div> : null}
        <h3 className="truncate font-display text-[length:var(--text-lg)] font-semibold tracking-display">
          {title}
        </h3>
      </div>
      {action}
    </div>
  );
}

/**
 * A small circular icon chip. In the Apple system it sits inline at the top of
 * the card rather than straddling the border, and carries a quiet fill.
 */
export function CardIcon({
  children,
  tone = "accent",
  className,
}: {
  children: React.ReactNode;
  tone?: "accent" | "secondary" | "tertiary" | "quaternary";
  className?: string;
}) {
  const bg = {
    accent: "bg-accent text-accent-foreground",
    secondary: "bg-surface-2 text-foreground",
    tertiary: "bg-surface-1 text-foreground",
    quaternary: "bg-surface-2 text-muted-foreground",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full",
        bg,
        className,
      )}
    >
      {children}
    </span>
  );
}
