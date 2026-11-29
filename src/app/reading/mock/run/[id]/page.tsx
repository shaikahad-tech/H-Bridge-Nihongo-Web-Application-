import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getFirestoreMockStatus } from "@/lib/firebase/reading-mocks";
import { safeQuery } from "@/lib/safe-query";
import { examAnnotated } from "@/lib/reading/annotate";
import { examInstruction } from "@/lib/reading/instructions";
import { kanjiLevelOf } from "@/lib/reading/levels";
import { getMockRun } from "@/lib/reading/queries";
import { SetupNotice } from "@/components/common/SetupNotice";
import { MockRunner } from "@/components/reading/MockRunner";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mock reading section" };

export default async function MockRunPage({ params }: { params: Promise<{ id: string }> }) {
  const routeParams = await params;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  if (!userId) notFound();
  const { data: run, ok } = await safeQuery(() => getMockRun(routeParams.id, userId), null);
  if (!ok) return <SetupNotice />;
  if (!run) {
    // Already handed in → its results; another learner's or unknown → 404.
    const status = await getFirestoreMockStatus(userId, routeParams.id);
    if (status === "FINISHED") redirect(`/reading/mock/result/${routeParams.id}`);
    notFound();
  }
  const instructions: Record<string, { text: string; textExam: string }> = {};
  for (const p of run.passages) {
    const text = examInstruction(run.level, p.passage.format);
    instructions[p.passage.format] = { text, textExam: examAnnotated(text, run.level, kanjiLevelOf) };
  }
  return (
    <div className="mx-auto max-w-6xl">
      <MockRunner run={run} instructions={instructions} />
    </div>
  );
}
