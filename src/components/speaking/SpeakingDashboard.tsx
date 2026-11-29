import Link from "next/link";
import { ArrowRight, CircleCheck, CircleDot, Circle, FileClock, TriangleAlert } from "lucide-react";
import { ReadingText } from "@/components/reading/ReadingText";
import { cn } from "@/lib/cn";
import { CAN_DO_URL, KIND_INFO, LEVEL_KINDS, VOLUME, type SpeakingKind } from "@/lib/speaking/standards";
import type { SpeakingDashboardData } from "@/lib/speaking/types";
import { JLPT_LEVELS } from "@/lib/types";

const href = (level: string, kind?: string | null) => `/speaking?level=${level.toLowerCase()}${kind ? `&kind=${kind}` : ""}`;
const PRACTICE_PATH = [
  { title: "Build clear speech", description: "Hear a model, then practise sounds, rhythm and pacing.", kinds: ["pronunciation", "shadowing", "read-aloud"] },
  { title: "Respond in context", description: "Practise quick replies, useful expressions and sentence changes.", kinds: ["quick-response", "verbal-expression", "pattern"] },
  { title: "Speak independently", description: "Apply what you know in conversations and longer responses.", kinds: ["role-play", "retell", "speech"] },
] satisfies { title: string; description: string; kinds: SpeakingKind[] }[];

