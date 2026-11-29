/**
 * The N5 study path — eight tracks in the order of the spec's N5 table
 * (docs/GRAMMAR_PRODUCT_SPEC.md §4). Replaces the old "Grammar 1 of N"
 * lessons that grouped points in arbitrary chunks of six.
 *
 * Each lesson teaches a small concept set; every track ends with a mixed
 * review drawn from its own points. Track 8 adds contextual mixed
 * application and the 20-item exit diagnostic (see t8-mixed.ts).
 */
import type { PackTrack } from "../../contract";
import { N5_MIXED, N5_DIAGNOSTIC } from "./t8-mixed";

export const N5_TRACKS: PackTrack[] = [
  {
    slug: "n5-sentence-frame",
    level: "N5",
    order: 1,
    title: "Sentence frame",
    titleJa: "文の基本",
    outcome: "Say what something is, ask about it, and add or link information in short polite sentences.",
    prerequisites: "Hiragana and katakana. No grammar yet — this is where N5 starts.",
    lessons: [
      { slug: "n5-1-topic-and-desu", title: "Topic and です", objective: "Make a polite statement about a topic with は and です.", estMinutes: 10, points: ["n5-wa-topic", "n5-da-desu"] },
      { slug: "n5-1-subject-ga", title: "The subject marker が", objective: "Use が for new information and tell it apart from は.", estMinutes: 10, points: ["n5-ga-particle"] },
      { slug: "n5-1-questions", title: "Asking questions", objective: "Turn statements into questions with か and ask what, why and how.", estMinutes: 14, points: ["n5-ka-question", "n5-nani", "n5-doushite", "n5-どうやって"] },
      { slug: "n5-1-mo-and-no", title: "Also, and linking nouns", objective: "Say 'also' with も and connect nouns with の.", estMinutes: 10, points: ["n5-mo-particle", "n5-no-particle"] },
      { slug: "n5-1-ne-yo", title: "Talking with someone: ね and よ", objective: "Seek agreement with ね and share new information with よ.", estMinutes: 8, points: ["n5-ne-particle", "n5-yo-particle"] },
      { slug: "n5-1-but", title: "Saying 'but'", objective: "Join or contrast two sentences with が, けど and でも.", estMinutes: 12, points: ["n5-ga-but", "n5-kedo-but", "n5-demo-but"] },
    ],
  },
  {
    slug: "n5-core-particles",
    level: "N5",
    order: 2,
    title: "Core particles",
    titleJa: "基本の助詞",
    outcome: "Mark objects, time, destinations, places of action, direction, company and range correctly.",
    prerequisites: "Sentence frame (track 1): は, が and です. Verbs appear in their polite ます form as whole words; track 4 explains how that form is built.",
    lessons: [
      { slug: "n5-2-wo", title: "Objects with を", objective: "Mark what an action is done to.", estMinutes: 8, points: ["n5-wo-particle"] },
      { slug: "n5-2-ni", title: "Time and destination with に", objective: "Use に for points in time and where you go or exist.", estMinutes: 10, points: ["n5-ni-particle"] },
      { slug: "n5-2-de", title: "で: place of action and means", objective: "Mark where an action happens and what you use — and choose に or で.", estMinutes: 12, points: ["n5-de-location", "n5-で手段方法"] },
      { slug: "n5-2-he", title: "Direction with へ", objective: "Mark the direction of movement and compare へ with に.", estMinutes: 8, points: ["n5-e-particle"] },
      { slug: "n5-2-to-ya-ka", title: "And, or, and together", objective: "List things with と and や, give choices with か, and do things together.", estMinutes: 14, points: ["n5-to-particle", "n5-ya-particle", "n5-ka-ka-or", "n5-issho-ni"] },
      { slug: "n5-2-kara-made", title: "From and until", objective: "Mark starting points and end points in time and place.", estMinutes: 10, points: ["n5-kara-from", "n5-made-until"] },
    ],
  },
  {
    slug: "n5-nouns-adjectives",
    level: "N5",
    order: 3,
    title: "Nouns and adjectives",
    titleJa: "名詞と形容詞",
    outcome: "Describe people, things and places with nouns and both adjective types, in the present and past, affirmative and negative.",
    prerequisites: "Sentence frame (track 1), especially です.",
    lessons: [
      { slug: "n5-3-noun-negative", title: "Noun sentences: the negative", objective: "Say what something is not with じゃないです / ではありません.", estMinutes: 8, points: ["n5-janai-dewanai"] },
      { slug: "n5-3-i-adjectives", title: "い-adjectives", objective: "Describe with い-adjectives and make their negative.", estMinutes: 10, points: ["n5-i-adjectives"] },
      { slug: "n5-3-na-adjectives", title: "な-adjectives", objective: "Describe with な-adjectives and tell the two adjective types apart.", estMinutes: 10, points: ["n5-na-adjectives"] },
      { slug: "n5-3-adjective-past", title: "Adjectives in the past", objective: "Make polite past and past-negative adjective forms.", estMinutes: 10, points: ["n5-adjective-past"] },
      { slug: "n5-3-demonstratives", title: "This, that and which", objective: "Point things out with これ/それ/あれ and この/その/あの.", estMinutes: 12, points: ["n5-kore-sore-are", "n5-kono-sono-ano"] },
      { slug: "n5-3-donna-naru", title: "What kind of, and becoming", objective: "Ask what kind with どんな and describe change with なる.", estMinutes: 10, points: ["n5-どんな", "n5-なる"] },
    ],
  },
  {
    slug: "n5-verbs-time",
    level: "N5",
    order: 4,
    title: "Verbs and time",
    titleJa: "動詞と時",
    outcome: "Talk about routines, plans and finished actions; say how often, before and after; invite and offer.",
    prerequisites: "Core particles (track 2), especially を and に.",
    lessons: [
      { slug: "n5-4-masu", title: "Polite verbs: ます forms", objective: "Use ます, ません, ました and ませんでした for routines and plans.", estMinutes: 12, points: ["n5-masu-form"] },
      { slug: "n5-4-dictionary", title: "The dictionary form", objective: "Recognise the three verb groups and their dictionary forms.", estMinutes: 12, points: ["n5-dictionary-form"] },
      { slug: "n5-4-nai", title: "The plain negative ない", objective: "Make the ない form and tell it apart from ません.", estMinutes: 10, points: ["n5-nai-form"] },
      { slug: "n5-4-frequency", title: "How often", objective: "Say always, often, sometimes and not much.", estMinutes: 10, points: ["n5-itsumo", "n5-あまりない"] },
      { slug: "n5-4-mou-mada", title: "Already and not yet", objective: "Say something is already done or not done yet.", estMinutes: 10, points: ["n5-もうした", "n5-mada"] },
      { slug: "n5-4-before-after", title: "Before and after", objective: "Order events with 前に and あとで.", estMinutes: 10, points: ["n5-前に", "n5-あとで"] },
      { slug: "n5-4-invite-offer", title: "Inviting and offering", objective: "Invite with ませんか, suggest with ましょう, offer with ましょうか.", estMinutes: 12, points: ["n5-ませんか", "n5-ましょう", "n5-ましょうか"] },
    ],
  },
  {
    slug: "n5-existence-movement",
    level: "N5",
    order: 5,
    title: "Existence and movement",
    titleJa: "存在と移動",
    outcome: "Say what and who is where, describe locations, and talk about going and coming for a purpose.",
    prerequisites: "Core particles (track 2), especially に, and the ます forms (track 4).",
    lessons: [
      { slug: "n5-5-aru-iru", title: "There is: ある and いる", objective: "Choose あります for things and います for people and animals.", estMinutes: 12, points: ["n5-ga-arimasu", "n5-ga-imasu"] },
      { slug: "n5-5-position", title: "Where things are", objective: "Describe positions with 上・下・中・前・後ろ・隣.", estMinutes: 10, points: ["n5-position-words"] },
      { slug: "n5-5-going-coming", title: "Going and coming", objective: "Say where you go, come and return, and go somewhere to do something.", estMinutes: 12, points: ["n5-ni-iku-kuru", "n5-目的に行く-来る-帰る"] },
    ],
  },
  {
    slug: "n5-te-form",
    level: "N5",
    order: 6,
    title: "て-form essentials",
    titleJa: "て形",
    outcome: "Form the て-form and use it to link actions, make requests, describe ongoing states, and give or refuse permission.",
    prerequisites: "Verbs and time (track 4), especially the dictionary form.",
    lessons: [
      { slug: "n5-6-te-form", title: "Making the て-form", objective: "Form the て-form for all three verb groups and link actions.", estMinutes: 14, points: ["n5-te-connector"] },
      { slug: "n5-6-te-kara", title: "One thing, then another", objective: "Say what you do after finishing something with てから.", estMinutes: 8, points: ["n5-てから"] },
      { slug: "n5-6-requests", title: "Asking politely", objective: "Ask someone to do or not do something, and ask for things.", estMinutes: 14, points: ["n5-te-kudasai", "n5-ないでください", "n5-をください"] },
      { slug: "n5-6-te-iru", title: "Ongoing actions and states", objective: "Describe actions in progress and resulting states, and say what has not happened yet.", estMinutes: 12, points: ["n5-te-iru", "n5-mada-te-imasen"] },
      { slug: "n5-6-permission", title: "Permission and prohibition", objective: "Say what is allowed with てもいい and forbidden with てはいけない.", estMinutes: 12, points: ["n5-te-mo-ii", "n5-てはいけない"] },
    ],
  },
  {
    slug: "n5-comparison-preference",
    level: "N5",
    order: 7,
    title: "Comparison and preference",
    titleJa: "比較と好み",
    outcome: "Say what you like, want and want to do, compare two or more things, count, and ask for opinions.",
    prerequisites: "Sentence frame (track 1) and the ます forms (track 4).",
    lessons: [
      { slug: "n5-7-likes", title: "Likes and dislikes", objective: "Say what you like with が好き, including activities with のが好き.", estMinutes: 12, points: ["n5-ga-suki", "n5-no-ga-suki"] },
      { slug: "n5-7-wants", title: "Wanting", objective: "Say what you want with ほしい and what you want to do with たい.", estMinutes: 12, points: ["n5-が欲しい", "n5-たい"] },
      { slug: "n5-7-comparing", title: "Comparing two things", objective: "Compare with より and ask which with のほうが.", estMinutes: 12, points: ["n5-はより", "n5-yori-hou-ga"] },
      { slug: "n5-7-most", title: "The most", objective: "Say which is the most with いちばん.", estMinutes: 8, points: ["n5-がいちばん"] },
      { slug: "n5-7-counting", title: "Counting and 'only'", objective: "Count things and people, and limit an amount with だけ.", estMinutes: 14, points: ["n5-counters", "n5-だけ"] },
      { slug: "n5-7-opinions", title: "Asking opinions", objective: "Ask how something is or suggest something with はどうですか.", estMinutes: 8, points: ["n5-はどうですか"] },
    ],
  },
  {
    slug: "n5-mixed-application",
    level: "N5",
    order: 8,
    title: "N5 in real situations",
    titleJa: "総合練習",
    outcome: "Use all of N5 together in travel, shopping, home, routine and introductions — then take the N5 exit check.",
    prerequisites: "Tracks 1–7.",
    lessons: [],
    mixed: N5_MIXED,
    diagnostic: N5_DIAGNOSTIC,
  },
];
