/**
 * Contracts for the local editorial seed content.
 */

export type Jlpt = "N5" | "N4" | "N3" | "N2" | "N1";

export type PartOfSpeech =
  | "NOUN"
  | "VERB_U"
  | "VERB_RU"
  | "VERB_IRREGULAR"
  | "I_ADJECTIVE"
  | "NA_ADJECTIVE"
  | "ADVERB"
  | "PARTICLE"
  | "CONJUNCTION"
  | "INTERJECTION"
  | "PRONOUN"
  | "COUNTER"
  | "EXPRESSION"
  | "PREFIX"
  | "SUFFIX";

export interface KanaSeed {
  kind: "HIRAGANA" | "KATAKANA";
  category: "GOJUON" | "DAKUTEN" | "HANDAKUTEN" | "YOON";
  literal: string;
  romaji: string;
  rowKey: string | null;
  vowel: string | null;
  orderIndex: number;
}

export interface RadicalSeed {
  literal: string;
  meaning: string;
  reading?: string;
  strokeCount: number;
  number?: number;
}

export interface KanjiSeed {
  literal: string;
  jlpt: Jlpt;
  strokeCount: number;
  grade?: number;
  frequency?: number;
  meanings: string[];
  mnemonic?: string;
  on?: string[];
  kun?: string[];
  /** Radical literals (must exist in radicals.ts); first is the classifier. */
  radicals?: string[];
  similar?: { literal: string; reason?: string }[];
}

export interface VocabSeed {
  word: string;
  reading: string;
  jlpt: Jlpt;
  frequency?: number;
  pos: PartOfSpeech[];
  meanings: string[];
  pitch?: number;
  usage?: string;
  /** Kanji literals appearing in the word (only those present become graph edges). */
  kanji?: string[];
}

export interface GrammarSeed {
  slug: string;
  title: string;
  structure: string;
  summary: string;
  explanation: string;
  jlpt: Jlpt;
  usageNotes?: string;
  commonMistakes?: string;
  /** PREREQUISITE means this point requires `slug` first (source requires target). */
  related?: { slug: string; kind: "SIMILAR" | "CONTRAST" | "PREREQUISITE"; note?: string }[];
  /** Inline example sentences; the seed creates linked ExampleSentence rows. */
  examples?: { japanese: string; english: string }[];
}

export interface SentenceSeed {
  japanese: string;
  furigana?: string;
  english: string;
  jlpt: Jlpt;
  vocab?: string[]; // vocab words to link
  grammar?: string[]; // grammar slugs to link
  source?: string;
}

// ─── Curriculum ─────────────────────────────────────────────────────────────

export type LessonKindSeed =
  "INTRO" | "CONCEPT" | "PRACTICE" | "REVIEW" | "SKILL" | "DIAGNOSTIC" | "READING" | "LISTENING";

/**
 * A lesson block. `kind` selects the renderer; `payload` references the content
 * graph by natural key rather than duplicating content into the lesson.
 */
export type LessonBlockSeed =
  | { kind: "prose"; payload: { text: string } }
  | {
      kind: "callout";
      payload: { tone: "indigo" | "gold" | "vermilion" | "matcha"; title: string; text: string };
    }
  | {
      kind: "kana-table";
      payload: {
        kind: "HIRAGANA" | "KATAKANA";
        category: "GOJUON" | "DAKUTEN" | "HANDAKUTEN" | "YOON";
      };
    }
  | { kind: "kanji-card"; payload: { literals: string[] } }
  | { kind: "vocab-list"; payload: { words: string[] } }
  | { kind: "grammar-point"; payload: { slug: string } }
  | { kind: "example"; payload: { sentences: string[] } }
  | { kind: "browse"; payload: { href: string; label: string; sublabel?: string } }
  | {
      kind: "quiz";
      payload: {
        questions: { prompt: string; choices: string[]; answerIndex: number; explain?: string }[];
      };
    };

export interface LessonSeed {
  slug: string;
  title: string;
  kind: LessonKindSeed;
  estMinutes: number;
  objective: string;
  blocks: LessonBlockSeed[];
}

export interface UnitSeed {
  slug: string;
  title: string;
  summary?: string;
  lessons: LessonSeed[];
}

export interface CourseSeed {
  slug: string;
  title: string;
  level: Jlpt;
  description: string;
  units: UnitSeed[];
}

// ─── Reading room ───────────────────────────────────────────────────────────

export interface QuizQuestionSeed {
  prompt: string;
  choices: string[];
  answerIndex: number;
  explain?: string;
}

// ─── Listening room ─────────────────────────────────────────────────────────

/** The official JLPT 聴解 question formats. */
export type ListeningType =
  | "課題理解"
  | "ポイント理解"
  | "概要理解"
  | "発話表現"
  | "即時応答"
  | "統合理解";

export interface ListeningLineSeed {
  speaker: string;
  furigana: string;
  english: string;
}

export interface ListeningQuestionSeed {
  prompt: string;
  choices: string[];
  choiceFurigana?: string[];
  choiceGloss?: string[];
  answerIndex: number;
  explain?: string;
}

export interface ListeningSeed {
  slug: string;
  title: string;
  titleJa: string;
  jlpt: Jlpt;
  listeningType: ListeningType;
  minutes: number;
  summary: string;
  /** Optional scene-setter spoken before the script. */
  situation?: ListeningLineSeed;
  script: ListeningLineSeed[];
  questions: ListeningQuestionSeed[];
}

/** The official JLPT 読解 question formats. */
export type ReadingType =
  | "短文"
  | "中文"
  | "長文"
  | "情報検索"
  | "統合理解"
  | "主張理解";

export interface PassageSeed {
  slug: string;
  title: string;
  titleJa: string;
  jlpt: Jlpt;
  minutes: number;
  summary: string;
  /** Which JLPT reading format this passage trains. Defaults to 短文. */
  readingType?: ReadingType;
  /** Furigana is inline <ruby>; the reader toggles it with CSS. */
  paragraphs: { furigana: string; english: string }[];
  /** 統合理解 only: second text to compare with `paragraphs`. */
  paragraphsB?: { furigana: string; english: string }[];
  /** Labels for the two texts in a 統合理解 set (e.g. "A", "B"). */
  labelA?: string;
  labelB?: string;
  vocabKey: { word: string; reading: string; meaning: string }[];
  questions: QuizQuestionSeed[];
  /**
   * Grammar points this passage exercises, by Grammar.slug. Rendered as chips
   * on the reader that link to the /grammar detail pages, and used to prove the
   * reading room covers the full JLPT syllabus for its level.
   */
  grammarPoints?: string[];
}
