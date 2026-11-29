import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { getFirebaseAdminApp } from "./admin";
import { currentFirebaseSession } from "./session";
import { readUserSettings } from "./user-settings";

const Level = z.enum(["N5", "N4", "N3", "N2", "N1"]);
const Learner = z.object({
  currentLevel: Level.default("N5"), targetLevel: Level.default("N4"),
  targetDate: z.string().datetime().nullable().optional(),
  streakDays: z.number().default(0), longestStreak: z.number().default(0),
  xp: z.number().default(0), reviewAccuracy: z.number().default(0),
  retentionRate: z.number().default(0), readingWpm: z.number().default(0),
  skillMastery: z.record(z.string(), z.unknown()).default({}), weakAreas: z.array(z.string()).default([]),
});

async function learnerRecords(sessionRead: ReturnType<typeof currentFirebaseSession>) {
  const session = await sessionRead;
  if (!session) return null;
  const root = getFirestore(getFirebaseAdminApp()).collection("users").doc(session.identity.sub);
  const [progress, settings] = await Promise.all([
    root.collection("state").doc("progress").get(), readUserSettings(sessionRead),
  ]);
  const state = Learner.parse(progress.data()?.learnerState ?? {});
  return {
    root,
    learner: { ...state, currentLevel: settings?.currentLevel ?? state.currentLevel,
      targetLevel: settings?.targetLevel ?? state.targetLevel,
      targetDate: state.targetDate ? new Date(state.targetDate) : null },
    displayName: settings?.displayName ?? session.identity.email.split("@")[0] ?? "Learner",
  };
}

async function count(query: FirebaseFirestore.Query) {
  return (await query.count().get()).data().count;
}

export async function getFirestoreHomeSummary(session = currentFirebaseSession()) {
  const records = await learnerRecords(session);
  if (!records) return null;
  const items = records.root.collection("reviewItems");
  const now = new Date();
  const [due, learning, fresh, masteredKanji, recent] = await Promise.all([
    count(items.where("suspended", "==", false).where("dueAt", "<=", now)),
    count(items.where("status", "==", "LEARNING")),
    count(items.where("status", "==", "NEW")),
    count(items.where("skillArea", "==", "KANJI").where("mastery", ">=", 0.8)),
    items.where("itemType", "==", "KANJI").orderBy("lastReviewedAt", "desc").limit(6).get(),
  ]);
  return {
    learner: records.learner, displayName: records.displayName,
    due, learning, fresh, masteredKanji,
    recentKanji: recent.docs.map((doc) => doc.data()).filter((item) =>
      item.lastReviewedAt && typeof item.literal === "string" && Array.isArray(item.meanings)
    ).map((item) => ({ literal: item.literal as string, meanings: item.meanings as string[], mastery: item.mastery as number })),
  };
}

export async function getFirestoreProfileStats(session = currentFirebaseSession()) {
  const records = await learnerRecords(session);
  if (!records) return null;
  const items = records.root.collection("reviewItems");
  const weekAgo = new Date(Date.now() - 7 * 86_400_000);
  const [totalItems, mastered, due, reviews7, sessions] = await Promise.all([
    count(items),
    count(items.where("mastery", ">=", 0.8)),
    count(items.where("suspended", "==", false).where("dueAt", "<=", new Date())),
    count(records.root.collection("reviewLogs").where("reviewedAt", ">=", weekAgo)),
    count(records.root.collection("reviewSessions")),
  ]);
  return { learner: records.learner, displayName: records.displayName, totalItems, mastered, due, reviews7, sessions };
}
