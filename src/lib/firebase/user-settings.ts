import { z } from "zod";
import { currentFirebaseSession } from "./session";

export const UserSettingsSchema = z.object({
  displayName: z.string().trim().min(1).max(60),
  dailyGoalMinutes: z.number().int().min(5).max(240),
  preferredStudyTime: z.enum(["morning", "afternoon", "evening", "night", ""]),
  furiganaByDefault: z.boolean(),
  reducedMotion: z.boolean(),
  highContrast: z.boolean(),
  fontScale: z.number().min(0.9).max(1.3),
  currentLevel: z.enum(["N5", "N4", "N3", "N2", "N1"]),
  targetLevel: z.enum(["N5", "N4", "N3", "N2", "N1"]),
});

export type UserSettings = z.infer<typeof UserSettingsSchema>;

function documentUrl(uid: string) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Firebase project is not configured");
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/users/${encodeURIComponent(uid)}/settings/preferences`;
}

export async function readUserSettings(session = currentFirebaseSession()): Promise<UserSettings | null> {
  const current = await session;
  if (!current) return null;
  const response = await fetch(documentUrl(current.identity.sub), {
    headers: { Authorization: `Bearer ${current.token}` }, cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore settings read failed: ${response.status}`);
  const raw: unknown = await response.json();
  const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(raw);
  return UserSettingsSchema.parse(JSON.parse(envelope.fields.payload.stringValue));
}

export async function writeUserSettings(value: UserSettings): Promise<void> {
  const current = await currentFirebaseSession(true);
  if (!current) throw new Error("No learner is signed in");
  const payload = JSON.stringify(UserSettingsSchema.parse(value));
  const response = await fetch(documentUrl(current.identity.sub), {
    method: "PATCH",
    headers: { Authorization: `Bearer ${current.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { payload: { stringValue: payload } } }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Firestore settings write failed: ${response.status}`);
}
