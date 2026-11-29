import { GrammarStudyGuide } from "./GrammarStudyGuide";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileClock, PartyPopper, Repeat, Search, Target, TriangleAlert } from "lucide-react";
import type { GrammarDashboard as Dashboard, ReferenceFilters, ReferenceItem } from "@/lib/grammar/queries";
import { CONTROLLED_TAGS, REGISTERS, REGISTER_LABEL } from "@/lib/grammar/taxonomy";
import { POINT_STATE_LABEL, type PointState } from "@/lib/grammar/progress";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { cn } from "@/lib/cn";
import { JlptBadge, Badge } from "@/components/ui/Badge";
import { GrammarBanner } from "./GrammarBanner";
import { PointStateBadge, TrackMeter } from "./GrammarProgress";
import { DiagnosticResult } from "./GrammarTrack";

const trackHref = (slug: string) => `/grammar/tracks/${encodeURIComponent(slug)}`;

/** The resume card (spec §3.1): the single next action, above the fold. */
export function ResumeCard({ d }: { d: Dashboard }) {
  const n = d.next;
  const tracksAtLevel = d.tracks.length > 0;
  const waiting = d.tracks.some((t) => !t.available);
  const diag = d.tracks.find((t) => t.diagnostic);
  let eyebrow = "";
  let title = "";
  let detail = "";
  let href: string | null = null;
  let cta = "";
  let Icon = ArrowRight;

  if (n.kind === "review") {
    eyebrow = "Due now";
    title = `Review ${n.count} grammar point${n.count === 1 ? "" : "s"}`;
    detail = "Spaced review keeps what you've learned. It takes a few minutes.";
    href = "/review?only=grammar";
    cta = "Start review";
    Icon = Repeat;
  } else if (n.kind === "continue") {
    eyebrow = `Continue · ${n.trackTitle}`;
    title = n.pointTitle;
    detail = `${n.lessonTitle} · about ${n.estMinutes} min`;
    href = `/grammar/${encodeURIComponent(n.point)}`;
    cta = "Continue";
  } else if (n.kind === "start") {
    eyebrow = `Next track · ${n.trackTitle}`;
    title = n.lessonTitle;
    detail = `About ${n.estMinutes} min`;
    href = trackHref(n.track);
    cta = "Start";
  } else if (n.kind === "level-complete") {
    if (waiting) {
      eyebrow = "Up to date";
      title = "You've finished every track that's open";
      detail = "More tracks open as they pass editorial review.";
    } else if (diag?.diagnostic && !d.diagnostic?.passed) {
      eyebrow = `${d.level} complete`;
      title = `Take the ${d.level} exit check`;
      detail = `${diag.diagnostic.estMinutes} min · ${diag.diagnostic.passPercent}% to pass, every critical contrast correct`;
      href = `${trackHref(diag.slug)}/practice/${encodeURIComponent(diag.diagnostic.slug)}`;
      cta = "Take the check";
      Icon = Target;
    } else {
      eyebrow = `${d.level} complete`;
      title = "Every track done — keep reviewing";
      detail = "Your review queue keeps it fresh.";
      Icon = PartyPopper;
    }
  } else if (!tracksAtLevel) {
    eyebrow = `${d.level} grammar`;
    title = `${d.level} tracks arrive in a later release`;
    detail = "Every point is available as reference below.";
    Icon = BookOpen;
  } else {
    eyebrow = `${d.level} grammar`;
    title = `${d.level} tracks are in editorial review`;
    detail = "They open as soon as an editor signs them off. The reference below stays available.";
    Icon = FileClock;
  }

  return (
    <section aria-labelledby="resume-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
      <p className="eyebrow mb-1">{eyebrow}</p>
      <h2 id="resume-heading" lang={n.kind === "continue" ? "ja" : undefined} className={cn("text-[length:var(--text-xl)] font-semibold", n.kind === "continue" && "jp")}>
        {title}
      </h2>
      <p className="mt-1 flex items-center gap-1.5 text-[length:var(--text-sm)] text-muted-foreground">
        {n.kind === "continue" || n.kind === "start" ? <Clock size={14} aria-hidden="true" /> : null}
        {detail}
      </p>
      {href ? (
        <Link
          href={href}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
        >
          {cta} <Icon size={16} aria-hidden="true" />
        </Link>
      ) : null}
    </section>
  );
}

