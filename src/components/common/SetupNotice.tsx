import { Database } from "lucide-react";

/** Shown when published learning content cannot be loaded. */
export function SetupNotice() {
  return (
    <div className="surface mx-auto max-w-xl p-8 text-center">
      <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Database size={22} />
      </div>
      <h2 className="text-[length:var(--text-lg)] font-semibold">Learning content is unavailable</h2>
      <p className="mx-auto mt-2 max-w-md text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">
        Please refresh this page in a moment. If the problem continues, contact support.
      </p>
    </div>
  );
}
