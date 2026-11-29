export const SKILL_LABELS = {
  KANA: "Kana",
  KANJI: "Kanji",
  VOCABULARY: "Vocabulary",
  GRAMMAR: "Grammar",
  READING: "Reading",
  LISTENING: "Listening",
  WRITING: "Writing",
  SPEAKING: "Speaking",
} as const;

export const POS_LABELS: Record<string, string> = {
  NOUN: "noun",
  VERB_U: "godan verb",
  VERB_RU: "ichidan verb",
  VERB_IRREGULAR: "irregular verb",
  I_ADJECTIVE: "い-adjective",
  NA_ADJECTIVE: "な-adjective",
  ADVERB: "adverb",
  PARTICLE: "particle",
  CONJUNCTION: "conjunction",
  INTERJECTION: "interjection",
  PRONOUN: "pronoun",
  COUNTER: "counter",
  EXPRESSION: "expression",
  PREFIX: "prefix",
  SUFFIX: "suffix",
};
