/**
 * View-model fixtures for the speaking UI tests (not used by the app).
 */
import type { SpeakingDashboardData, SpeakingItemView, SpeakingLineView, SpeakingModelView } from "@/lib/speaking/types";

export const line = (role: string, text: string, gloss: string, over: Partial<SpeakingLineView> = {}): SpeakingLineView => ({
  role,
  key: null,
  next: null,
  speaker: null,
  text,
  textExam: text.replace(/\[[^\]]*\]/g, ""),
  plain: text.replace(/\[[^\]]*\]/g, ""),
  gloss,
  audioId: `a-${role}-${gloss.length}-${text.length}`,
  reading: null,
  accent: null,
  ...over,
});

export const model = (text: string, gloss: string, over: Partial<SpeakingModelView> = {}): SpeakingModelView => ({
  lineKey: null,
  intentIndex: null,
  intentLabel: null,
  hint: null,
  next: null,
  text,
  textExam: text.replace(/\[[^\]]*\]/g, ""),
  plain: text.replace(/\[[^\]]*\]/g, ""),
  gloss,
  register: "polite",
  note: null,
  audioId: `m-${text.length}`,
  ...over,
});

const base = (over: Partial<SpeakingItemView>): SpeakingItemView => ({
  slug: "n4-qr-001-offer-help",
  level: "N4",
  kind: "quick-response",
  title: "Someone offers to help",
  titleJa: "手伝[てつだ]いましょうか",
  purpose: "Accept an offer of help politely.",
  canDo: [{ id: 14, summary: "Chat about everyday topics" }],
  partner: null,
  transform: null,
  focus: null,
  tip: null,
  promptCount: 1,
  lines: [],
  models: [],
  choices: [],
  glossary: [],
  passage: null,
  draft: true,
  reviewable: false,
  inReview: false,
  history: { attempts: 0, lastAt: null, lastComfortable: null },
  next: null,
  ...over,
});

export const quickResponse = (over: Partial<SpeakingItemView> = {}) =>
  base({
    reviewable: true,
    lines: [line("CUE", "その　荷物[にもつ]、持[も]ちましょうか。", "Shall I carry that bag for you?", { speaker: "A" })],
    models: [model("すみません。じゃあ、お願[ねが]いします。", "Thank you. Then, yes please.")],
    choices: [
      { id: "sc1", text: "はい、持[も]ちましょう。", textExam: "はい、持ちましょう。", plain: "はい、持ちましょう。", gloss: "Yes, let's carry it.", audioId: "c1" },
      { id: "sc2", text: "すみません。じゃあ、お願[ねが]いします。", textExam: "すみません。じゃあ、お願いします。", plain: "すみません。じゃあ、お願いします。", gloss: "Thank you. Then, yes please.", audioId: "c2" },
      { id: "sc3", text: "いいえ、どういたしまして。", textExam: "いいえ、どういたしまして。", plain: "いいえ、どういたしまして。", gloss: "No, you're welcome.", audioId: "c3" },
    ],
    ...over,
  });

export const shadowing = () =>
  base({
    slug: "n5-sh-101-exchanges-001-004",
    level: "N5",
    kind: "shadowing",
    title: "Shadowing: quick exchanges",
    titleJa: "シャドーイング　101",
    promptCount: 4,
    lines: [
      line("LINE", "おはようございます。", "Good morning.", { speaker: "A" }),
      line("LINE", "おはようございます。いい　天気[てんき]ですね。", "Good morning. Nice weather, isn't it?", { speaker: "B" }),
      line("LINE", "いってきます。", "I'm off.", { speaker: "A" }),
      line("LINE", "いってらっしゃい。", "See you later.", { speaker: "B" }),
    ],
  });

export const rolePlay = () =>
  base({
    slug: "n5-rp-001-cafe",
    level: "N5",
    kind: "role-play",
    title: "Ordering at a café",
    titleJa: "きっさてんで",
    partner: "てんいん",
    promptCount: 2,
    lines: [
      line("SCENARIO", "きっさてんで　のみものを　たのみます。", "You order a drink at a café."),
      line("PARTNER", "いらっしゃいませ。ごちゅうもんは？", "Welcome. What would you like?", { key: "p1", next: "y1", speaker: "てんいん" }),
      line("PARTNER", "ホットと　アイス、どちらですか。", "Hot or iced?", { key: "p2", next: "y2", speaker: "てんいん" }),
      line("PARTNER", "かしこまりました。", "Certainly.", { key: "p3", speaker: "てんいん" }),
    ],
    models: [
      model("コーヒーを　ください。", "A coffee, please.", { lineKey: "y1", intentIndex: 0, intentLabel: "Order a coffee", hint: "Order a drink.", next: "p2" }),
      model("ホットで　おねがいします。", "Hot, please.", { lineKey: "y2", intentIndex: 0, intentLabel: "Hot", hint: "Say which.", next: "p3" }),
      model("アイスで　おねがいします。", "Iced, please.", { lineKey: "y2", intentIndex: 1, intentLabel: "Iced", hint: "Say which.", next: "p3" }),
    ],
  });

export const pattern = () =>
  base({
    slug: "n5-pd-001-masu",
    level: "N5",
    kind: "pattern",
    title: "Polite verbs",
    titleJa: "ていねいに",
    promptCount: 2,
    lines: [
      line("INSTRUCTION", "ていねいに　いいましょう。", "Say it politely."),
      line("STEP_CUE", "のむ", "drink", { key: "0" }),
      line("STEP_ANSWER", "のみます", "drink (polite)", { key: "0" }),
      line("STEP_CUE", "たべる", "eat", { key: "1" }),
      line("STEP_ANSWER", "たべます", "eat (polite)", { key: "1" }),
    ],
  });

export const pronunciation = () =>
  base({
    slug: "n5-pr-001-pitch-ame",
    level: "N5",
    kind: "pronunciation",
    title: "Rain or candy",
    titleJa: "あめ",
    focus: "pitch",
    tip: "Listen for where the pitch falls.",
    promptCount: 1,
    lines: [
      line("WORD", "雨[あめ]", "rain", { key: "0.a", reading: "あめ", accent: 1 }),
      line("WORD", "飴[あめ]", "candy", { key: "0.b", reading: "あめ", accent: 0 }),
    ],
  });

export function dashboardFixture(over: Partial<SpeakingDashboardData> = {}): SpeakingDashboardData {
  return {
    level: "N5",
    kind: null,
    progress: [{ kind: "quick-response", items: 2, practised: 1, comfortable: 0 }],
    library: [
      { slug: "n5-qr-001-good-morning", kind: "quick-response", title: "Good morning", titleJa: "おはよう", purpose: "Answer a greeting.", promptCount: 1, canDo: [20], draft: true, attempts: 1, comfortable: false },
      { slug: "n5-sh-101-exchanges-001-004", kind: "shadowing", title: "Shadowing", titleJa: "シャドーイング　101", purpose: "Speak along.", promptCount: 8, canDo: [], draft: true, attempts: 0, comfortable: false },
    ],
    weak: [{ kind: "quick-response", rated: 8, share: 0.25 }],
    canDo: [
      { id: 20, level: "N5", summary: "Introduce yourself", items: [{ slug: "n5-rp-001-intro", level: "N5", title: "Introductions" }], status: "practised" },
      { id: 1, level: "N1", summary: "Argue a point", items: [], status: "none" },
    ],
    resume: null,
    minutesThisWeek: 12,
    attemptsThisWeek: 5,
    preview: false,
    ...over,
  };
}