export function SpeakingPracticePath({ data }: { data: SpeakingDashboardData }) {
  return (
    <section aria-labelledby="sp-path" className="mb-8">
      <h2 id="sp-path" className="mb-3 text-lg font-semibold">Practice path</h2>
      <ol className="grid gap-3 md:grid-cols-3">
        {PRACTICE_PATH.map(stage => (
          <li key={stage.title} className="rounded-lg border border-border bg-card p-4">
            <h3 className="font-semibold">{stage.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
            <ul className="mt-3 space-y-1">
              {stage.kinds.filter(kind => LEVEL_KINDS[data.level].includes(kind)).map(kind => {
                const progress = data.progress.find(item => item.kind === kind);
                return (
                  <li key={kind} className="flex items-center justify-between gap-2 text-sm">
                    <Link href={`${href(data.level, kind)}#library`} className="inline-flex min-h-11 items-center font-medium text-link hover:underline">
                      {KIND_INFO[kind].en}
                    </Link>
                    <span className="text-muted-foreground" aria-label={`${progress?.practised ?? 0} of ${progress?.items ?? 0} practised`}>
                      {progress?.practised ?? 0}/{progress?.items ?? 0}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

const UNIT: Partial<Record<SpeakingKind, string>> = { shadowing: "lines", pattern: "steps", pronunciation: "pairs" };

export function SpeakingLevels({ data }: { data: SpeakingDashboardData }) {
  return (
    <nav aria-label="Level" className="mb-8 flex flex-wrap gap-2">
      {JLPT_LEVELS.map((l) => (
        <Link
          key={l}
          href={href(l)}
          aria-current={l === data.level ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full border px-4 text-[length:var(--text-sm)] font-semibold",
            l === data.level ? "border-transparent bg-foreground text-background" : "border-border bg-card hover:bg-surface-1",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}

export function SpeakingIntro({ data }: { data: SpeakingDashboardData }) {
  const drafts = data.library.some((c) => c.draft);
  return (
    <div className="mb-8 space-y-3">
      <p className="text-[length:var(--text-sm)] text-muted-foreground">
        The JLPT assesses spoken replies through listening questions. Quick response appears at N5–N1 and verbal expression at N5–N3. The official{" "}
        <a href={CAN_DO_URL} className="font-semibold text-link underline underline-offset-4" target="_blank" rel="noreferrer">
          JLPT Can-do list
        </a>{" "}
        describes what learners report being able to say. The app scores answer choices and saves your self-assessment. Recordings stay on your device.
      </p>
      {drafts ? (
        <p role="note" className="flex gap-2 rounded-lg border border-border bg-warning-soft px-4 py-3 text-[length:var(--text-sm)]">
          <FileClock size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          These exercises are AI drafts awaiting a Japanese editor&apos;s review. Practise them freely — they count towards your Can-do progress once reviewed
          {data.preview ? " (preview: drafts count now)" : ""}.
        </p>
      ) : null}
    </div>
  );
}

export function SpeakingResume({ data }: { data: SpeakingDashboardData }) {
  const first = data.library[0];
  const target = data.resume ?? (first ? { slug: first.slug, title: first.title, kind: first.kind } : null);
  if (!target) return null;
  return (
    <section aria-labelledby="sp-next" className="mb-8 rounded-lg border border-border bg-card p-5 sm:p-6">
      <p className="eyebrow mb-1">
        {data.resume ? (data.library.some(item => item.attempts) ? "Carry on" : "Start here") : "Practise again"} · {data.level}
      </p>
      <h2 id="sp-next" className="font-display text-[length:var(--text-xl)] font-semibold">
        {KIND_INFO[target.kind].en}: {target.title}
      </h2>
      <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
        This week: {data.attemptsThisWeek} {data.attemptsThisWeek === 1 ? "exercise" : "exercises"} · {data.minutesThisWeek} min
      </p>
      <Link href={`/speaking/${target.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent-hover">
        Practise <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}

export function SpeakingProgress({ data }: { data: SpeakingDashboardData }) {
  return (
    <section aria-labelledby="sp-progress" className="mb-8">
      <h2 id="sp-progress" className="mb-1 font-display text-[length:var(--text-lg)] font-semibold">
        Exercises at {data.level}
      </h2>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">
        Practised = tried at least once. Reviewed and comfortable means you met all four self-checks on a reviewed exercise and chose the best reply where applicable.
      </p>
      <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="Progress by exercise type" tabIndex={0}>
        <table className="w-full min-w-[32rem] border-collapse text-left text-[length:var(--text-sm)]">
          <thead className="bg-surface-1">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Exercise</th>
              <th scope="col" className="px-4 py-2 font-semibold">Items</th>
              <th scope="col" className="px-4 py-2 font-semibold">Practised</th>
              <th scope="col" className="px-4 py-2 font-semibold">Reviewed and comfortable</th>
            </tr>
          </thead>
          <tbody>
            {LEVEL_KINDS[data.level].map((k) => {
              const p = data.progress.find((x) => x.kind === k);
              return (
                <tr key={k} className="border-t border-border">
                  <th scope="row" className="px-4 py-2 font-semibold">
                    <Link href={`${href(data.level, k)}#library`} className="hover:underline">
                      {KIND_INFO[k].en} <span lang="ja" className="font-normal text-muted-foreground">{KIND_INFO[k].ja}</span>
                    </Link>
                  </th>
                  <td className="px-4 py-2">
                    {p?.items ?? 0}
                    <span className="text-muted-foreground"> / target {VOLUME[data.level][k]} {UNIT[k] ?? "items"}</span>
                  </td>
                  <td className="px-4 py-2">{p?.practised ?? 0}</td>
                  <td className="px-4 py-2">{p?.comfortable ?? 0}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function SpeakingWeak({ data }: { data: SpeakingDashboardData }) {
  if (!data.weak.length) return null;
  return (
    <section aria-labelledby="sp-weak" className="mb-8 rounded-lg border border-border bg-card p-5">
      <h2 id="sp-weak" className="mb-2 flex items-center gap-2 font-display text-[length:var(--text-lg)] font-semibold">
        <TriangleAlert size={18} aria-hidden="true" /> Worth more practice
      </h2>
      <ul className="space-y-1">
        {data.weak.map((w) => (
          <li key={w.kind}>
            <Link href={`${href(data.level, w.kind)}#library`} className="inline-flex min-h-11 items-center font-semibold hover:underline">
              {KIND_INFO[w.kind].en}
            </Link>{" "}
            <span className="text-[length:var(--text-sm)] text-muted-foreground">
              — comfortable in {Math.round(w.share * 100)}% of {w.rated} tries
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STATUS = {
  comfortable: { icon: CircleCheck, text: "Comfortable" },
  practised: { icon: CircleDot, text: "Practised" },
  "not-started": { icon: Circle, text: "Not started" },
  none: { icon: Circle, text: "No role-play yet" },
} as const;

export function CanDoList({ data }: { data: SpeakingDashboardData }) {
  return (
    <section aria-labelledby="sp-cando" className="mb-8">
      <h2 id="sp-cando" className="mb-1 font-display text-[length:var(--text-lg)] font-semibold">
        What you can say at {data.level}
      </h2>
      <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">
        H-Bridge groups these self-assessment goals by practice level.
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {data.canDo.filter(c => c.level === data.level).map((c) => {
          const s = STATUS[c.status];
          const own = c.items.find((i) => i.level === c.level) ?? c.items[0];
          return (
            <li key={c.id} className={cn("flex items-start gap-3 rounded-lg border border-border p-3", c.level === data.level && "bg-surface-1")}>
              <s.icon size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
              <div>
                <p className="text-[length:var(--text-sm)] font-semibold">
                  {c.level} · {c.summary}
                </p>
                <p className="text-[length:var(--text-xs)] text-muted-foreground">
                  {s.text}
                  {own ? (
                    <>
                      {" · "}
                      <Link href={`/speaking/${own.slug}`} className="font-semibold text-link hover:underline">
                        {own.title}
                      </Link>
                    </>
                  ) : null}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function SpeakingLibrary({ data, page = 1 }: { data: SpeakingDashboardData; page?: number }) {
  const pageSize = 18;
  const pages = Math.max(1, Math.ceil(data.library.length / pageSize));
  const current = Number.isFinite(page) ? Math.min(pages, Math.max(1, Math.floor(page))) : 1;
  const cards = data.library.slice((current - 1) * pageSize, current * pageSize);
  const pageHref = (number: number) => `${href(data.level, data.kind)}&page=${number}#library`;

  return (
    <section id="library" aria-labelledby="sp-lib" className="mb-8">
      <h2 id="sp-lib" className="mb-3 font-display text-[length:var(--text-lg)] font-semibold">
        {data.kind ? KIND_INFO[data.kind].en : "Exercise library"}
      </h2>
      <nav aria-label="Exercise type" className="mb-4 flex flex-wrap gap-2">
        <Link href={`${href(data.level)}#library`} aria-current={!data.kind ? "true" : undefined} className={cn("inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[length:var(--text-sm)]", !data.kind && "bg-foreground text-background")}>
          All
        </Link>
        {LEVEL_KINDS[data.level].map((k) => (
          <Link
            key={k}
            href={`${href(data.level, k)}#library`}
            aria-current={data.kind === k ? "true" : undefined}
            className={cn("inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[length:var(--text-sm)]", data.kind === k && "bg-foreground text-background")}
          >
            {KIND_INFO[k].en}
          </Link>
        ))}
      </nav>
      {data.library.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.slug}>
              <Link href={`/speaking/${c.slug}`} className="block h-full rounded-lg border border-border bg-card p-4 hover:bg-surface-1">
                <p className="eyebrow">
                  {KIND_INFO[c.kind].en}
                  {UNIT[c.kind] ? ` · ${c.promptCount} ${UNIT[c.kind]}` : ""}
                </p>
                <ReadingText text={c.titleJa} as="p" className="mt-1 text-[length:var(--text-md)] font-semibold" />
                <p className="text-[length:var(--text-sm)]">{c.title}</p>
                <p className="mt-1 text-[length:var(--text-xs)] text-muted-foreground">{c.purpose}</p>
                <p className="mt-2 flex flex-wrap gap-2 text-[length:var(--text-xs)] font-semibold">
                  {c.comfortable ? <span>{c.draft ? "Self-rated comfortable" : "✓ Comfortable"}</span> : c.attempts ? <span>Practised {c.attempts}×</span> : <span className="text-muted-foreground">New</span>}
                  {c.draft ? <span className="text-muted-foreground">· Draft</span> : null}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-muted-foreground">
          No {data.level} {data.kind ? KIND_INFO[data.kind].en.toLowerCase() : "speaking"} exercises are available.
        </p>
      )}
      {pages > 1 && <nav aria-label="Library pages" className="mt-4 flex items-center justify-between gap-3 text-sm">
        {current > 1 ? <Link href={pageHref(current - 1)} className="inline-flex min-h-11 items-center text-link">Previous</Link> : <span />}
        <span>Page {current} of {pages}</span>
        {current < pages ? <Link href={pageHref(current + 1)} className="inline-flex min-h-11 items-center text-link">Next</Link> : <span />}
      </nav>}
    </section>
  );
}
