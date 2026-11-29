import type { Metadata } from "next";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getSpeakingDashboard, parseKind, speakingLevel } from "@/lib/speaking/queries";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { CanDoList, SpeakingIntro, SpeakingLevels, SpeakingLibrary, SpeakingProgress, SpeakingPracticePath, SpeakingResume, SpeakingWeak } from "@/components/speaking/SpeakingDashboard";

export const metadata: Metadata = { title: "Speaking" };
export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ level?: string; kind?: string; page?: string }>;
}

export default async function SpeakingPage({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const level = await speakingLevel(userId, resolvedSearchParams.level).catch(() => "N5" as const);
  const { data, ok } = await safeQuery(() => getSpeakingDashboard(userId, level, parseKind(resolvedSearchParams.kind)), null);
  if (!ok || !data) return <SetupNotice />;

  return (
    <div>
      <PageHeader
        title="Speaking"
        titleJa="会話"
        description="Practise Japanese aloud with model audio, guided conversations and exercises from N5 through N1."
      />
      <SpeakingLevels data={data} />
      <SpeakingResume data={data} />
      <SpeakingPracticePath data={data} />
      <SpeakingLibrary data={data} page={Number(resolvedSearchParams.page)} />
      <SpeakingWeak data={data} />
      <SpeakingProgress data={data} />
      <CanDoList data={data} />
      <SpeakingIntro data={data} />
    </div>
  );
}
