import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { plainOf } from "@/lib/reading/annotate";
import { getMockResult } from "@/lib/reading/queries";
import { FORMAT_INFO } from "@/lib/reading/standards";
import { clock } from "@/lib/reading/timer";
import { SetupNotice } from "@/components/common/SetupNotice";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mock section results" };

const TIMER_TEXT = { paced: "exam pace", extended: "extended time (+50%)", untimed: "no time limit" } as const;

export default async function MockResultPage({ params }: { params: Promise<{ id: string }> }) {
  const routeParams = await params;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  if (!userId) notFound();
  const { data: r, ok } = await safeQuery(() => getMockResult(routeParams.id, userId), null);
  if (!ok) return <SetupNotice />;
  if (!r) notFound();
  const pct = r.total ? Math.round((100 * r.correct) / r.total) : 0;

  return (
    <div className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-[length:var(--text-sm)]">
        <Link href={`/reading?level=${r.level}`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
          ← Reading · {r.level}
        </Link>
      </nav>
      <p className="eyebrow mb-1">
        {r.level} mock reading section {r.set}
        {r.preview ? " · preview (unreviewed drafts, not a scored result)" : ""}
      </p>
      <h1 className="font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">
        {r.correct} of {r.total} correct ({pct}%)
      </h1>
      <p className="mt-2 text-[length:var(--text-base)] text-muted-foreground">
        Time {clock(r.elapsedSec)} of {clock(r.timeLimitSec)} at {TIMER_TEXT[r.timerMode]}.
        {r.overTime ? " You went over the time limit — the score counts, and the extra time is noted." : ""}
      </p>

      <h2 className="mb-2 mt-8 font-display text-[length:var(--text-lg)] font-semibold">By format</h2>
      <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="Score by format" tabIndex={0}>
        <table className="w-full min-w-[28rem] border-collapse text-left text-[length:var(--text-sm)]">
          <thead className="bg-surface-1">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Format</th>
              <th scope="col" className="px-4 py-2 font-semibold">Correct</th>
            </tr>
          </thead>
          <tbody>
            {r.byFormat.map((f) => (
              <tr key={f.format} className="border-t border-border">
                <th scope="row" className="px-4 py-2 font-semibold">
                  <span lang="ja" className="jp">{FORMAT_INFO[f.format].ja}</span> <span className="font-normal text-muted-foreground">{FORMAT_INFO[f.format].en}</span>
                </th>
                <td className="px-4 py-2 tabular-nums">
                  {f.correct} of {f.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-2 mt-8 font-display text-[length:var(--text-lg)] font-semibold">Review each passage</h2>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">See every option&apos;s feedback and the sentence that proves each answer.</p>
      <ol className="grid gap-2">
        {r.passages.map((p, i) => (
          <li key={p.attemptId}>
            <Link
              href={`/reading/${p.slug}?attempt=${p.attemptId}`}
              className="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-4 py-3 hover:bg-surface-1"
            >
              <span>
                <span className="mr-2 tabular-nums text-muted-foreground">{i + 1}.</span>
                <span lang="ja" className="jp font-semibold">
                  {FORMAT_INFO[p.format].ja} · {plainOf(p.titleJa)}
                </span>
              </span>
              <span className="text-[length:var(--text-sm)] tabular-nums">
                {p.correct} of {p.total} · {clock(p.seconds)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <Link href={`/reading?level=${r.level}`} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent-hover">
          Back to Reading
        </Link>
      </div>
    </div>
  );
}
