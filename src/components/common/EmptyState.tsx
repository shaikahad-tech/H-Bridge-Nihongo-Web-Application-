import { cn } from "@/lib/cn";

/**
 * Empty states are an opportunity, not an error — the icon rides in a coloured
 * circle and the copy points at what to do next.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("sticker flex flex-col items-center px-6 py-14 text-center", className)}>
      {icon ? (
        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface-1 text-foreground">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-[length:var(--text-lg)] font-semibold">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-sm text-[length:var(--text-sm)] text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
