/**
 * The Speaking standard (docs/SPEAKING_AUDIT_AND_SPEC.md, docs/SPEAKING_CHECKLIST.md).
 *
 * The JLPT has no speaking section. Speaking practice here serves the spoken-
 * response listening items the test does have — 発話表現 (N5–N3) and 即時応答
 * (N5–N1) — and the official JLPT Can-do Self-Evaluation List "Speaking",
 * which describes what passers say they can do (a reference, not a syllabus).
 */
import type { JlptLevel } from "@/lib/types";

export const SPEAKING_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

/** Exercise kinds, in the order the dashboard shows them. */
export const SPEAKING_KINDS = [
  "quick-response",
  "verbal-expression",
  "shadowing",
  "pattern",
  "role-play",
  "read-aloud",
  "retell",
  "speech",
  "pronunciation",
] as const;
export type SpeakingKind = (typeof SPEAKING_KINDS)[number];

export const KIND_INFO: Record<SpeakingKind, { ja: string; en: string; db: string; blurb: string }> = {
  "quick-response": { ja: "即時応答", en: "Quick response", db: "QUICK_RESPONSE", blurb: "Hear a line, say your reply at once — then the three exam-style options." },
  "verbal-expression": { ja: "発話表現", en: "What do you say?", db: "VERBAL_EXPRESSION", blurb: "Read the situation, say the right line — then the three exam-style options." },
  shadowing: { ja: "シャドーイング", en: "Shadowing", db: "SHADOWING", blurb: "Speak along with a native-speed model, line by line." },
  pattern: { ja: "口頭練習", en: "Pattern drills", db: "PATTERN", blurb: "Change a sentence aloud: forms, politeness, keigo." },
  "role-play": { ja: "ロールプレイ", en: "Role-plays", db: "ROLE_PLAY", blurb: "Play your part in a real situation, turn by turn." },
  "read-aloud": { ja: "音読", en: "Read aloud", db: "READ_ALOUD", blurb: "Read a passage aloud at a steady pace." },
  retell: { ja: "要約・説明", en: "Retell", db: "RETELL", blurb: "Read or listen, then retell the main points in your own words." },
  speech: { ja: "スピーチ", en: "Short speech", db: "SPEECH", blurb: "Prepare briefly, then give a one-to-two-minute opinion." },
  pronunciation: { ja: "発音", en: "Pronunciation", db: "PRONUNCIATION", blurb: "Hear the difference, then make it: long sounds, っ, ん, pitch." },
};

/** Which kinds each level practises. */
export const LEVEL_KINDS: Record<JlptLevel, SpeakingKind[]> = {
  N5: ["quick-response", "verbal-expression", "shadowing", "pattern", "role-play", "read-aloud", "pronunciation"],
  N4: ["quick-response", "verbal-expression", "shadowing", "pattern", "role-play", "read-aloud", "pronunciation"],
  N3: ["quick-response", "verbal-expression", "shadowing", "pattern", "role-play", "read-aloud", "retell", "pronunciation"],
  N2: ["quick-response", "verbal-expression", "shadowing", "pattern", "role-play", "read-aloud", "retell", "speech", "pronunciation"],
  N1: ["quick-response", "verbal-expression", "shadowing", "pattern", "role-play", "read-aloud", "retell", "speech", "pronunciation"],
};

/**
 * Volume targets per level, in the units the learner answers (decision 4):
 * items for quick-response, verbal-expression, role-play, retell, speech;
 * steps for pattern drills; lines for shadowing; passages for read-aloud;
 * tasks for pronunciation.
 */
export const VOLUME: Record<JlptLevel, Partial<Record<SpeakingKind, number>>> = {
  N5: { "quick-response": 120, "verbal-expression": 80, shadowing: 300, pattern: 150, "role-play": 12, "read-aloud": 8, pronunciation: 8 },
  N4: { "quick-response": 120, "verbal-expression": 80, shadowing: 300, pattern: 150, "role-play": 14, "read-aloud": 8, pronunciation: 8 },
  N3: { "quick-response": 120, "verbal-expression": 60, shadowing: 300, pattern: 150, "role-play": 16, "read-aloud": 8, retell: 12, pronunciation: 6 },
  N2: { "quick-response": 120, "verbal-expression": 30, shadowing: 300, pattern: 120, "role-play": 16, "read-aloud": 8, retell: 12, speech: 12, pronunciation: 4 },
  N1: { "quick-response": 120, "verbal-expression": 30, shadowing: 300, pattern: 120, "role-play": 16, "read-aloud": 8, retell: 12, speech: 12, pronunciation: 4 },
};

/** The release slice each kind belongs to at N5–N3 (docs/SPEAKING_AUDIT_AND_SPEC.md §4); see releaseOf. */
export const KIND_RELEASE: Record<SpeakingKind, 1 | 2 | 3> = {
  "quick-response": 1,
  "verbal-expression": 1,
  shadowing: 1,
  pattern: 2,
  "role-play": 2,
  "read-aloud": 2,
  retell: 2,
  speech: 2,
  pronunciation: 3,
};

/**
 * The release slice of one kind at one level: S1 brings the exam-shaped kinds
 * and shadowing for N5–N3; N2–N1 get theirs in S2 (spec §4 "Release slices").
 */
