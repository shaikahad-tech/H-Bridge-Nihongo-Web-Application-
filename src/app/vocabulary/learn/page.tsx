import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, CircleCheck, Flame } from "lucide-react";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { firestoreVocabularyStudy } from "@/lib/firebase/vocabulary-study";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { VocabularyLearnSession } from "@/components/vocabulary/VocabularyLearnSession";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Learn vocabulary" };

export default async function VocabularyLearnPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const level = JLPT_LEVELS.includes(resolvedSearchParams.level as JlptLevel)
    ? (resolvedSearchParams.level as JlptLevel)
    : "N5";
  const { data, ok } = await safeQuery(async () => {
    const uid = await getCurrentFirebaseUid();
    return uid ? firestoreVocabularyStudy(uid, level) : null;
  }, null);
  if (!ok || !data) return <SetupNotice />;

  const { progress, items } = data;
  const percent = progress.total ? Math.round((progress.mastered / progress.total) * 100) : 0;

  return (
    <div>
      <Link
        href={`/vocabulary?level=${level}`}
        className="mb-5 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={15} /> Vocabulary library
      </Link>

      <PageHeader
        title="Learn vocabulary"
        titleJa="語彙を学ぶ"
        description="A small, focused set: listen first, uncover the meaning, then save the words you want to remember."
      />

      <nav className="mb-6 flex flex-wrap gap-2" aria-label="Vocabulary level">
        {JLPT_LEVELS.map((item) => (
          <Link
            key={item}
            href={`/vocabulary/learn?level=${item}`}
            aria-current={item === level ? "page" : undefined}
            className={cn(
              "rounded-full border border-border px-4 py-2 text-[length:var(--text-sm)] font-semibold",
              item === level ? "border-foreground bg-foreground text-background" : "bg-card hover:bg-surface-1",
            )}
          >
            {item}
          </Link>
        ))}
      </nav>

      <section className="mb-7 grid gap-3 sm:grid-cols-3">
        <div className="surface flex items-center gap-3 p-4">
          <BookOpen size={18} className="text-accent" />
          <span>
            <span className="block text-[length:var(--text-lg)] font-semibold tabular-nums">
              {progress.started}/{progress.total}
            </span>
            <span className="text-[length:var(--text-xs)] text-muted-foreground">started in {level}</span>
          </span>
        </div>
        <div className="surface flex items-center gap-3 p-4">
          <CircleCheck size={18} className="text-accent" />
          <span>
            <span className="block text-[length:var(--text-lg)] font-semibold tabular-nums">{percent}%</span>
            <span className="text-[length:var(--text-xs)] text-muted-foreground">mastered</span>
          </span>
        </div>
        <div className="surface flex items-center gap-3 p-4">
          <Flame size={18} className="text-accent" />
          <span>
            <span className="block text-[length:var(--text-lg)] font-semibold tabular-nums">{progress.due}</span>
            <span className="text-[length:var(--text-xs)] text-muted-foreground">ready to review</span>
          </span>
        </div>
      </section>

      {items.length ? (
        <VocabularyLearnSession items={items} />
      ) : (
        <EmptyState
          title={`No ${level} words are available yet`}
          description="Import the vocabulary corpus, then come back for a focused learning set."
        />
      )}
    </div>
  );
}
