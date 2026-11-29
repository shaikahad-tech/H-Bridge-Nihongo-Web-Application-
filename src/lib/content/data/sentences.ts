import type { SentenceSeed } from "../seed-types";

/** Example sentences that bind vocabulary and grammar together — the bridge the
 *  reading/listening modules and the SRS sentence cards are built on. Furigana
 *  is stored as inline <ruby> so the reader can toggle it per-word. */
export const SENTENCES: SentenceSeed[] = [
  {
    japanese: "私は学生です。",
    furigana: "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。",
    english: "I am a student.",
    jlpt: "N5",
    vocab: ["学生"],
    grammar: ["wa-topic", "desu-copula"],
  },
  {
    japanese: "水を飲みます。",
    furigana: "<ruby>水<rt>みず</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
    english: "I drink water.",
    jlpt: "N5",
    vocab: ["水"],
    grammar: ["wo-object"],
  },
  {
    japanese: "毎朝、日本語を勉強します。",
    furigana:
      "<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>します。",
    english: "I study Japanese every morning.",
    jlpt: "N5",
    vocab: ["日本語"],
    grammar: ["wo-object"],
  },
  {
    japanese: "あの山は大きいです。",
    furigana: "あの<ruby>山<rt>やま</rt></ruby>は<ruby>大<rt>おお</rt></ruby>きいです。",
    english: "That mountain is big.",
    jlpt: "N5",
    vocab: ["山", "大きい"],
    grammar: ["wa-topic", "desu-copula"],
  },
  {
    japanese: "先生を待っています。",
    furigana: "<ruby>先生<rt>せんせい</rt></ruby>を<ruby>待<rt>ま</rt></ruby>っています。",
    english: "I am waiting for the teacher.",
    jlpt: "N5",
    vocab: ["先生", "待つ"],
    grammar: ["te-iru", "te-form"],
  },
  {
    japanese: "本を持っていますか。",
    furigana: "<ruby>本<rt>ほん</rt></ruby>を<ruby>持<rt>も</rt></ruby>っていますか。",
    english: "Do you have a book?",
    jlpt: "N4",
    vocab: ["持つ"],
    grammar: ["te-iru"],
  },
  {
    japanese: "日本に行ったことがあります。",
    furigana: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>行<rt>い</rt></ruby>ったことがあります。",
    english: "I have been to Japan.",
    jlpt: "N4",
    vocab: ["行く"],
    grammar: ["ta-koto-ga-aru"],
  },
  {
    japanese: "毎日運動するようにしています。",
    furigana:
      "<ruby>毎日<rt>まいにち</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>するようにしています。",
    english: "I try to exercise every day.",
    jlpt: "N3",
    grammar: ["youni-suru", "te-iru"],
  },
  {
    japanese: "天気予報によると、明日は雨だそうだ。",
    furigana:
      "<ruby>天気<rt>てんき</rt></ruby><ruby>予報<rt>よほう</rt></ruby>によると、<ruby>明日<rt>あした</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>だそうだ。",
    english: "According to the forecast, it will rain tomorrow.",
    jlpt: "N3",
    grammar: ["souda-hearsay"],
  },
  {
    japanese: "時間が増えました。",
    furigana: "<ruby>時間<rt>じかん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えました。",
    english: "The amount of time increased.",
    jlpt: "N3",
    vocab: ["時間", "増える"],
  },
  {
    japanese: "自分で確認しなければなりません。",
    furigana:
      "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しなければなりません。",
    english: "You have to confirm it yourself.",
    jlpt: "N2",
    vocab: ["自分", "確認"],
    grammar: ["nakereba-naranai"],
  },
];
