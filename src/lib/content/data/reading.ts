import type { PassageSeed } from "../seed-types";

/**
 * Graded reading passages.
 *
 * Stored on the Course → Unit → Lesson tables (kind = READING) rather than a
 * bespoke table: a passage is a lesson made of blocks, which is exactly what
 * that model already expresses. The Reading room queries lessons of this kind;
 * Study skips the reading course so the same rows don't appear twice.
 *
 * Furigana is inline <ruby>, matching the sentence corpus, so the reader's
 * per-passage furigana toggle is a pure CSS switch with no re-parsing.
 */
export const PASSAGES: PassageSeed[] = [
  {
    slug: "my-morning",
    title: "My Morning",
    titleJa: "わたしの朝",
    jlpt: "N5",
    minutes: 3,
    summary: "A simple daily-routine description in polite present tense.",
    paragraphs: [
      {
        furigana:
          "<ruby>私<rt>わたし</rt></ruby>は<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>六時<rt>ろくじ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きます。まず<ruby>水<rt>みず</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
        english: "I get up at six every morning. First I drink water.",
      },
      {
        furigana:
          "それから<ruby>朝<rt>あさ</rt></ruby>ごはんを<ruby>食<rt>た</rt></ruby>べます。パンと<ruby>卵<rt>たまご</rt></ruby>を<ruby>食<rt>た</rt></ruby>べます。コーヒーも<ruby>飲<rt>の</rt></ruby>みます。",
        english: "After that I eat breakfast. I eat bread and eggs. I drink coffee too.",
      },
      {
        furigana:
          "<ruby>七時半<rt>しちじはん</rt></ruby>に<ruby>家<rt>いえ</rt></ruby>を<ruby>出<rt>で</rt></ruby>ます。<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>大学<rt>だいがく</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。",
        english: "I leave the house at seven thirty. I go to university by train.",
      },
    ],
    vocabKey: [
      { word: "毎朝", reading: "まいあさ", meaning: "every morning" },
      { word: "起きる", reading: "おきる", meaning: "to get up" },
      { word: "飲む", reading: "のむ", meaning: "to drink" },
      { word: "食べる", reading: "たべる", meaning: "to eat" },
      { word: "電車", reading: "でんしゃ", meaning: "train" },
      { word: "大学", reading: "だいがく", meaning: "university" },
    ],
    questions: [
      {
        prompt: "What time does the writer get up?",
        choices: ["6:00", "6:30", "7:00", "7:30"],
        answerIndex: 0,
        explain: "六時 (ろくじ) = six o'clock.",
      },
      {
        prompt: "How does the writer travel to university?",
        choices: ["By bus", "By train", "By bicycle", "On foot"],
        answerIndex: 1,
        explain: "電車で — で marks the means of transport.",
      },
    ],
  },
  {
    slug: "the-old-bookshop",
    title: "The Old Bookshop",
    titleJa: "古い本屋",
    jlpt: "N4",
    minutes: 4,
    summary: "A short narrative using て-form and the progressive.",
    paragraphs: [
      {
        furigana:
          "<ruby>駅<rt>えき</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>古<rt>ふる</rt></ruby>い<ruby>本屋<rt>ほんや</rt></ruby>があります。<ruby>店<rt>みせ</rt></ruby>は<ruby>小<rt>ちい</rt></ruby>さいですが、<ruby>本<rt>ほん</rt></ruby>がたくさんあります。",
        english:
          "There is an old bookshop near the station. The shop is small, but it has many books.",
      },
      {
        furigana:
          "おじいさんが<ruby>一人<rt>ひとり</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いています。いつも<ruby>静<rt>しず</rt></ruby>かに<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んでいます。",
        english: "An old man works there alone. He is always quietly reading a book.",
      },
      {
        furigana:
          "<ruby>私<rt>わたし</rt></ruby>は<ruby>先週<rt>せんしゅう</rt></ruby>、そこで<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>辞書<rt>じしょ</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。おじいさんは「がんばってください」と<ruby>言<rt>い</rt></ruby>いました。",
        english:
          "Last week I bought a Japanese dictionary there. The old man said, “Please do your best.”",
      },
    ],
    vocabKey: [
      { word: "本屋", reading: "ほんや", meaning: "bookshop" },
      { word: "働く", reading: "はたらく", meaning: "to work" },
      { word: "静か", reading: "しずか", meaning: "quiet" },
      { word: "先週", reading: "せんしゅう", meaning: "last week" },
      { word: "辞書", reading: "じしょ", meaning: "dictionary" },
    ],
    questions: [
      {
        prompt: "Where is the bookshop?",
        choices: ["Near the station", "Next to a school", "In a park", "By the river"],
        answerIndex: 0,
        explain: "駅の近く = near the station.",
      },
      {
        prompt: "働いています expresses…",
        choices: ["a past action", "an ongoing state", "a wish", "an obligation"],
        answerIndex: 1,
        explain: "て-form + いる describes an ongoing action or continuing state.",
      },
    ],
  },
  {
    slug: "weather-forecast",
    title: "Tomorrow's Weather",
    titleJa: "明日の天気",
    jlpt: "N3",
    minutes: 4,
    summary: "Reported speech with 〜そうだ and conditional advice.",
    paragraphs: [
      {
        furigana:
          "<ruby>天気<rt>てんき</rt></ruby><ruby>予報<rt>よほう</rt></ruby>によると、<ruby>明日<rt>あした</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>だそうだ。<ruby>気温<rt>きおん</rt></ruby>も<ruby>下<rt>さ</rt></ruby>がるらしい。",
        english:
          "According to the weather forecast, it will rain tomorrow. The temperature is apparently going to drop as well.",
      },
      {
        furigana:
          "<ruby>出<rt>で</rt></ruby>かける<ruby>人<rt>ひと</rt></ruby>は<ruby>傘<rt>かさ</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>行<rt>い</rt></ruby>ったほうがいい。<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れるかもしれない。",
        english: "People going out had better take an umbrella. The trains may be delayed.",
      },
      {
        furigana:
          "<ruby>週末<rt>しゅうまつ</rt></ruby>までに<ruby>天気<rt>てんき</rt></ruby>は<ruby>回復<rt>かいふく</rt></ruby>するようにみえる。",
        english: "It looks as though the weather will recover by the weekend.",
      },
    ],
    vocabKey: [
      { word: "天気予報", reading: "てんきよほう", meaning: "weather forecast" },
      { word: "気温", reading: "きおん", meaning: "temperature" },
      { word: "傘", reading: "かさ", meaning: "umbrella" },
      { word: "遅れる", reading: "おくれる", meaning: "to be late, delayed" },
      { word: "回復", reading: "かいふく", meaning: "recovery" },
    ],
    questions: [
      {
        prompt: "〜だそうだ marks the information as…",
        choices: [
          "the writer's opinion",
          "heard from another source",
          "a direct observation",
          "a command",
        ],
        answerIndex: 1,
        explain: "そうだ after a plain form reports hearsay — here, the forecast.",
      },
      {
        prompt: "What advice is given to people going out?",
        choices: ["Stay home", "Take an umbrella", "Leave early", "Wear a coat"],
        answerIndex: 1,
        explain: "傘を持って行ったほうがいい = had better take an umbrella.",
      },
    ],
  },
];
