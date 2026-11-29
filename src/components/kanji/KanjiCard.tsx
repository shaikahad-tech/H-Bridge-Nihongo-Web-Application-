import Link from "next/link";
import type { KanjiSummary } from "@/lib/types";
import { JlptBadge } from "@/components/ui/Badge";

export function KanjiCard({ kanji }: { kanji: KanjiSummary }) {
  const reading = kanji.primaryKun ?? kanji.primaryOn;
  return (
    <Link
      href={`/kanji/${encodeURIComponent(kanji.literal)}`}
      className="group flex flex-col rounded-lg border border-border bg-card p-4 shadow-sm"
    >
      <div className="flex items-start justify-between gap-1">
        <span lang="ja" className="jp-display text-[length:var(--text-2xl)] leading-none">
          {kanji.literal}
        </span>
        <JlptBadge level={kanji.jlpt} />
      </div>
      <div className="mt-3 min-w-0">
        <div className="truncate text-[length:var(--text-sm)] font-semibold">
          {kanji.meanings.slice(0, 2).join(", ")}
        </div>
        {reading ? (
          <div
            lang="ja"
            className="jp mt-0.5 truncate text-[length:var(--text-xs)] text-muted-foreground"
          >
            {reading}
          </div>
        ) : null}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="h-2.5 flex-1 overflow-hidden rounded-full border border-border bg-muted">
          <span
            className="block h-full bg-accent"
            style={{ width: `${Math.round((kanji.mastery ?? 0) * 100)}%` }}
          />
        </span>
        <span className="text-[length:var(--text-2xs)] font-semibold text-muted-foreground">
          {kanji.strokeCount}画
        </span>
      </div>
    </Link>
  );
}
