import Link from "next/link";
import type { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreKanjiPage } from "@/lib/firebase/kanji-catalog";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { KanjiCard } from "@/components/kanji/KanjiCard";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Kanji" };

const PAGE_SIZE = 120;

function parseLevel(v?: string): JlptLevel | undefined {
  return JLPT_LEVELS.includes(v as JlptLevel) ? (v as JlptLevel) : undefined;
}

export default async function KanjiPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string; page?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const level = parseLevel(resolvedSearchParams.level);
  const page = Math.max(1, Number(resolvedSearchParams.page ?? 1) || 1);

  const { data } = await safeQuery(
    () => getFirestoreKanjiPage({ level, study: !level, take: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE }),
    null,
  );

  if (!data) return <SetupNotice />;

  const pages = Math.max(1, Math.ceil(data.count / PAGE_SIZE));
  const href = (opts: { level?: JlptLevel; page?: number }) => {
    const sp = new URLSearchParams();
    if (opts.level) sp.set("level", opts.level);
    if (opts.page && opts.page > 1) sp.set("page", String(opts.page));
    const s = sp.toString();
    return s ? `/kanji?${s}` : "/kanji";
  };

  return (
    <div>
      <PageHeader
        title="Kanji"
        titleJa="漢字"
        description={`${data.counts.study.toLocaleString()} kanji across N5–N1, each with full stroke-order practice.`}
      />

      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        {JLPT_LEVELS.map((l) => (
          <FilterTab
            key={l}
            href={href({ level: l })}
            active={level === l}
            label={l}
            count={data.counts[l] ?? 0}
          />
        ))}
      </div>

      <p className="mb-4 text-[length:var(--text-sm)] font-semibold text-muted-foreground">
        {data.count.toLocaleString()} kanji
        {level ? ` · JLPT ${level}` : " · N5–N1"}
        {pages > 1 ? ` · page ${page} of ${pages}` : ""}
      </p>

      {data.list.length ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {data.list.map((k) => (
              <KanjiCard key={k.id} kanji={k} />
            ))}
          </div>

          {pages > 1 ? (
            <nav className="mt-6 flex items-center justify-between gap-3">
              {page > 1 ? (
                <Link
                  href={href({ level, page: page - 1 })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm transition-all duration-base ease-standard hover:bg-surface-1"
                >
                  <ChevronLeft size={15} /> Previous
                </Link>
              ) : (
                <span />
              )}
              {page < pages ? (
                <Link
                  href={href({ level, page: page + 1 })}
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
          title="No kanji here yet"
          description="Run npm run import -- all to load the full kanji corpus."
        />
      )}
    </div>
  );
}

function FilterTab({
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
