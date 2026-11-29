/** Test fixtures: a minimal valid point and pack, to be broken one rule at a time. */
import type { GrammarPack, PackPoint, PackTrack } from "./contract";

export function makePoint(slug: string, over: Partial<PackPoint> = {}): PackPoint {
  return {
    slug,
    title: "〜は",
    jlpt: "N5",
    category: "sentence-structure-particles",
    tags: ["polite"],
    summary: "Marks the topic of the sentence.",
    structure: "Noun + は + comment",
    explanation: "は sets the topic the rest of the sentence comments on.",
    register: "neutral",
    restrictions: ["Follows a noun or noun phrase."],
    examples: [
      { jp: "私[わたし]は学生[がくせい]です。", en: "I am a student.", target: "は" },
      { jp: "今日[きょう]は暑[あつ]いです。", en: "It is hot today.", target: "は" },
    ],
    relations: [],
    standalone: "Foundational point.",
    practice: [
      {
        kind: "mcq",
        stage: "recognition",
        prompt: "Choose the topic marker.",
        question: "私[わたし]＿＿学生[がくせい]です。",
        options: [
          { text: "は", correct: true, feedback: "は marks 私 as the topic of the sentence." },
          { text: "を", feedback: "を marks a direct object, and です takes no object." },
          { text: "で", feedback: "で marks where an action happens; nothing happens here." },
        ],
        explanation: "The sentence is about 私, so 私 takes the topic marker は.",
      },
      {
        kind: "cloze",
        stage: "recognition",
        prompt: "Fill the blank.",
        question: "今日[きょう]＿＿暑[あつ]いです。",
        options: [
          { text: "は", correct: true, feedback: "は makes 今日 the topic: as for today, it is hot." },
          { text: "を", feedback: "を marks an object; 暑い is an adjective and takes none." },
          { text: "へ", feedback: "へ marks a direction of movement; nothing moves here." },
        ],
        explanation: "今日 is what the sentence talks about, so it takes は.",
      },
      {
        kind: "order",
        stage: "guided-production",
        prompt: "Build: I am a student.",
        meaning: "I am a student.",
        tokens: [
          { text: "私[わたし]", feedback: "The topic comes first." },
          { text: "は", feedback: "は follows the topic it marks." },
          { text: "学生[がくせい]です", feedback: "The comment closes the sentence." },
        ],
        distractors: [{ text: "を", feedback: "を marks an object; です takes none." }],
        explanation: "Topic + は + comment: 私は学生です。",
      },
    ],
    source: "Test fixture",
    ...over,
  };
}

export function makeTrack(points: string[], over: Partial<PackTrack> = {}): PackTrack {
  return {
    slug: "t1",
    level: "N5",
    order: 1,
    title: "Track one",
    outcome: "Make short statements.",
    prerequisites: "None.",
    lessons: [{ slug: "l1", title: "Lesson one", objective: "Learn it.", estMinutes: 8, points }],
    ...over,
  };
}

export function makePack(points: PackPoint[], over: Partial<GrammarPack> = {}): GrammarPack {
  return {
    level: "N5",
    points,
    tracks: [makeTrack(points.map((p) => p.slug))],
    criticalContrasts: [],
    reconciliation: points.map((p) => ({ slug: p.slug, action: "new" as const, reason: "fixture" })),
    liveSnapshot: [],
    ...over,
  };
}
