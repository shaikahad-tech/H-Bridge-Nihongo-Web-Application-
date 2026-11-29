import type { RadicalSeed } from "../seed-types";

/** A verified subset of Kangxi radicals used by the seed kanji. The importer
 *  loads the full set from KANJIDIC2/KanjiVG. */
export const RADICALS: RadicalSeed[] = [
  { literal: "日", meaning: "sun, day", reading: "ひ", strokeCount: 4, number: 72 },
  { literal: "月", meaning: "moon, month", reading: "つき", strokeCount: 4, number: 74 },
  { literal: "木", meaning: "tree, wood", reading: "き", strokeCount: 4, number: 75 },
  { literal: "火", meaning: "fire", reading: "ひ", strokeCount: 4, number: 86 },
  { literal: "水", meaning: "water", reading: "みず", strokeCount: 4, number: 85 },
  { literal: "氵", meaning: "water (left)", reading: "さんずい", strokeCount: 3, number: 85 },
  { literal: "人", meaning: "person", reading: "ひと", strokeCount: 2, number: 9 },
  { literal: "亻", meaning: "person (left)", reading: "にんべん", strokeCount: 2, number: 9 },
  { literal: "儿", meaning: "legs", reading: "にんにょう", strokeCount: 2, number: 10 },
  { literal: "口", meaning: "mouth", reading: "くち", strokeCount: 3, number: 30 },
  { literal: "山", meaning: "mountain", reading: "やま", strokeCount: 3, number: 46 },
  { literal: "川", meaning: "river", reading: "かわ", strokeCount: 3, number: 47 },
  { literal: "手", meaning: "hand", reading: "て", strokeCount: 4, number: 64 },
  { literal: "扌", meaning: "hand (left)", reading: "てへん", strokeCount: 3, number: 64 },
  { literal: "目", meaning: "eye", reading: "め", strokeCount: 5, number: 109 },
  { literal: "心", meaning: "heart, mind", reading: "こころ", strokeCount: 4, number: 61 },
  { literal: "女", meaning: "woman", reading: "おんな", strokeCount: 3, number: 38 },
  { literal: "子", meaning: "child", reading: "こ", strokeCount: 3, number: 39 },
  { literal: "力", meaning: "power, strength", reading: "ちから", strokeCount: 2, number: 19 },
  { literal: "言", meaning: "speech, say", reading: "ごんべん", strokeCount: 7, number: 149 },
  { literal: "食", meaning: "eat, food", reading: "しょく", strokeCount: 9, number: 184 },
  { literal: "彳", meaning: "step, go", reading: "ぎょうにんべん", strokeCount: 3, number: 60 },
  { literal: "土", meaning: "earth", reading: "つち", strokeCount: 3, number: 32 },
  { literal: "糸", meaning: "thread", reading: "いと", strokeCount: 6, number: 120 },
  { literal: "大", meaning: "big", reading: "だい", strokeCount: 3, number: 37 },
  { literal: "小", meaning: "small", reading: "しょう", strokeCount: 3, number: 42 },
  { literal: "生", meaning: "life", reading: "うまれる", strokeCount: 5, number: 100 },
  { literal: "自", meaning: "self", reading: "みずから", strokeCount: 6, number: 132 },
];
