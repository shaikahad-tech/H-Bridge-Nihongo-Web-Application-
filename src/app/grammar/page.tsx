import type { Metadata } from "next";
import Link from "next/link";
import { TRACK_LEVELS } from "@/lib/grammar/content";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { safeQuery } from "@/lib/safe-query";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getGrammarDashboard, listGrammarReference, type ReferenceFilters } from "@/lib/grammar/queries";
import type { PointState } from "@/lib/grammar/progress";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { GrammarDashboard, ReferenceBrowser } from "@/components/grammar/GrammarDashboard";

export const metadata: Metadata = { title: "Grammar" };

const STATES: PointState[] = ["not-started", "learning", "ready-to-review", "retained"];

/**
 * Grammar home (spec §3): resume card, level selector, tracks, weak areas —
 * then the reference browser, which keeps the old catalogue use case.
 */
export default async function GrammarHome({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; level?: string; q?: string; category?: string; form?: string; register?: string; state?: string; page?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const level = JLPT_LEVELS.includes(resolvedSearchParams.level as JlptLevel) ? (resolvedSearchParams.level as JlptLevel) : undefined;
  const filters: ReferenceFilters = {
    q: resolvedSearchParams.q?.trim().slice(0, 100) || undefined,
    category: resolvedSearchParams.category || undefined,
    form: resolvedSearchParams.form || undefined,
    register: resolvedSearchParams.register || undefined,
    state: STATES.includes(resolvedSearchParams.state as PointState) ? (resolvedSearchParams.state as PointState) : undefined,
    page: Math.max(1, Number(resolvedSearchParams.page ?? 1) || 1),
  };
  const view = resolvedSearchParams.view === "reference" ||
    (resolvedSearchParams.view !== "learn" && level !== undefined && !TRACK_LEVELS.includes(level)) ||
    (resolvedSearchParams.view !== "learn" && ["q", "category", "form", "register", "state", "page"].some((key) => Boolean(resolvedSearchParams[key as keyof typeof resolvedSearchParams])))
    ? "reference" : "learn";

  const { data } = await safeQuery(async () => {
    const userId = await getCurrentFirebaseUid();
    if (view === "reference") {
      const selectedLevel = level ?? (await readUserSettings().catch(() => null))?.currentLevel ?? "N5";
      const reference = await listGrammarReference(userId, { ...filters, level: selectedLevel });
      return { level: selectedLevel, reference, dashboard: null };
    }
    const dashboard = await getGrammarDashboard(userId, level);
    return { level: dashboard.level, dashboard, reference: null };
  }, null);
  if (!data) return <SetupNotice />;
  const viewHref = (target: string) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(resolvedSearchParams)) {
      if (value) params.set(key, value);
    }
    params.set("level", data.level);
    params.set("view", target);
    return `/grammar?${params.toString()}`;
  };

  return (
    <div>
      <PageHeader
        title="Grammar"
        titleJa="文法"
        description="Learn a few patterns at a time, practise with feedback on every answer, and keep them with spaced review."
      />
      <nav aria-label="Grammar views" className="mb-6 flex gap-2">
        {(["learn", "reference"] as const).map((target) => (
          <Link key={target} href={viewHref(target)} aria-current={view === target ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-5 py-2 font-semibold ${view === target ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
            {target === "learn" ? "Learn" : "Reference"}
          </Link>
        ))}
      </nav>
      <div className="grid gap-10">
        {data.dashboard ? <GrammarDashboard d={data.dashboard} /> : null}
        {data.reference ? <ReferenceBrowser level={data.level} filters={filters} result={data.reference} /> : null}
      </div>
    </div>
  );
}
