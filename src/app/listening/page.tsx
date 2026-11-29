import type { Metadata } from "next";
import Link from "next/link";
import { Headphones, Clock, MessageSquare } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { listeningProgress, type ListeningType } from "@/lib/content/listening";
import { listFirestoreListening } from "@/lib/firebase/listening-catalog";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { LevelTabs } from "@/components/common/LevelTabs";
import { Card } from "@/components/ui/Card";
import { JlptBadge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Listening" };

// The JLPT 聴解 format ladder, in learning order, with a plain-English gloss.
const FORMAT_ORDER: ListeningType[] = [
  "課題理解",
  "ポイント理解",
  "概要理解",
  "発話表現",
  "即時応答",
  "統合理解",
];
const FORMAT_LABEL: Record<ListeningType, { en: string; hint: string }> = {
  課題理解: { en: "Task comprehension", hint: "Listen, then decide what the person should do" },
  ポイント理解: { en: "Point comprehension", hint: "Catch one key detail — when, why, how much" },
  概要理解: { en: "Gist comprehension", hint: "Grasp the overall point of a talk or announcement" },
  発話表現: { en: "Verbal expression", hint: "See the situation, choose what to say" },
  即時応答: { en: "Quick response", hint: "Hear one line, pick the natural reply" },
  統合理解: { en: "Integrated comprehension", hint: "Follow a longer exchange with several facts" },
};

export default async function ListeningPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const level = JLPT_LEVELS.includes(resolvedSearchParams.level as JlptLevel)
    ? (resolvedSearchParams.level as JlptLevel)
    : undefined;
  const [catalogue, userId] = await Promise.all([
    safeQuery(() => listFirestoreListening(level), []),
    getCurrentFirebaseUid().catch(() => null),
  ]);
  const { data, ok } = catalogue;
  if (!ok) return <SetupNotice />;
  const { data: progress } = await safeQuery(
    () => userId ? listeningProgress(data.map(item => item.slug)) : Promise.resolve(new Map()),
    new Map<string, { correct: number; total: number }>(),
  );

  const levelGroups = JLPT_LEVELS.map((l) => {
    const items = data.filter((p) => p.jlpt === l);
    const formats = FORMAT_ORDER.map((t) => ({
      type: t,
      items: items.filter((p) => p.listeningType === t),
    })).filter((f) => f.items.length > 0);
    return { level: l, total: items.length, formats };
  }).filter((g) => g.total > 0);

  return (
    <div>
      <PageHeader
        title="Listening"
        titleJa="聴解"
        description="Build listening skills by level and question type. Start with audio-first practice, then review the Japanese transcript, translation and answer explanation."
      />
      <LevelTabs basePath="/listening" active={level} />
      <p className="mb-6 text-sm text-muted-foreground">
        Practise with full listening sections and recordings from the{" "}
        <a href="https://www.jlpt.jp/e/samples/sampleindex.html" className="font-medium text-link underline underline-offset-4">
          official JLPT workbooks
        </a>.
      </p>

      {levelGroups.length ? (
        <div className="space-y-12">
          {levelGroups.map((g) => (
            <section key={g.level}>
              <div className="mb-5 flex items-center gap-2.5">
                <JlptBadge level={g.level} />
                <h2 className="text-[length:var(--text-lg)] font-semibold tracking-display">
                  {g.level}
                </h2>
                <span className="text-[length:var(--text-sm)] text-muted-foreground">
                  {g.total} exercises{userId ? ` · ${g.formats.flatMap(format => format.items).filter(item => progress.has(item.slug)).length} attempted` : ""}
                </span>
              </div>

              <div className="space-y-7">
                {g.formats.map((f) => (
                  <div key={f.type}>
                    <div className="mb-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="jp text-[length:var(--text-md)] font-semibold">{f.type}</h3>
                      <span className="text-[length:var(--text-sm)] font-medium text-foreground">
                        {FORMAT_LABEL[f.type].en}
                      </span>
                      <span className="text-[length:var(--text-sm)] text-muted-foreground">
                        · {FORMAT_LABEL[f.type].hint}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {f.items.map((p) => (
                        <Link key={p.slug} href={`/listening/${p.slug}`} className="block">
                          <Card interactive className="h-full">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="jp eyebrow mb-1">{p.titleJa}</div>
                                <h4 className="text-[length:var(--text-md)] font-semibold">
                                  {p.title}
                                </h4>
                              </div>
                              <span className="jp shrink-0 rounded-full bg-surface-1 px-2.5 py-0.5 text-[length:var(--text-2xs)] font-semibold text-muted-foreground">
                                {p.listeningType}
                              </span>
                            </div>
                            {p.summary ? (
                              <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">
                                {p.summary}
                              </p>
                            ) : null}
                            <div className="mt-4 flex items-center gap-4 text-[length:var(--text-2xs)] text-muted-foreground">
                              <span className="inline-flex items-center gap-1">
                                <Clock size={12} /> {p.minutes} min
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MessageSquare size={12} /> {p.lines} lines
                              </span>
                              {progress.has(p.slug) ? (
                                <span className="ml-auto">Latest {progress.get(p.slug)!.correct}/{progress.get(p.slug)!.total}</span>
                              ) : <Headphones size={13} className="ml-auto" />}
                            </div>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Headphones size={28} />}
          title={level ? `No ${level} listening yet` : "No listening exercises yet"}
          description="No listening lessons are available right now. Please check back soon."
        />
      )}
    </div>
  );
}
