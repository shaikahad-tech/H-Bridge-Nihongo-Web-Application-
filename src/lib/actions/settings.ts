"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { UserSettingsSchema, writeUserSettings } from "@/lib/firebase/user-settings";

/** Persist learner preferences to the signed-in learner’s Firestore document. */
const SettingsSchema = UserSettingsSchema.extend({
  dailyGoalMinutes: z.coerce.number().int().min(5).max(240),
  fontScale: z.coerce.number().min(0.9).max(1.3),
});

export type SettingsResult = { ok: true } | { ok: false; error: string };

export async function saveSettings(formData: FormData): Promise<SettingsResult> {
  // Unchecked checkboxes are absent from FormData, so coerce presence to boolean.
  const parsed = SettingsSchema.safeParse({
    displayName: formData.get("displayName"),
    dailyGoalMinutes: formData.get("dailyGoalMinutes"),
    preferredStudyTime: formData.get("preferredStudyTime") ?? "",
    furiganaByDefault: formData.get("furiganaByDefault") === "on",
    reducedMotion: formData.get("reducedMotion") === "on",
    highContrast: formData.get("highContrast") === "on",
    fontScale: formData.get("fontScale"),
    currentLevel: formData.get("currentLevel"),
    targetLevel: formData.get("targetLevel"),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Those settings look invalid." };
  }
  const v = parsed.data;

  try {
    await writeUserSettings(v);
  } catch {
    return { ok: false, error: "Firebase could not save your settings. Please retry." };
  }

  // Home, Profile and Settings all read these records.
  revalidatePath("/");
  revalidatePath("/profile");
  revalidatePath("/settings");
  return { ok: true };
}
