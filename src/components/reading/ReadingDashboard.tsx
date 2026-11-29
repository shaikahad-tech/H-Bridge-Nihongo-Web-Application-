import Link from "next/link";
import { ArrowRight, CircleCheck, CircleDot, Clock, FileClock, Hourglass, ListChecks, Target, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { plainOf } from "@/lib/reading/annotate";
import { FORMAT_INFO, QUESTION_TYPE_INFO, QUESTION_TYPES, READING_FORMATS, type QuestionType, type ReadingFormat } from "@/lib/reading/standards";
import { clock } from "@/lib/reading/timer";
import type { LibraryCard, LibraryStatus, MockSetSummary, ReadingDashboardData } from "@/lib/reading/types";
import { JLPT_LEVELS } from "@/lib/types";
import { ReadingText } from "./ReadingText";

const pct = (a: number | null) => (a === null ? "—" : `${Math.round(a * 100)}%`);
const href = (level: string, q: Record<string, string | null | undefined> = {}) => {
  const params = new URLSearchParams({ level });
  for (const [k, v] of Object.entries(q)) if (v) params.set(k, v);
  return `/reading?${params.toString()}`;
};

/** Level selector: the learner's level is the default; each tab shows how much there is to read. */
export function ReadingLevels({ data }: { data: ReadingDashboardData }) {
  return (
    <nav aria-label="Level" className="mb-8 flex flex-wrap gap-2">
      {data.levels.map((l) => (
        <Link
          key={l.level}
          href={href(l.level)}
          aria-current={l.level === data.level ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[length:var(--text-sm)] font-semibold",
            l.level === data.level ? "border-transparent bg-foreground text-background" : "border-border bg-card hover:bg-surface-1",
          )}
        >
          {l.level}
          <span className={cn("text-[length:var(--text-2xs)] font-normal", l.level === data.level ? "opacity-80" : "text-muted-foreground")}>
            {l.passages} {l.passages === 1 ? "passage" : "passages"}
          </span>
        </Link>
      ))}
    </nav>
  );
}

/** The single next action. */
export function ResumeCard({ data }: { data: ReadingDashboardData }) {
  const n = data.next;
  let title = "";
  let detail = "";
  let link = "";
  let cta = "";
  switch (n.kind) {
    case "resume-mock":
      title = `Continue mock section ${n.set}`;
      detail = "Your answers are saved. The timer carries on from where you left it.";
      link = `/reading/mock/run/${n.mockId}`;
      cta = "Continue";
      break;
    case "read":
      title = `Next: ${FORMAT_INFO[n.format].ja} ${n.position} of ${n.ofFormat}`;
      detail = data.nextTitle ? plainOf(data.nextTitle) : "";
      link = `/reading/${n.slug}`;
      cta = "Read";
      break;
    case "practise-weak":
      title = `Practise ${FORMAT_INFO[n.format].ja} — your weakest format`;
      detail = `${FORMAT_INFO[n.format].en}: passages you missed or haven't read come first.`;
      link = `${href(data.level, { format: n.format, status: "missed" })}#library`;
      cta = "Practise";
      break;
    case "mock":
      title = `Take mock section ${n.set}`;
      detail = `A full ${data.level} reading section: ${data.mockMinutes} minutes, the real mix of formats.`;
      link = `/reading/mock/${data.level}/${n.set}`;
      cta = "Start";
      break;
    case "review":
      title = "Look again at a passage you missed";
      detail = data.nextTitle ? plainOf(data.nextTitle) : "";
      link = `/reading/${n.slug}`;
      cta = "Read again";
      break;
    case "done":
      title = `Every ${data.level} passage read`;
      detail = "Re-read for speed, or try the next level.";
      link = href(JLPT_LEVELS[Math.max(0, JLPT_LEVELS.indexOf(data.level) + 1)] ?? data.level);
      cta = "Next level";
      break;
  }
  return (
    <section aria-labelledby="resume-heading" className="mb-8 rounded-lg border border-border bg-card p-5 sm:p-6">
      <p className="eyebrow mb-1">Your next step · {data.level}</p>
      <h2 id="resume-heading" className="font-display text-[length:var(--text-xl)] font-semibold">
        {title}
      </h2>
      {detail ? (
        <p lang={n.kind === "read" || n.kind === "review" ? "ja" : undefined} className={cn("mt-1 text-[length:var(--text-base)]", n.kind === "read" || n.kind === "review" ? "jp" : "text-muted-foreground")}>
          {detail}
        </p>
      ) : null}
      <Link href={link} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-base)] font-semibold text-accent-foreground hover:bg-accent-hover">
        {cta} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}

