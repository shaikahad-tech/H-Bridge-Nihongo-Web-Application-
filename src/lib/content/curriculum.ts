import { getFirestore } from "firebase-admin/firestore";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import { readStudyLesson, readStudyRefs, readStudySummary } from "@/lib/firebase/study-catalog";
import type { JlptLevel } from "@/lib/types";

export interface LessonSummary {
  id: string;
  slug: string;
  title: string;
  objective: string | null;
  kind: string;
  estMinutes: number;
  /** Items this lesson teaches that exist in the content graph. */
  taught: number;
  /** Of those, how many the learner has started reviewing. */
  started: number;
  /** Of those, how many are past the mastery line. */
  mastered: number;
}

export interface UnitSummary {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  lessons: LessonSummary[];
}

export interface CourseSummary {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  level: JlptLevel | null;
  units: UnitSummary[];
}

export async function getCurriculum(uid: string | null): Promise<CourseSummary[]> {
  const [courses, refs, review] = await Promise.all([
    readStudySummary(),
    uid ? readStudyRefs() : Promise.resolve(null),
    uid ? getFirestore(getFirebaseAdminApp()).collection("users").doc(uid).collection("reviewItems").where("itemType", "in", ["KANJI", "VOCABULARY"]).select("itemType", "card.prompt", "reps", "mastery").get() : Promise.resolve(null),
  ]);
  if (!uid || !refs || !review) return courses;
  const state = new Map<string, { reps: number; mastery: number }>();
  for (const doc of review.docs) {
    const item = doc.data();
    const prompt = item.card?.prompt;
    const key = item.itemType === "KANJI" ? `k:${prompt}` : item.itemType === "VOCABULARY" ? `v:${prompt}` : null;
    if (key && typeof item.reps === "number" && typeof item.mastery === "number") {
      state.set(key, { reps: item.reps, mastery: item.mastery });
    }
  }
  return courses.map((course) => ({ ...course, units: course.units.map((unit) => ({
    ...unit, lessons: unit.lessons.map((lesson) => {
      const keys = refs[lesson.id];
      if (!keys || keys.length !== lesson.taught) throw new Error(`Study reference mismatch: ${lesson.id}`);
      return { ...lesson,
        started: keys.filter((key) => (state.get(key)?.reps ?? 0) > 0).length,
        mastered: keys.filter((key) => (state.get(key)?.mastery ?? 0) >= 0.8).length };
    }),
  })) }));
}

export interface ResolvedQuizQuestion {
  prompt: string;
  choices: string[];
  answerIndex: number;
  explain?: string;
}

export type ResolvedBlock =
  | { kind: "prose"; text: string }
  | { kind: "callout"; tone: string; title: string; text: string }
  | { kind: "kana-table"; rows: { literal: string; romaji: string }[] }
  | {
      kind: "kanji-card";
      items: {
        literal: string;
        meanings: string[];
        on: string | null;
        kun: string | null;
        strokeCount: number;
        jlpt: JlptLevel | null;
      }[];
    }
  | { kind: "vocab-list"; items: { word: string; reading: string; meanings: string[] }[] }
  | {
      kind: "grammar-point";
      point: {
        slug: string;
        title: string;
        structure: string;
        summary: string;
        explanation: string;
        jlpt: JlptLevel | null;
      } | null;
    }
  | { kind: "example"; items: { japanese: string; furigana: string | null; english: string }[] }
  | { kind: "browse"; href: string; label: string; sublabel: string | null }
  | { kind: "quiz"; questions: ResolvedQuizQuestion[] }
  | {
      /** A sentence set re-homed from the old Reading Room (Grammar in context). */
      kind: "passage";
      titleJa: string;
      paragraphs: { html: string; english: string }[];
      paragraphsB: { html: string; english: string }[];
      labelA: string | null;
      labelB: string | null;
    }
  | { kind: "vocab-key"; words: { word: string; reading: string; meaning: string }[] }
  | { kind: "unknown" };

export interface LessonDetail {
  id: string;
  slug: string;
  title: string;
  objective: string | null;
  kind: string;
  estMinutes: number;
  courseSlug: string;
  courseTitle: string;
  unitTitle: string;
  blocks: ResolvedBlock[];
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

export async function getLesson(courseSlug: string, lessonSlug: string): Promise<LessonDetail | null> {
  return readStudyLesson(courseSlug, lessonSlug);
}
