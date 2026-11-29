import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { examAnnotated, plainOf } from "@/lib/reading/annotate";
import { LEGACY_BY_SLUG } from "@/lib/reading/content/reconciliation";
import { examInstruction } from "@/lib/reading/instructions";
import { kanjiLevelOf } from "@/lib/reading/levels";
import { getAttemptResult, getReaderPassage } from "@/lib/reading/queries";
import { SetupNotice } from "@/components/common/SetupNotice";
import { PassageReader } from "@/components/reading/PassageReader";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mode?: string; attempt?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await safeQuery(() => getReaderPassage(routeParams.slug, null), null);
  return { title: data ? `${plainOf(data.titleJa)} · Reading` : "Reading" };
}

export default async function ReadingPassagePage({ params, searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  
  const routeParams = await params;
  // Old Reading Room links: drills moved to Study, short samples to the library.
  const legacy = LEGACY_BY_SLUG.get(routeParams.slug);
  if (legacy) permanentRedirect(legacy.redirect);

  const userId = await getCurrentFirebaseUid().catch(() => null);
  const { data: passage, ok } = await safeQuery(() => getReaderPassage(routeParams.slug, userId), null);
  if (!ok) return <SetupNotice />;
  if (!passage) notFound();

  const attempt = resolvedSearchParams.attempt && userId ? await getAttemptResult(resolvedSearchParams.attempt, userId) : null;
  const initialResult = attempt && attempt.slug === passage.slug ? attempt : null;
  const text = examInstruction(passage.level, passage.format);

  return (
    <div className="mx-auto max-w-6xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-[length:var(--text-sm)]">
        <Link href={`/reading?level=${passage.level}`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
          ← Reading · {passage.level}
        </Link>
      </nav>
      <PassageReader
        passage={passage}
        initialMode={resolvedSearchParams.mode === "exam" ? "exam" : "study"}
        initialResult={initialResult}
        instruction={{ text, textExam: examAnnotated(text, passage.level, kanjiLevelOf) }}
      />
    </div>
  );
}