/** Per-format progress: done, accuracy, median speed against the level's exam pace. */
export function FormatProgressTable({ data }: { data: ReadingDashboardData }) {
  return (
    <section aria-labelledby="progress-heading" className="mb-8">
      <h2 id="progress-heading" className="mb-1 font-display text-[length:var(--text-lg)] font-semibold">
        Progress by format
      </h2>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">
        Speed is characters per minute from opening a passage to checking it (answering included). Suggested {data.level} practice pace is about {data.paceCpm} 字/分
        {data.myCpm !== null ? ` · your median ${data.myCpm} 字/分` : ""}.
      </p>
      <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="Progress table" tabIndex={0}>
        <table className="w-full min-w-[32rem] border-collapse text-left text-[length:var(--text-sm)]">
          <thead className="bg-surface-1">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Format</th>
              <th scope="col" className="px-4 py-2 font-semibold">Read</th>
              <th scope="col" className="px-4 py-2 font-semibold">Accuracy</th>
              <th scope="col" className="px-4 py-2 font-semibold">Median speed</th>
            </tr>
          </thead>
          <tbody>
            {data.progress.map((p) => (
              <tr key={p.format} className="border-t border-border">
                <th scope="row" className="px-4 py-2 font-semibold">
                  <Link href={`${href(data.level, { format: p.format })}#library`} className="text-link hover:underline">
                    <span lang="ja" className="jp">{FORMAT_INFO[p.format].ja}</span>
                  </Link>{" "}
                  <span className="font-normal text-muted-foreground">{FORMAT_INFO[p.format].en}</span>
                </th>
                <td className="px-4 py-2 tabular-nums">
                  {p.done} of {p.available}
                </td>
                <td className="px-4 py-2 tabular-nums">{p.answered ? `${pct(p.accuracy)} (${p.answered} questions)` : "—"}</td>
                <td className="px-4 py-2 tabular-nums">{p.medianCpm !== null ? `${p.medianCpm} 字/分` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Weak formats and question types — hidden until there is enough evidence. */
export function WeakSpots({ data }: { data: ReadingDashboardData }) {
  if (!data.weak.length && !data.weakTypes.length) return null;
  return (
    <section aria-labelledby="weak-heading" className="mb-8 rounded-lg border border-border bg-surface-1 p-5">
      <h2 id="weak-heading" className="flex items-center gap-2 font-display text-[length:var(--text-lg)] font-semibold">
        <Target size={18} aria-hidden="true" /> Where to practise
      </h2>
      <ul className="mt-3 space-y-2">
        {data.weak.map((w) => (
          <li key={w.format} className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              <span lang="ja" className="jp font-semibold">{FORMAT_INFO[w.format].ja}</span> — {pct(w.accuracy)} of {w.answered} questions right
            </span>
            <Link href={`${href(data.level, { format: w.format, status: "missed" })}#library`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
              Practise {FORMAT_INFO[w.format].en.toLowerCase()}
            </Link>
          </li>
        ))}
        {data.weakTypes.map((w) => (
          <li key={`${w.format}-${w.type}`} className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              You miss <span lang="ja" className="jp font-semibold">{QUESTION_TYPE_INFO[w.type].ja}</span> ({QUESTION_TYPE_INFO[w.type].en.toLowerCase()}) questions in{" "}
              <span lang="ja" className="jp">{FORMAT_INFO[w.format].ja}</span> — {Math.round(w.accuracy * 100)}% of {w.answered}
            </span>
            <Link href={`${href(data.level, { format: w.format, type: w.type })}#library`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
              Passages with these questions
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const AVAILABILITY: Record<MockSetSummary["availability"], { text: string; icon: typeof CircleCheck }> = {
  scored: { text: "Ready", icon: CircleCheck },
  preview: { text: "Preview (drafts, not scored)", icon: FileClock },
  "awaiting-review": { text: "Waiting for editorial sign-off", icon: FileClock },
  incomplete: { text: "Not complete yet", icon: Hourglass },
};

/** Mock reading sections for the level. */
export function MockSections({ data }: { data: ReadingDashboardData }) {
  return (
    <section aria-labelledby="mocks-heading" className="mb-8">
      <h2 id="mocks-heading" className="mb-1 font-display text-[length:var(--text-lg)] font-semibold">
        Mock reading sections
      </h2>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">
        Practise the {data.level} mix of reading formats with a suggested {data.mockMinutes}-minute budget. This is not an official reading-only time limit. Pause, extend or turn the timer off any time.
      </p>
      {data.mocks.length ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {data.mocks.map((m) => {
            const a = AVAILABILITY[m.availability];
            const Icon = a.icon;
            const startable = m.availability === "scored" || m.availability === "preview";
            return (
              <li key={m.set} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold">Mock section {m.set}</h3>
                  <span className="inline-flex items-center gap-1.5 text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                    <Icon size={14} aria-hidden="true" /> {a.text}
                  </span>
                </div>
                <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
                  {m.passages} passages · {m.reviewed} signed off
                  {m.read ? ` · you have read ${m.read} of them` : ""}
                </p>
                {m.best ? (
                  <p className="mt-1 text-[length:var(--text-sm)]">
                    Best: {m.best.correct} of {m.best.total} ·{" "}
                    <Link href={`/reading/mock/result/${m.best.mockId}`} className="font-semibold text-link hover:underline">
                      results
                    </Link>
                  </p>
                ) : null}
                <div className="mt-3">
                  {m.inProgressId ? (
                    <Link href={`/reading/mock/run/${m.inProgressId}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover">
                      Continue <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : startable ? (
                    <Link href={`/reading/mock/${data.level}/${m.set}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1">
                      {m.taken ? "Take again" : "Start"} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)] text-muted-foreground">No mock sections at this level yet.</p>
      )}
    </section>
  );
}

const STATUS_TEXT: Record<LibraryStatus, string> = { unread: "Not read yet", done: "All correct", missed: "Missed some" };
const STATUS_ICON: Record<LibraryStatus, typeof CircleCheck> = { unread: CircleDot, done: CircleCheck, missed: TriangleAlert };

/** The library with filters (format, question type, status). Cards give a reading purpose — never a grammar list. */
export function ReadingLibrary({
  data,
  filters,
}: {
  data: ReadingDashboardData;
  filters: { format: ReadingFormat | null; type: QuestionType | null; status: LibraryStatus | null; collection?: "practice" | "mock" | null };
}) {
  const formats = READING_FORMATS.filter((f) => data.progress.some((p) => p.format === f));
  const chip = (label: React.ReactNode, active: boolean, q: Record<string, string | null>, key: string) => (
    <Link
      key={key}
      href={`${href(data.level, { ...{ format: filters.format, type: filters.type, status: filters.status, collection: filters.collection }, ...q })}#library`}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-4 text-[length:var(--text-sm)]",
        active ? "border-transparent bg-foreground font-semibold text-background" : "border-border bg-card hover:bg-surface-1",
      )}
    >
      {label}
    </Link>
  );
  return (
    <section aria-labelledby="library" className="mb-8">
      <h2 id="library" className="mb-3 font-display text-[length:var(--text-lg)] font-semibold">
        Library
      </h2>
      <div className="mb-4 space-y-2">
        <div role="group" aria-label="Collection" className="flex flex-wrap gap-2">
          {chip("All passages", !filters.collection, { collection: null }, "c-all")}
          {chip("Independent practice", filters.collection === "practice", { collection: "practice" }, "c-practice")}
          {chip("Mock-set passages", filters.collection === "mock", { collection: "mock" }, "c-mock")}
        </div>
        <div role="group" aria-label="Format" className="flex flex-wrap gap-2">
          {chip("All formats", !filters.format, { format: null }, "f-all")}
          {formats.map((f) => chip(<span lang="ja" className="jp">{FORMAT_INFO[f].ja}</span>, filters.format === f, { format: f }, `f-${f}`))}
        </div>
        <div role="group" aria-label="Question type" className="flex flex-wrap gap-2">
          {chip("All question types", !filters.type, { type: null }, "t-all")}
          {QUESTION_TYPES.filter((t) => data.library.some((c) => c.types.includes(t)) || filters.type === t).map((t) =>
            chip(<span lang="ja" className="jp">{QUESTION_TYPE_INFO[t].ja}</span>, filters.type === t, { type: t }, `t-${t}`),
          )}
        </div>
        <div role="group" aria-label="Status" className="flex flex-wrap gap-2">
          {chip("Any status", !filters.status, { status: null }, "s-all")}
          {(["unread", "missed", "done"] as const).map((s) => chip(STATUS_TEXT[s], filters.status === s, { status: s }, `s-${s}`))}
        </div>
      </div>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground" aria-live="polite">
        {data.library.length} {data.library.length === 1 ? "passage" : "passages"}
      </p>
      {data.library.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {data.library.map((c) => (
            <li key={c.slug}>
              <PassageCard card={c} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)] text-muted-foreground">No passages match these filters.</p>
      )}
    </section>
  );
}

function PassageCard({ card }: { card: LibraryCard }) {
  const Icon = STATUS_ICON[card.status];
  return (
    <Link href={`/reading/${card.slug}`} className="block h-full rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md focus-visible:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="mb-1 flex flex-wrap items-center gap-2 text-[length:var(--text-xs)] text-muted-foreground">
            <span lang="ja" className="jp font-semibold text-foreground">{FORMAT_INFO[card.format].ja}</span>
            <span>{card.charCount}字</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} aria-hidden="true" /> {clock(card.paceSeconds)}
            </span>
            <span className="inline-flex items-center gap-1">
              <ListChecks size={12} aria-hidden="true" /> {card.questionCount}
            </span>
            {card.draft ? <span className="font-semibold">Draft</span> : null}
            <span>{card.mockSet === null ? "Independent practice" : `Mock set ${card.mockSet}`}</span>
          </p>
          <h3 className="text-[length:var(--text-md)] font-semibold">
            <ReadingText text={card.titleJa} furigana className="block" />
          </h3>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--text-xs)] font-semibold text-muted-foreground">
          <Icon size={14} aria-hidden="true" />
          {STATUS_TEXT[card.status]}
          {card.last ? ` (${card.last.correct}/${card.last.total})` : ""}
        </span>
      </div>
      <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{card.purpose}</p>
    </Link>
  );
}


