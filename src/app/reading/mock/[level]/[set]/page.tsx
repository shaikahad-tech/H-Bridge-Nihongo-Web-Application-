import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getReadingDashboard, parseLevel } from "@/lib/reading/queries";
import { FORMAT_INFO, formatsFor, mockMinutes, STANDARDS } from "@/lib/reading/standards";
import { SetupNotice } from "@/components/common/SetupNotice";
import { StartMock } from "@/components/reading/StartMock";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mock reading section" };

export default async function MockStartPage({ params }: { params: Promise<{ level: string; set: string }> }) {
  const routeParams = await params;
  const level = parseLevel(routeParams.level);
  const set = Number(routeParams.set);
  if (!level || !Number.isInteger(set) || set < 1) notFound();
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const { data, ok } = await safeQuery(() => getReadingDashboard(userId, level), null);
  if (!ok || !data) return <SetupNotice />;
  const summary = data.mocks.find((m) => m.set === set);
  if (!summary) notFound();
  const startable = summary.availability === "scored" || summary.availability === "preview";

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-[length:var(--text-sm)]">
        <Link href={`/reading?level=${level}`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
          ← Reading · {level}
        </Link>
      </nav>
      <h1 className="font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">
        {level} mock reading section {set}
      </h1>
      <p className="mt-2 text-[length:var(--text-base)] text-muted-foreground">
        The reading part of the {level} test: {mockMinutes(level)} minutes, the real mix of formats, answers checked when you hand in. Your answers save as you go, so you
        can come back to an unfinished section.
      </p>
      <h2 className="mt-6 mb-2 text-[length:var(--text-base)] font-semibold">What&apos;s in it</h2>
      <ul className="mb-6 grid gap-1.5 text-[length:var(--text-sm)]">
        {formatsFor(level).map((f) => {
          const s = STANDARDS[level][f]!;
          return (
            <li key={f}>
              <span lang="ja" className="jp font-semibold">{FORMAT_INFO[f].ja}</span> {FORMAT_INFO[f].en} — {s.mock.passages} {s.mock.passages === 1 ? "text" : "texts"} ×{" "}
              {s.mock.questionsEach} {s.mock.questionsEach === 1 ? "question" : "questions"}
            </li>
          );
        })}
      </ul>
      {summary.read ? (
        <p className="mb-4 rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)]">
          You have already read {summary.read} of these {summary.passages} passages, so your score may run higher than on an unseen paper.
        </p>
      ) : null}
      {summary.availability === "preview" ? (
        <p className="mb-4 rounded-lg border border-border bg-warning-soft px-4 py-3 text-[length:var(--text-sm)]">
          Preview: some passages are unreviewed drafts (READING_PREVIEW_DRAFTS is on). This mock is marked preview and is not a scored result.
        </p>
      ) : null}
      {summary.inProgressId ? (
        <Link href={`/reading/mock/run/${summary.inProgressId}`} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent-hover">
          Continue your unfinished section
        </Link>
      ) : startable ? (
        <StartMock level={level} set={set} />
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)]">
          {summary.availability === "incomplete"
            ? "This section is not complete yet."
            : `This section opens once an editor has signed off all ${summary.passages} passages (${summary.reviewed} so far). You can practise each passage from the library meanwhile.`}
        </p>
      )}
    </div>
  );
}