export function releaseOf(level: JlptLevel, kind: SpeakingKind): 1 | 2 | 3 {
  const base = KIND_RELEASE[kind];
  return base === 1 && (level === "N2" || level === "N1") ? 2 : base;
}

/**
 * The JLPT Can-do Self-Evaluation List "Speaking" (official, 20 statements;
 * https://www.jlpt.jp/e/about/candolist_speaking.html), referred to by number
 * with our own short paraphrase. `level` is OUR mapping — the band where this
 * app first practises the statement (decision 2) — not an official level.
 */
export const CAN_DO: { id: number; level: JlptLevel; summary: string }[] = [
  { id: 1, level: "N1", summary: "Argue a point logically in a discussion or debate" },
  { id: 2, level: "N1", summary: "Ask about and comment on current news topics" },
  { id: 3, level: "N1", summary: "Explain the background and causes of an unexpected event" },
  { id: 4, level: "N2", summary: "Switch between polite and casual speech to suit the situation" },
  { id: 5, level: "N2", summary: "Summarise the story of a film or book" },
  { id: 6, level: "N2", summary: "Agree or disagree in a class discussion and give reasons" },
  { id: 7, level: "N2", summary: "Give a prepared presentation on a familiar subject" },
  { id: 8, level: "N3", summary: "Plan a trip or a party with friends or colleagues" },
  { id: 9, level: "N3", summary: "Talk about your experience and wishes in a job interview" },
  { id: 10, level: "N3", summary: "Give directions on foot or by public transport" },
  { id: 11, level: "N3", summary: "Make a short prepared speech at a formal occasion" },
  { id: 12, level: "N4", summary: "Ask about things you want to buy and explain what you need" },
  { id: 13, level: "N4", summary: "Phone to say you will be late or absent" },
  { id: 14, level: "N4", summary: "Chat about everyday topics such as hobbies and weekend plans" },
  { id: 15, level: "N4", summary: "Find a time that suits someone and arrange to meet" },
  { id: 16, level: "N4", summary: "Express surprise or joy and say why" },
  { id: 17, level: "N5", summary: "Describe your room" },
  { id: 18, level: "N5", summary: "Talk about your hobbies and interests" },
  { id: 19, level: "N5", summary: "Use set phrases at shops, post offices and stations" },
  { id: 20, level: "N5", summary: "Introduce yourself and answer simple questions about yourself" },
];
export const CAN_DO_URL = "https://www.jlpt.jp/e/about/candolist_speaking.html";

/** Exam-shaped choices: the test gives three options for 即時応答 and 発話表現. */
export const EXAM_OPTIONS = 3;
/** No answer position may hold more than this share per level and kind (n ≥ 6). */
export const MAX_POSITION_SHARE = 0.4;

/** Seconds to start speaking after a cue, by level (shorter as the learner advances). */
export const RESPONSE_SECONDS: Record<JlptLevel, number> = { N5: 6, N4: 5, N3: 5, N2: 4, N1: 4 };

/** Self-rating checks (decision 8). */
export const RUBRIC = [
  { key: "understood", label: "Understood", hint: "I knew what to say." },
  { key: "natural", label: "Natural", hint: "It came out smoothly, close to the model." },
  { key: "register", label: "Right register", hint: "Polite or casual, as the situation needs." },
  { key: "speed", label: "Right speed", hint: "In time, without long pauses." },
] as const;
export type RubricKey = (typeof RUBRIC)[number]["key"];

/** How a learner answered. */
export const RESPONSE_MODES = ["spoken", "typed", "chosen"] as const;
export type ResponseMode = (typeof RESPONSE_MODES)[number];

export const REGISTERS = ["polite", "casual", "humble", "honorific", "neutral"] as const;
export type Register = (typeof REGISTERS)[number];
export const REGISTER_INFO: Record<Register, { ja: string; en: string; db: string }> = {
  polite: { ja: "丁寧", en: "polite", db: "POLITE" },
  casual: { ja: "普通", en: "casual", db: "CASUAL" },
  humble: { ja: "謙譲語", en: "humble", db: "HUMBLE" },
  honorific: { ja: "尊敬語", en: "honorific", db: "HONORIFIC" },
  neutral: { ja: "—", en: "either", db: "NEUTRAL" },
};

/** Weak areas need evidence: at least this many rated attempts in a kind. */
export const WEAK_MIN_ATTEMPTS = 6;
/** A kind is weak when fewer than this share of its rated attempts had all four checks. */
export const WEAK_BELOW = 0.5;
export const WEAK_MAX = 3;

/** Read-aloud pace targets in 字/分 by level (a gentle reading-aloud speed, not the exam pace). */
export const READ_ALOUD_CPM: Record<JlptLevel, number> = { N5: 120, N4: 150, N3: 180, N2: 220, N1: 250 };

/** Retell and speech timing (seconds): preparation, then speaking. */
export const TALK_SECONDS: Record<"retell" | "speech", Partial<Record<JlptLevel, { prep: number; speak: number }>>> = {
  retell: { N3: { prep: 30, speak: 60 }, N2: { prep: 30, speak: 75 }, N1: { prep: 30, speak: 90 } },
  speech: { N2: { prep: 60, speak: 60 }, N1: { prep: 60, speak: 90 } },
};
