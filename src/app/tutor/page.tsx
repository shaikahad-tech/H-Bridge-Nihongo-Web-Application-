import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Sparkles, WifiOff } from "lucide-react";
import { getFirestore } from "firebase-admin/firestore";
import { currentFirebaseSession } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { firestoreGrammarReference } from "@/lib/firebase/grammar-catalog";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { TutorConsole, type TutorTopic } from "@/components/tutor/TutorConsole";

export const metadata: Metadata = { title: "Tutor" };

export default async function TutorPage() {
  const session = currentFirebaseSession();
  const uid = (await session)?.identity.sub;
  if (!uid) redirect("/login");
  // Whether the LLM is configured is a server-side fact; surface it honestly
  // rather than letting the learner wonder why answers look mechanical.
  const live =
    Boolean(process.env.ANTHROPIC_API_KEY) && (process.env.LLM_PROVIDER ?? "anthropic") !== "none";

  const { data, ok } = await safeQuery(async () => {
    const [settings, items, grammar] = await Promise.all([
      readUserSettings(session),
      getFirestore(getFirebaseAdminApp()).collection("users").doc(uid)
        .collection("reviewItems").where("skillArea", "==", "KANJI").orderBy("mastery").limit(12)
        .select("literal", "meanings", "card.prompt", "card.answer").get(),
      firestoreGrammarReference({ page: 1 }),
    ]);
    const level = settings?.currentLevel ?? "N5";

    // Topics the learner is actually working on: kanji from their queue first,
    // then the grammar points in the corpus.
    const topics: TutorTopic[] = [
      ...(items?.docs ?? [])
        .map((doc) => ({ literal: doc.get("literal") ?? doc.get("card.prompt"),
          meanings: doc.get("meanings") ?? [doc.get("card.answer")].filter(Boolean) }))
        .filter((item) => typeof item.literal === "string" && Array.isArray(item.meanings))
        .map((item) => ({
          itemType: "KANJI" as const,
          itemRef: item.literal as string,
          label: item.literal as string,
          sub: (item.meanings as string[]).slice(0, 2).join(", "),
        })),
      ...grammar.items.slice(0, 12).map((g) => ({
        itemType: "GRAMMAR" as const,
        itemRef: g.slug,
        label: g.title,
        sub: g.summary,
      })),
    ];

    return { topics, level };
  }, null);

  if (!ok || !data) return <SetupNotice />;

  return (
    <div>
      <PageHeader
        title="Tutor"
        titleJa="先生"
        description="Sit down with a topic. Every answer is retrieved from this app's own content graph first, so explanations match the readings and meanings you're being tested on."
        action={
          live ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[length:var(--text-xs)] font-semibold text-accent">
              <Sparkles size={13} /> Anthropic connected
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[length:var(--text-xs)] text-muted-foreground">
              <WifiOff size={13} /> Offline mode — set ANTHROPIC_API_KEY for full answers
            </span>
          )
        }
      />
      <TutorConsole topics={data.topics} level={data.level} />
    </div>
  );
}
