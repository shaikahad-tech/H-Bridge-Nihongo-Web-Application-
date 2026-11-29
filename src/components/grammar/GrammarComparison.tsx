import Link from "next/link";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import type { RelatedPointView } from "@/lib/grammar/queries";
import { JlptBadge } from "@/components/ui/Badge";
import { JpText } from "./JpText";

/**
 * Contrast cards (spec §2 learning req 3): the two patterns side by side and
 * the editorial note on how they differ — not just a related-links list.
 */
export function GrammarComparison({
  point,
  contrasts,
}: {
  point: { title: string; summary: string };
  contrasts: RelatedPointView[];
}) {
  if (!contrasts.length) return null;
  return (
    <section aria-labelledby="contrast-heading" className="grid gap-3">
      <h2 id="contrast-heading" className="font-display text-[length:var(--text-lg)] font-semibold">
        Don&apos;t mix it up
      </h2>
      {contrasts.map((c) => (
        <article key={c.slug} className="rounded-lg border border-border bg-card p-5">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-start">
            <div>
              <p className="eyebrow mb-1">This point</p>
              <p lang="ja" className="jp text-[length:var(--text-lg)] font-semibold">
                {point.title}
              </p>
              <p className="mt-1 text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{point.summary}</p>
            </div>
            <ArrowLeftRight aria-hidden="true" size={18} className="hidden text-muted-foreground sm:mt-7 sm:block" />
            <div>
              <p className="eyebrow mb-1">Compare with</p>
              <Link href={`/grammar/${encodeURIComponent(c.slug)}`} className="group inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <span lang="ja" className="jp text-[length:var(--text-lg)] font-semibold">
                  {c.title}
                </span>
                <JlptBadge level={c.jlpt} />
              </Link>
              <p className="mt-1 text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{c.summary}</p>
            </div>
          </div>
          {c.note ? (
            <p className="mt-4 border-t border-border pt-3 text-[length:var(--text-sm)] leading-relaxed text-foreground">
              <span className="font-semibold">The difference: </span>
              <JpText text={c.note} />
            </p>
          ) : null}
        </article>
      ))}
    </section>
  );
}

/** Prerequisite links — "learn first" and "builds on this". */
export function GrammarLinks({ title, items, empty }: { title: string; items: RelatedPointView[]; empty?: string }) {
  if (!items.length && !empty) return null;
  return (
    <div>
      <h3 className="mb-2 text-[length:var(--text-sm)] font-semibold">{title}</h3>
      {items.length ? (
        <ul className="grid gap-2">
          {items.map((r) => (
            <li key={`${r.kind}-${r.slug}`}>
              <Link
                href={`/grammar/${encodeURIComponent(r.slug)}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 hover:bg-surface-1"
              >
                <span className="min-w-0">
                  <span lang="ja" className="jp block truncate text-[length:var(--text-sm)] font-semibold">
                    {r.title}
                  </span>
                  {r.note ? <JpText as="span" text={r.note} className="mt-0.5 block text-[length:var(--text-xs)] text-muted-foreground" /> : null}
                </span>
                <ArrowRight size={15} aria-hidden="true" className="shrink-0 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[length:var(--text-sm)] text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}
