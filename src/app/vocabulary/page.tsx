import type { Metadata } from "next";
import Link from "next/link";
import { Search, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreVocabularyCounts, listFirestoreVocabulary } from "@/lib/firebase/vocabulary-catalog";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { JlptBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Vocabulary" };

const PAGE_SIZE = 60;

export default async function VocabularyPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string; q?: string; page?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const level = JLPT_LEVELS.includes(resolvedSearchParams.level as JlptLevel)
    ? (resolvedSearchParams.level as JlptLevel)
    : undefined;
  const q = resolvedSearchParams.q?.trim() || undefined;
  const page = Math.max(1, Number(resolvedSearchParams.page ?? 1) || 1);

  const { data } = await safeQuery(async () => {
    const [list, counts] = await Promise.all([
      listFirestoreVocabulary({ level, search: q, take: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, tagged: true }),
      getFirestoreVocabularyCounts(),
    ]);
    return { list, counts };
  }, null);
  if (!data) return <SetupNotice />;
  const { list, counts } = data;

  const jlptTotal = JLPT_LEVELS.reduce((n, l) => n + (counts[l] ?? 0), 0);
  const pages = Math.max(1, Math.ceil(list.total / PAGE_SIZE));

  const href = (p: number) => {
    const sp = new URLSearchParams();
    if (level) sp.set("level", level);
    if (q) sp.set("q", q);
    if (p > 1) sp.set("page", String(p));
    const s = sp.toString();
    return s ? `/vocabulary?${s}` : "/vocabulary";
  };
  const levelHref = (l?: JlptLevel) => (l ? `/vocabulary?level=${l}` : "/vocabulary");

  return (
    <div>
      <PageHeader
        title="Vocabulary"
        titleJa="語彙"
        description={`${jlptTotal.toLocaleString()} words across N5–N1. Look up anything here, or use Learn for a small, recall-first study set.`}
        action={
          <Link
            href={`/vocabulary/learn${level ? `?level=${level}` : ""}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
          >
            <Sparkles size={16} /> Learn words
          </Link>
        }
      />

      {/* Level tabs — N5 through N1 only */}
      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        {JLPT_LEVELS.map((l) => (
          <LevelTab
            key={l}
            href={levelHref(l)}
            active={level === l}
            label={l}
            count={counts[l] ?? 0}
          />
        ))}
      </div>

      {/* Search */}
      <form action="/vocabulary" method="get" className="mb-5 flex flex-wrap gap-2">
        {level ? <input type="hidden" name="level" value={level} /> : null}
        <label className="relative flex-1 sm:max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search word, reading, or meaning…"
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-3 text-[length:var(--text-sm)] font-medium outline-none placeholder:text-muted-foreground focus:border-accent"
          />
        </label>
        <button
          type="submit"
          className="rounded-full border border-border bg-card px-5 py-2.5 font-display text-[length:var(--text-sm)] font-semibold shadow-sm transition-all duration-base ease-standard hover:bg-surface-1"
        >
          Search
        </button>
      </form>

      {/* Count line */}
      <p className="mb-4 text-[length:var(--text-sm)] font-semibold text-muted-foreground">
        {list.total.toLocaleString()} {list.total === 1 ? "word" : "words"}
        {level ? ` · JLPT ${level}` : " · N5–N1"}
        {q ? ` · "${q}"` : ""}
        {pages > 1 ? ` · page ${page} of ${pages.toLocaleString()}` : ""}
      </p>

      {list.items.length ? (
        <>
          {/* Vocab cards — word, reading, meaning stacked for clarity */}
          <div className="space-y-2">
            {list.items.map((v) => (
              <Link
                key={v.id}
                href={`/vocabulary/${v.id}`}
                className="group flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 transition-all duration-base hover:border-border hover:shadow-sm"
              >
                {/* Word + reading */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span lang="ja" className="jp-serif text-[length:var(--text-xl)] leading-tight">
                      {v.word}
                    </span>
                    <span
                      lang="ja"
                      className="jp text-[length:var(--text-sm)] font-semibold text-muted-foreground"
                    >
                      {v.reading}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[length:var(--text-sm)] text-foreground/80">
                    {v.meanings.slice(0, 3).join("; ")}
                  </p>
                </div>

                {/* Level badge */}
                <JlptBadge level={v.jlpt} />
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {pages > 1 ? (
            <nav className="mt-6 flex items-center justify-between gap-3">
              {page > 1 ? (
                <Link
                  href={href(page - 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm transition-all duration-base ease-standard hover:bg-surface-1"
                >
                  <ChevronLeft size={15} /> Previous
                </Link>
              ) : (
                <span />
              )}
              {page < pages ? (
                <Link
                  href={href(page + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm transition-all duration-base ease-standard hover:bg-surface-1"
                >
                  Next <ChevronRight size={15} />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </>
      ) : (
        <EmptyState
          title={q ? `No matches for "${q}"` : "No vocabulary at this level yet"}
          description={
            q
              ? "Try the kanji itself, the kana reading, or a single English word."
              : "Run npm run import -- all to load vocabulary."
          }
        />
      )}
    </div>
  );
}

function LevelTab({
  href,
  active,
  label,
  count,
}: {
  href: string;
  active: boolean;
  label: string;
  count: number;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold transition-all duration-base ease-standard",
        active ? "border-foreground bg-foreground text-background" : "bg-card hover:bg-surface-1",
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "text-[length:var(--text-2xs)] tabular-nums",
          active ? "opacity-80" : "text-muted-foreground",
        )}
      >
        {count.toLocaleString()}
      </span>
    </Link>
  );
}
