import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getTrackPractice } from "@/lib/grammar/queries";
import { SetupNotice } from "@/components/common/SetupNotice";
import { GrammarBanner } from "@/components/grammar/GrammarBanner";
import { GrammarPractice } from "@/components/grammar/GrammarPractice";
import { DiagnosticResult } from "@/components/grammar/GrammarTrack";

interface Params {
  params: Promise<{ track: string; lesson: string }>;
}

async function load(p: Awaited<Params["params"]>) {
  return safeQuery(async () => getTrackPractice(await getCurrentFirebaseUid(), decodeURIComponent(p.track), decodeURIComponent(p.lesson)), null);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { data } = await load(await params);
  return { title: data ? `${data.lesson.title} · ${data.track.title}` : "Grammar practice" };
}

/** A track's final mixed review, the N5 mixed application, or the exit diagnostic. */
export default async function TrackPracticeRoute({ params }: Params) {
  const { data, ok } = await load(await params);
  if (!ok) return <SetupNotice />;
  if (!data) notFound();
  const back = `/grammar/tracks/${encodeURIComponent(data.track.slug)}`;
  return (
    <div className="mx-auto max-w-2xl">
      <nav aria-label="Breadcrumb" className="mb-5">
        <Link href={back} className="inline-flex min-h-11 items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft size={15} aria-hidden="true" /> {data.track.title}
        </Link>
      </nav>
      <header className="mb-6">
        <h1 className="font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">{data.lesson.title}</h1>
        {data.lesson.objective ? <p className="mt-2 text-[length:var(--text-base)] leading-relaxed text-muted-foreground">{data.lesson.objective}</p> : null}
        {data.lesson.kind === "DIAGNOSTIC" ? (
          <p className="mt-2 text-[length:var(--text-sm)]">
            Pass mark: {data.passPercent}% overall, with every critical contrast (は/が, に/で, ある/いる, てもいい/てはいけない) answered correctly. Your latest answer to each question counts.
          </p>
        ) : null}
        {data.diagnostic && data.diagnostic.attempted ? <DiagnosticResult summary={data.diagnostic} /> : null}
      </header>
      {!data.track.available ? (
        <GrammarBanner banner="draft" preview={data.preview} subject="track" />
      ) : data.items.length ? (
        <GrammarPractice
          items={data.items}
          context={data.context}
          heading={data.lesson.kind === "DIAGNOSTIC" ? "Exit check" : data.lesson.kind === "PRACTICE" ? "Mixed practice" : "Track review"}
          showTargets
          finishHref={back}
          finishLabel={data.lesson.kind === "DIAGNOSTIC" ? "See your result" : "Back to the track"}
        />
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)] text-muted-foreground">
          No practice items here yet.
        </p>
      )}
    </div>
  );
}
