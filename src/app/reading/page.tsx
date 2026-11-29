import type { Metadata } from "next";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getReadingDashboard, readingLevel } from "@/lib/reading/queries";
import { QUESTION_TYPES, READING_FORMATS, type QuestionType, type ReadingFormat } from "@/lib/reading/standards";
import type { LibraryStatus } from "@/lib/reading/types";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { ReadingStudyPath } from "@/components/reading/ReadingStudyPath";
import {
  FormatProgressTable,
  MockSections,
  ReadingLevels,
  ReadingLibrary,
  ResumeCard,
  WeakSpots,
} from "@/components/reading/ReadingDashboard";

export const metadata: Metadata = { title: "Reading" };
export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ level?: string; format?: string; type?: string; status?: string; collection?: string }>;
}

const pick = <T extends string>(list: readonly T[], v: string | undefined): T | null => (list.includes(v as T) ? (v as T) : null);

export default async function ReadingPage({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const level = await readingLevel(userId, resolvedSearchParams.level).catch(() => "N5" as const);
  const filters = {
    format: pick<ReadingFormat>(READING_FORMATS, resolvedSearchParams.format),
    type: pick<QuestionType>(QUESTION_TYPES, resolvedSearchParams.type),
    status: pick<LibraryStatus>(["unread", "done", "missed"], resolvedSearchParams.status),
    collection: pick(["practice", "mock"] as const, resolvedSearchParams.collection),
  };
  const { data, ok } = await safeQuery(() => getReadingDashboard(userId, level, filters), null);
  if (!ok || !data) return <SetupNotice />;

  return (
    <div>
      <PageHeader
        title="Reading"
        titleJa="読解"
        description="Build reading skills from N5 to N1. Learn with furigana, translations and word lookup, then practise independently with Japanese questions and evidence-based answer explanations."
      />
      <ReadingLevels data={data} />
      {data.totals.passages ? (
        <>
          <ResumeCard data={data} />
          <ReadingStudyPath data={data} />
          <FormatProgressTable data={data} />
          <WeakSpots data={data} />
          <MockSections data={data} />
          <ReadingLibrary data={data} filters={filters} />
        </>
      ) : (
        <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-base)] text-muted-foreground">
          No {data.level} passages are available yet. Choose another level to continue practising.
        </p>
      )}
    </div>
  );
}
