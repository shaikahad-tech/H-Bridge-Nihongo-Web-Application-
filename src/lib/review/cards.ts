/**
 * Review-card mapping, kept pure so every item type's front and back is
 * unit-tested (docs/GRAMMAR_PRODUCT_SPEC.md §6).
 *
 * Contract: a review item either maps to a complete card or to `null` (and is
 * left out of the session). There is no placeholder card — the old fallback
 * rendered grammar as "—" with an empty answer.
 */

export interface ReviewCardGrammar {
  slug: string;
  /** Formation / connection rule. */
  formation: string;
  /** A concise example with furigana and translation, when one exists. */
  example: { japanese: string; furigana: string | null; english: string } | null;
}

/** A spoken-phrase card: front = what you hear or the situation, back = what to say. */
export interface ReviewCardSpeaking {
  slug: string;
  kind: "QUICK_RESPONSE" | "VERBAL_EXPRESSION";
  /** English of the front. */
  promptGloss: string;
  /** English of the answer. */
  answerGloss: string;
  /** Model-answer audio (public/audio/<id>.mp3, or the browser voice). */
  audioId: string;
}

export interface ReviewCard {
  id: string;
  itemType: "KANA" | "KANJI" | "VOCABULARY" | "GRAMMAR" | "SPEAKING";
  itemRef: string;
  prompt: string; // the front
  reading: string | null;
  answer: string; // meaning / reading to recall
  audioUrl: string | null;
  status: string;
  dueAt: string;
  grammar?: ReviewCardGrammar;
  speaking?: ReviewCardSpeaking;
}

export interface ReviewRow {
  id: string;
  itemType: string;
  itemRef: string;
  status: string;
  dueAt: Date;
  kana?: { literal: string; romaji: string; audioUrl: string | null } | null;
  kanji?: {
    literal: string;
    meanings: string[];
    audioUrl: string | null;
    readings: { kind: string; reading: string }[];
  } | null;
  vocabulary?: { word: string; reading: string; meanings: string[]; audioUrl: string | null } | null;
  grammar?: {
    slug: string;
    title: string;
    summary: string;
    structure: string;
    sentenceLinks: { sentence: { japanese: string; furigana: string | null; english: string } }[];
  } | null;
  speakingItem?: {
    slug: string;
    kind: string;
    /** The CUE or SITUATION line first (query orders by role/orderIndex). */
    lines: { role: string; plain: string; gloss: string }[];
    /** The first model answer first. */
    models: { plain: string; gloss: string; audioId: string }[];
  } | null;
}

function base(row: ReviewRow) {
  return {
    id: row.id,
    itemRef: row.itemRef,
    status: row.status,
    dueAt: row.dueAt.toISOString(),
  };
}

/** Shortest translated example — the back of a card should stay glanceable. */
function conciseExample(links: NonNullable<ReviewRow["grammar"]>["sentenceLinks"]) {
  const usable = links.map((l) => l.sentence).filter((s) => s.japanese.trim() && s.english.trim());
  if (!usable.length) return null;
  const s = [...usable].sort((a, b) => a.japanese.length - b.japanese.length)[0]!;
  return { japanese: s.japanese, furigana: s.furigana, english: s.english };
}

export function toReviewCard(row: ReviewRow): ReviewCard | null {
  if (row.kana) {
    return { ...base(row), itemType: "KANA", prompt: row.kana.literal, reading: null, answer: row.kana.romaji, audioUrl: row.kana.audioUrl };
  }
  if (row.kanji) {
    const on = row.kanji.readings.find((r) => r.kind === "ON")?.reading;
    const kun = row.kanji.readings.find((r) => r.kind === "KUN")?.reading;
    return {
      ...base(row),
      itemType: "KANJI",
      prompt: row.kanji.literal,
      reading: [on, kun].filter(Boolean).join("・") || null,
      answer: row.kanji.meanings.join(", "),
      audioUrl: row.kanji.audioUrl,
    };
  }
  if (row.vocabulary) {
    return {
      ...base(row),
      itemType: "VOCABULARY",
      prompt: row.vocabulary.word,
      reading: row.vocabulary.reading,
      answer: row.vocabulary.meanings.join(", "),
      audioUrl: row.vocabulary.audioUrl,
    };
  }
  if (row.grammar) {
    const g = row.grammar;
    if (!g.title.trim() || !(g.summary.trim() || g.structure.trim())) return null;
    return {
      ...base(row),
      itemType: "GRAMMAR",
      prompt: g.title, // front: the pattern
      reading: null,
      answer: g.summary.trim() || g.structure, // back: meaning…
      audioUrl: null,
      grammar: { slug: g.slug, formation: g.structure, example: conciseExample(g.sentenceLinks) }, // …formation + example
    };
  }
  if (row.speakingItem) {
    const sp = row.speakingItem;
    if (sp.kind !== "QUICK_RESPONSE" && sp.kind !== "VERBAL_EXPRESSION") return null;
    const front = sp.lines.find((l) => l.role === (sp.kind === "QUICK_RESPONSE" ? "CUE" : "SITUATION"));
    const model = sp.models[0];
    if (!front?.plain.trim() || !model?.plain.trim()) return null;
    return {
      ...base(row),
      itemType: "SPEAKING",
      prompt: front.plain, // front: the line you hear, or the situation
      reading: null,
      answer: model.plain, // back: what to say
      audioUrl: null,
      speaking: { slug: sp.slug, kind: sp.kind, promptGloss: front.gloss, answerGloss: model.gloss, audioId: model.audioId },
    };
  }
  return null; // unknown or orphaned item: never a placeholder card
}
