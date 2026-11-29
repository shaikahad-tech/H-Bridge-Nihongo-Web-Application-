import { Skeleton } from "@/components/ui/Skeleton";

/** Shown while grammar pages load — never a blank study screen (spec §2 UX req 7). */
export default function GrammarLoading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto grid max-w-3xl gap-4">
      <span className="sr-only">Loading grammar…</span>
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-32 w-full" />
      <div className="grid gap-3 sm:grid-cols-2">
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-36 w-full" />
      </div>
    </div>
  );
}
