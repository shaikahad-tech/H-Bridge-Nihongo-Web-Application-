import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ListChecks, Repeat, Target } from "lucide-react";
import type { GrammarTrackPage } from "@/lib/grammar/queries";
import { cn } from "@/lib/cn";
import { GrammarBanner } from "./GrammarBanner";
import { PointStateBadge, TrackMeter } from "./GrammarProgress";

const practiceHref = (track: string, lesson: string) =>
  `/grammar/tracks/${encodeURIComponent(track)}/practice/${encodeURIComponent(lesson)}`;

/**
 * A track (spec §3): outcome, prerequisites, ordered lessons with each point's
 * state, expected duration, completion, and the final mixed review.
 */
export function GrammarTrack({ data }: { data: GrammarTrackPage }) {
  const { track, level, preview } = data;
  const status = track.complete ? "Complete" : track.counts.total && track.counts.notStarted === track.counts.total ? "Not started" : track.lessons.length ? "In progress" : "";
  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-5">
        <Link
          href={`/grammar?level=${level}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} aria-hidden="true" /> {level} grammar
        </Link>
      </nav>

      <header className="mb-6">
        <p className="eyebrow mb-2">
          Track {track.order}
          {track.titleJa ? (
            <>
              {" · "}
              <span lang="ja" className="jp normal-case tracking-normal">
                {track.titleJa}
              </span>
            </>
          ) : null}
        </p>
        <h1 className="font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">{track.title}</h1>
        {track.outcome ? <p className="mt-3 text-[length:var(--text-base)] leading-relaxed">{track.outcome}</p> : null}
        <dl className="mt-4 grid gap-2 text-[length:var(--text-sm)] sm:grid-cols-2">
          {track.prerequisites ? (
            <div className="flex gap-2">
              <dt>
                <Target size={16} aria-hidden="true" className="mt-0.5" />
                <span className="sr-only">Before you start</span>
              </dt>
              <dd className="text-muted-foreground">{track.prerequisites}</dd>
            </div>
          ) : null}
          <div className="flex gap-2">
            <dt>
              <Clock size={16} aria-hidden="true" className="mt-0.5" />
              <span className="sr-only">Expected time</span>
            </dt>
            <dd className="text-muted-foreground">About {track.estMinutes} minutes</dd>
          </div>
        </dl>
        {track.counts.total ? (
          <div className="mt-5">
            <p className="mb-2 text-[length:var(--text-sm)] font-semibold">{status}</p>
            <TrackMeter value={track.counts.complete} total={track.counts.total} label={`${track.title} progress`} />
          </div>
        ) : null}
      </header>

      {!track.available ? (
        <GrammarBanner banner="draft" preview={preview} subject="track" className="mb-6" />
      ) : null}

      {track.available && data.resume ? (
        <Link
          href={`/grammar/${encodeURIComponent(data.resume.point)}`}
          className="mb-6 flex min-h-11 items-center justify-between gap-3 rounded-lg bg-accent px-5 py-4 text-accent-foreground hover:bg-accent-hover"
        >
          <span>
            <span className="block text-[length:var(--text-xs)] font-semibold uppercase tracking-wide opacity-90">
              {track.counts.notStarted === track.counts.total ? "Start here" : "Continue"}
            </span>
            <span lang="ja" className="jp text-[length:var(--text-md)] font-semibold">
              {data.resume.title}
            </span>
          </span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      ) : null}

      {track.lessons.length ? (
        <ol className="grid gap-4" aria-label="Lessons">
          {track.lessons.map((l, i) => (
            <li key={l.slug} className="rounded-lg border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="eyebrow">Lesson {i + 1}</p>
                  <h2 className="mt-1 text-[length:var(--text-md)] font-semibold">{l.title}</h2>
                  {l.objective ? <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{l.objective}</p> : null}
                </div>
                <p className="flex items-center gap-1.5 text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                  {l.complete ? (
                    <>
                      <CheckCircle2 size={15} aria-hidden="true" className="text-progress" /> Complete
                    </>
                  ) : (
                    <>
                      <Clock size={14} aria-hidden="true" /> {l.estMinutes} min
                    </>
                  )}
                </p>
              </div>
              <ul className="mt-4 grid gap-2">
                {l.points.map((p) => {
                  const href = `/grammar/${encodeURIComponent(p.slug)}`;
                  const linkable = p.visibility.listed;
                  const body = (
                    <>
                      <span className="min-w-0">
                        <span lang="ja" className="jp block text-[length:var(--text-base)] font-semibold">
                          {p.title}
                        </span>
                        <span className="block text-[length:var(--text-xs)] text-muted-foreground">{p.summary}</span>
                      </span>
                      {p.visibility.learnable ? <PointStateBadge state={p.progress.state} complete={p.progress.complete} className="shrink-0" /> : null}
                    </>
                  );
                  return (
                    <li key={p.slug}>
                      {linkable ? (
                        <Link href={href} className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 hover:bg-surface-1">
                          {body}
                        </Link>
                      ) : (
                        <div className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2 opacity-80">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      ) : null}

      {track.review ? (
        <section aria-labelledby="review-heading" className="mt-6 rounded-lg border border-border bg-surface-1 p-5">
          <h2 id="review-heading" className="flex items-center gap-2 text-[length:var(--text-md)] font-semibold">
            <Repeat size={18} aria-hidden="true" /> {track.review.title}
          </h2>
          {track.review.objective ? <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{track.review.objective}</p> : null}
          <PracticeLink available={track.available} href={practiceHref(track.slug, track.review.slug)} label={`Start the review · ${track.review.estMinutes} min`} />
        </section>
      ) : null}

      {track.mixed ? (
        <section aria-labelledby="mixed-heading" className="mt-6 rounded-lg border border-border bg-card p-5">
          <h2 id="mixed-heading" className="flex items-center gap-2 text-[length:var(--text-md)] font-semibold">
            <ListChecks size={18} aria-hidden="true" /> {track.mixed.title}
          </h2>
          {track.mixed.objective ? <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{track.mixed.objective}</p> : null}
          <PracticeLink available={track.available} href={practiceHref(track.slug, track.mixed.slug)} label={`${track.mixed.items} questions · ${track.mixed.estMinutes} min`} />
        </section>
      ) : null}

      {track.diagnostic ? (
        <section aria-labelledby="diag-heading" className="mt-6 rounded-lg border border-border bg-card p-5">
          <h2 id="diag-heading" className="flex items-center gap-2 text-[length:var(--text-md)] font-semibold">
            <Target size={18} aria-hidden="true" /> {track.diagnostic.title}
          </h2>
          {track.diagnostic.objective ? <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{track.diagnostic.objective}</p> : null}
          {data.diagnostic && data.diagnostic.attempted ? <DiagnosticResult summary={data.diagnostic} /> : null}
          <PracticeLink
            available={track.available}
            href={practiceHref(track.slug, track.diagnostic.slug)}
            label={data.diagnostic?.attempted ? "Take the check again" : `Take the exit check · ${track.diagnostic.estMinutes} min`}
          />
        </section>
      ) : null}

      <nav aria-label="Other tracks" className="mt-8 flex flex-wrap justify-between gap-3">
        {data.prev ? (
          <Link href={`/grammar/tracks/${encodeURIComponent(data.prev.slug)}`} className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-sm)] font-semibold text-link">
            <ArrowLeft size={15} aria-hidden="true" /> {data.prev.title}
          </Link>
        ) : (
          <span />
        )}
        {data.next ? (
          <Link href={`/grammar/tracks/${encodeURIComponent(data.next.slug)}`} className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-sm)] font-semibold text-link">
            {data.next.title} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}

function PracticeLink({ available, href, label }: { available: boolean; href: string; label: string }) {
  if (!available)
    return <p className="mt-3 text-[length:var(--text-sm)] text-muted-foreground">Opens once this track&apos;s points are signed off.</p>;
  return (
    <Link
      href={href}
      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
    >
      {label} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function DiagnosticResult({ summary, className }: { summary: NonNullable<GrammarTrackPage["diagnostic"]>; className?: string }) {
  return (
    <div className={cn("mt-4 rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)]", className)}>
      <p className="flex items-center gap-2 font-semibold">
        {summary.passed ? <CheckCircle2 size={16} aria-hidden="true" className="text-progress" /> : null}
        {summary.passed
          ? `Passed — ${summary.percent}%`
          : summary.complete
            ? `Not passed yet — ${summary.percent}% (need ${summary.passPercent}% and every critical contrast)`
            : `${summary.attempted} of ${summary.total} answered`}
      </p>
      {summary.unresolved.length ? (
        <p className="mt-1 text-muted-foreground">
          Still to resolve: {summary.unresolved.length} critical contrast{summary.unresolved.length === 1 ? "" : "s"}. Review the contrast cards, then try again.
        </p>
      ) : null}
    </div>
  );
}
