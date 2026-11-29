import type { GrammarSeed } from "../seed-types";

/** Structured grammar points designed for progressive disclosure (pattern →
 *  explanation → notes → mistakes → related). */
export const GRAMMAR: GrammarSeed[] = [
  {
    slug: "wa-topic",
    title: "〜は (topic marker)",
    structure: "[Noun] + は + [comment]",
    jlpt: "N5",
    summary: "Marks the topic of the sentence — what you are talking about.",
    explanation:
      "は (pronounced 'wa' as a particle) sets the topic: the thing the rest of the sentence comments on. It often translates loosely as 'as for…'. The topic is frequently the subject but does not have to be.",
    usageNotes:
      "Written with the hiragana は but pronounced 'wa'. Use it to establish or contrast what you're discussing.",
    commonMistakes:
      "Confusing は with the subject marker が. は backgrounds known information; が introduces or emphasizes new information.",
    related: [{ slug: "desu-copula", kind: "SIMILAR" }],
  },
  {
    slug: "desu-copula",
    title: "〜です (polite copula)",
    structure: "[Noun / な-adjective] + です",
    jlpt: "N5",
    summary: "The polite 'to be' — links a topic to a noun or adjective.",
    explanation:
      "です is the polite copula, equivalent to 'is/are'. It attaches to nouns and な-adjectives to make polite statements, and follows い-adjectives for politeness without changing their meaning.",
    usageNotes: "Past tense is でした; negative is ではありません / じゃないです.",
    commonMistakes:
      "Adding です directly after the dictionary form of a verb (verbs are already complete; use ます-form instead).",
    related: [{ slug: "wa-topic", kind: "SIMILAR" }],
  },
  {
    slug: "wo-object",
    title: "〜を (direct object marker)",
    structure: "[Noun] + を + [transitive verb]",
    jlpt: "N5",
    summary: "Marks the direct object that receives the action.",
    explanation:
      "を marks the noun that a transitive verb acts upon — what is eaten, read, bought, and so on. The kana を is used only as this particle.",
    usageNotes:
      "Also marks the space traversed with motion verbs (公園を歩く — to walk through the park).",
    commonMistakes:
      "Using を with intransitive verbs such as 行く or 来る, which take に or へ for direction.",
  },
  {
    slug: "ni-particle",
    title: "〜に (target / time / location)",
    structure: "[Time / place / target] + に",
    jlpt: "N5",
    summary: "Points to a specific time, destination, or target of an action.",
    explanation:
      "に has several closely related roles: a point in time (3時に), a destination (日本に行く), the location of existence (here with います/あります), and the indirect-object target of giving/telling.",
    usageNotes:
      "For absolute times (clock times, dates) に is required; for relative times (today, tomorrow) it is omitted.",
    commonMistakes: "Overusing に for duration — durations take no particle (二時間勉強する).",
  },
  {
    slug: "te-form",
    title: "〜て form",
    structure: "Verb stem + て / で",
    jlpt: "N4",
    summary: "The connective verb form — the gateway to dozens of grammar patterns.",
    explanation:
      "The て-form links actions ('do X and then Y'), makes requests with ください, and is the base for progressive (〜ている), permission (〜てもいい), and many more constructions. Formation follows the verb group and its final kana.",
    usageNotes:
      "う/つ/る → って; ぬ/ぶ/む → んで; く → いて; ぐ → いで; す → して. Irregular: する→して, 来る→きて, 行く→いって.",
    commonMistakes: "Applying 〜いて to 行く. 行く is irregular and becomes 行って, not 行いて.",
    related: [{ slug: "te-iru", kind: "PREREQUISITE" }],
  },
  {
    slug: "te-iru",
    title: "〜ている (progressive / resultant state)",
    structure: "Verb (て-form) + いる",
    jlpt: "N4",
    summary: "Expresses an ongoing action or a continuing resulting state.",
    explanation:
      "〜ている marks either an action in progress (食べている — is eating) or a state resulting from a completed change (結婚している — is married). Which reading applies depends on the verb's aspect.",
    usageNotes: "In casual speech the い is often dropped: 食べてる.",
    commonMistakes:
      "Reading state verbs like 持っている as 'is holding (right now)' when they usually mean 'has / owns'.",
    related: [{ slug: "te-form", kind: "PREREQUISITE" }],
  },
  {
    slug: "nakereba-naranai",
    title: "〜なければならない (must / have to)",
    structure: "Verb (negative stem) + なければならない",
    jlpt: "N4",
    summary: "Expresses obligation — something that must be done.",
    explanation:
      "Built from the negative conditional: if not doing X is no good, then X must be done. Hence 'must / have to'. ならない can be replaced by いけない with little change in meaning.",
    usageNotes: "Casual contractions are common: 〜なきゃ(いけない), 〜なくちゃ.",
    commonMistakes:
      "Forgetting to convert the verb to its ない-stem first (行く → 行か → 行かなければ…).",
  },
  {
    slug: "ta-koto-ga-aru",
    title: "〜たことがある (have done before)",
    structure: "Verb (past plain) + ことがある",
    jlpt: "N4",
    summary: "Describes past experience — 'have (ever) done something'.",
    explanation:
      "Literally 'there is a time that I did X', this expresses life experience: 日本に行ったことがある — I have been to Japan. Contrast with the simple past, which states a specific completed event.",
    usageNotes: "Use the plain past (た-form), not the polite past, before ことがある.",
    commonMistakes:
      "Using it for routine recent actions; it is for noteworthy experiences, not 'I ate breakfast'.",
  },
  {
    slug: "souda-hearsay",
    title: "〜そうだ (hearsay)",
    structure: "Plain form + そうだ",
    jlpt: "N3",
    summary: "Reports information heard from another source — 'I hear that…'.",
    explanation:
      "Attached to the plain form, そうだ reports second-hand information. It is distinct from the conjectural そうだ (looks like…), which attaches to stems and adjective roots.",
    usageNotes: "Often paired with によると ('according to…') to name the source.",
    commonMistakes:
      "Confusing hearsay 〜そうだ (plain form + そうだ) with appearance 〜そう (stem + そう).",
  },
  {
    slug: "youni-suru",
    title: "〜ようにする (make an effort to)",
    structure: "Verb (dictionary / ない) + ようにする",
    jlpt: "N3",
    summary: "Expresses making a conscious, ongoing effort to do something.",
    explanation:
      "〜ようにする means to try to bring about a habit or behavior: 毎日運動するようにしています — I try to exercise every day. With the negative it means trying to avoid something.",
    usageNotes:
      "Contrast with 〜ようになる, which describes a change in state that happens (rather than effort).",
    commonMistakes: "Using it for a single attempt; 〜てみる is better for 'try doing once'.",
  },
];