/** Level selector with the learner's progress (spec §3.2). */
export function LevelSelector({ d }: { d: Dashboard }) {
  return (
    <nav aria-label="JLPT level" className="flex flex-wrap gap-2">
      {d.levels.map((l) => {
        const active = l.level === d.level;
        return (
          <Link
            key={l.level}
            href={`/grammar?view=learn&level=${l.level}`}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-display text-[length:var(--text-sm)] font-semibold transition-colors",
              active ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:bg-surface-1",
            )}
          >
            {l.level}
            <span className={cn("text-[length:var(--text-2xs)] tabular-nums", active ? "opacity-80" : "text-muted-foreground")}>
              {l.hasTracks && l.total ? `${l.complete}/${l.total} done` : `${l.listed} point${l.listed === 1 ? "" : "s"}`}
            </span>
            {l.level === d.defaultLevel ? <span className="sr-only">(your level)</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function TrackCards({ d }: { d: Dashboard }) {
  if (!d.tracks.length)
    return (
      <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)] text-muted-foreground">
        {d.level} doesn&apos;t have tracks yet. Use the reference below to look up any {d.level} point.
      </p>
    );
  return (
    <ol className="grid gap-3 sm:grid-cols-2" aria-label={`${d.level} tracks`}>
      {d.tracks.map((t) => (
        <li key={t.slug}>
          <Link href={trackHref(t.slug)} className="flex h-full min-h-11 flex-col rounded-lg border border-border bg-card p-5 hover:shadow-md">
            <span className="eyebrow">
              Track {t.order}
              {t.titleJa ? (
                <>
                  {" · "}
                  <span lang="ja" className="jp normal-case tracking-normal">
                    {t.titleJa}
                  </span>
                </>
              ) : null}
            </span>
            <span className="mt-1 text-[length:var(--text-md)] font-semibold">{t.title}</span>
            {t.outcome ? <span className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{t.outcome}</span> : null}
            <span className="mt-auto pt-4">
              {!t.available ? (
                <span className="inline-flex items-center gap-1.5 text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                  <FileClock size={14} aria-hidden="true" /> In editorial review
                </span>
              ) : t.counts.total ? (
                <TrackMeter value={t.counts.complete} total={t.counts.total} label={`${t.title} progress`} />
              ) : (
                <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                  {t.diagnostic ? "Mixed practice and the exit check" : "Mixed practice"}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** At most three weak patterns, shown only once there is evidence (spec §3.4). */
export function WeakAreas({ d }: { d: Dashboard }) {
  if (!d.weak.length) return null;
  return (
    <section aria-labelledby="weak-heading">
      <h2 id="weak-heading" className="mb-3 flex items-center gap-2 font-display text-[length:var(--text-lg)] font-semibold">
        <TriangleAlert size={18} aria-hidden="true" /> Worth another look
      </h2>
      <ul className="grid gap-2">
        {d.weak.map((w) => (
          <li key={w.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
            <span>
              <span lang="ja" className="jp text-[length:var(--text-base)] font-semibold">
                {w.title}
              </span>
              <span className="block text-[length:var(--text-xs)] text-muted-foreground">
                {Math.round(w.accuracy * 100)}% right over {w.attempts} answers
                {w.contrastLabel ? (
                  <>
                    {" · mixed up "}
                    <span lang="ja">{w.contrastLabel}</span>
                  </>
                ) : null}
              </span>
            </span>
            <Link
              href={`/grammar/${encodeURIComponent(w.slug)}#practice`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              Practise <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Grammar home: resume, level, tracks, weak areas (spec §3.1–3.4). */
export function GrammarDashboard({ d }: { d: Dashboard }) {
  const diag = d.tracks.find((t) => t.diagnostic);
  return (
    <div className="grid gap-8">
      {d.preview ? <GrammarBanner banner="draft" preview subject="track" /> : null}
      {d.tracks.length > 0 && <ResumeCard d={d} />}
      <div className="grid gap-3">
        <h2 className="sr-only">Level</h2>
        <LevelSelector d={d} />
      </div>
      {d.level !== "N5" && <GrammarStudyGuide level={d.level} />}
      {d.tracks.length > 0 && <section aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="mb-3 font-display text-[length:var(--text-lg)] font-semibold">
          {d.level} tracks
        </h2>
        <TrackCards d={d} />
        {diag && d.diagnostic && d.diagnostic.attempted ? <DiagnosticResult summary={d.diagnostic} /> : null}
      </section>}
      <WeakAreas d={d} />
    </div>
  );
}

// ── Reference browser (spec §3.5) ─────────────────────────────────────────

const STATES: PointState[] = ["not-started", "learning", "ready-to-review", "retained"];

export function ReferenceBrowser({
  level,
  filters,
  result,
}: {
  level: JlptLevel;
  filters: ReferenceFilters;
  result: { total: number; page: number; pages: number; items: ReferenceItem[]; categories: { key: string; label: string }[] };
}) {
  const href = (page: number) => {
    const sp = new URLSearchParams();
    sp.set("level", level);
    sp.set("view", "reference");
    for (const k of ["q", "category", "form", "register", "state"] as const) {
      const v = filters[k];
      if (v) sp.set(k, v);
    }
    if (page > 1) sp.set("page", String(page));
    return `/grammar?${sp.toString()}#reference`;
  };
  const select = "min-h-11 w-full rounded-lg border border-border bg-card px-3 text-[length:var(--text-sm)]";
  return (
    <section id="reference" aria-labelledby="reference-heading" className="scroll-mt-24">
      <h2 id="reference-heading" className="mb-1 font-display text-[length:var(--text-lg)] font-semibold">
        Reference
      </h2>
      <p className="mb-4 text-[length:var(--text-sm)] text-muted-foreground">
        Look up any point at any level. Prerequisites guide the tracks; they never hide the reference.
      </p>
      <form action="/grammar#reference" method="get" className="mb-5 grid gap-3 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-3">
        <input type="hidden" name="view" value="reference" />
        <div className="sm:col-span-2 lg:col-span-3">
          <label htmlFor="ref-q" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Search
          </label>
          <div className="relative">
            <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input id="ref-q" type="search" name="q" defaultValue={filters.q ?? ""} placeholder="Pattern, Japanese, or meaning…" className={cn(select, "pl-9")} />
          </div>
        </div>
        <div>
          <label htmlFor="ref-level" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Level
          </label>
          <select id="ref-level" name="level" defaultValue={level} className={select}>
            {JLPT_LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ref-category" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Category
          </label>
          <select id="ref-category" name="category" defaultValue={filters.category ?? ""} className={select}>
            <option value="">Any category</option>
            {result.categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ref-form" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Form
          </label>
          <select id="ref-form" name="form" defaultValue={filters.form ?? ""} className={select}>
            <option value="">Any form</option>
            {CONTROLLED_TAGS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ref-register" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Register
          </label>
          <select id="ref-register" name="register" defaultValue={filters.register ?? ""} className={select}>
            <option value="">Any register</option>
            {REGISTERS.map((r) => (
              <option key={r} value={r}>
                {REGISTER_LABEL[r]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ref-state" className="mb-1 block text-[length:var(--text-xs)] font-semibold">
            Learning state
          </label>
          <select id="ref-state" name="state" defaultValue={filters.state ?? ""} className={select}>
            <option value="">Any state</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {POINT_STATE_LABEL[s]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover">
            Apply
          </button>
          <Link href={`/grammar?level=${level}&view=reference#reference`} className="inline-flex min-h-11 items-center rounded-full px-4 text-[length:var(--text-sm)] font-semibold text-link">
            Reset
          </Link>
        </div>
      </form>

      <p className="mb-3 text-[length:var(--text-sm)] font-semibold text-muted-foreground" role="status">
        {result.total.toLocaleString()} {result.total === 1 ? "point" : "points"} · {level}
        {filters.q ? ` · “${filters.q}”` : ""}
        {result.pages > 1 ? ` · page ${result.page} of ${result.pages}` : ""}
      </p>

      {result.items.length ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {result.items.map((g) => (
            <li key={g.slug}>
              <Link href={`/grammar/${encodeURIComponent(g.slug)}`} className="flex h-full min-h-11 flex-col rounded-lg border border-border bg-card px-4 py-3 hover:shadow-sm">
                <span className="flex items-start justify-between gap-2">
                  <span lang="ja" className="jp text-[length:var(--text-md)] font-semibold leading-snug">
                    {g.title}
                  </span>
                  <JlptBadge level={g.jlpt} />
                </span>
                <span className="mt-2 line-clamp-2 rounded bg-surface-1 px-2 py-1 font-mono text-[length:var(--text-xs)]">{g.structure}</span>
                <span className="mt-2 line-clamp-2 text-[length:var(--text-sm)] text-muted-foreground">{g.summary}</span>
                <span className="mt-3 flex flex-wrap items-center gap-1.5">
                  {g.category ? <Badge>{g.category}</Badge> : null}
                  {g.register ? <Badge tone="secondary">{g.register}</Badge> : null}
                  {g.banner === "draft" ? <Badge tone="ember">Draft</Badge> : g.banner === "legacy" ? <Badge tone="quaternary">Reference</Badge> : null}
                  {g.state !== "not-started" ? <PointStateBadge state={g.state} /> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-6 text-center text-[length:var(--text-sm)] text-muted-foreground">
          No grammar points match. Try fewer filters, a Japanese keyword, or an English meaning.
        </p>
      )}

      {result.pages > 1 ? (
        <nav aria-label="Reference pages" className="mt-5 flex items-center justify-between gap-3">
          {result.page > 1 ? (
            <Link href={href(result.page - 1)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1">
              Previous
            </Link>
          ) : (
            <span />
          )}
          {result.page < result.pages ? (
            <Link href={href(result.page + 1)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1">
              Next
            </Link>
          ) : null}
        </nav>
      ) : null}
    </section>
  );
}
