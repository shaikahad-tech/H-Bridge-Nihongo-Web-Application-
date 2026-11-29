import { cn } from "@/lib/cn";

/** Loading placeholder — a quiet canvas-tone block with a slow shimmer. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-4 w-full animate-pulse rounded-md bg-surface-1 motion-reduce:animate-none",
        className,
      )}
      aria-hidden
    />
  );
}
