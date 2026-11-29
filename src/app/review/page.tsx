import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { listDueReviewCards } from "@/lib/firebase/review-store";
import { ReviewSession } from "@/components/review/ReviewSession";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Review" };

export default async function ReviewPage({ searchParams }: { searchParams?: Promise<{ only?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const uid = await getCurrentFirebaseUid();
  if (!uid) redirect("/login");
  const only = resolvedSearchParams?.only === "grammar" ? ("GRAMMAR" as const) : resolvedSearchParams?.only === "speaking" ? ("SPEAKING" as const) : undefined;
  const { data } = await safeQuery(() => listDueReviewCards(uid, 40, only), null);

  if (!data) return <SetupNotice />;

  if (!data.length) {
    return (
      <div>
        <PageHeader title="Review" titleJa="復習" />
        <EmptyState
          icon={<CheckCircle2 size={30} />}
          title="All caught up"
          description="Nothing is due right now. Learn new items in Study, or come back when your queue refills."
          action={
            <Link
              href="/kanji"
              className="rounded-full border border-border bg-accent shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] hover:shadow-md"
            >
              Browse kanji
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Review"
        titleJa="復習"
        description={`${data.length} ${only === "GRAMMAR" ? "grammar " : only === "SPEAKING" ? "spoken phrases " : ""}due · press Space to reveal, 1–4 to grade.`}
      />
      <ReviewSession cards={data} />
    </div>
  );
}
