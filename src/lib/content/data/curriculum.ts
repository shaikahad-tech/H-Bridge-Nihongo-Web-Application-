import type { CourseSeed } from "../seed-types";

/**
 * The N5 curriculum — Course → Unit → Lesson → typed blocks.
 *
 * Lessons never inline their own copy of a kanji, word, or grammar point. They
 * reference the content graph by natural key (kanji literal, vocab word,
 * grammar slug) and the renderer resolves them at read time. That way a fix to
 * a reading or a meaning propagates everywhere it is taught, and a lesson can
 * never drift out of sync with the dictionary.
 */
export const CURRICULUM: CourseSeed[] = [
  {
    slug: "n5-foundations",
    title: "JLPT N5 Foundations",
    level: "N5",
    description:
      "From zero to reading your first Japanese sentences. Kana, the first hundred kanji, and the particles that hold a sentence together.",
    units: [
      // ── Unit 1 ────────────────────────────────────────────────────────────
      {
        slug: "writing-system",
        title: "The Writing System",
        summary: "Japanese uses three scripts at once. Start with the two phonetic ones.",
        lessons: [
          {
            slug: "hiragana-basics",
            title: "Hiragana: the base 46",
            kind: "INTRO",
            estMinutes: 15,
            objective: "Read and write every basic hiragana character.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "Hiragana is the foundation. Every Japanese word can be written in it, and grammar — particles, verb endings, adjective inflections — is written in it permanently. Learn these 46 characters and the language stops being decoration and starts being readable.",
                },
              },
              {
                kind: "callout",
                payload: {
                  tone: "indigo",
                  title: "How to approach it",
                  text: "Learn by row (あいうえお, かきくけこ, …), not alphabetically. Each row shares a consonant and cycles through the same five vowels, so you are really learning 5 vowels plus 9 consonants.",
                },
              },
              { kind: "kana-table", payload: { kind: "HIRAGANA", category: "GOJUON" } },
              {
                kind: "quiz",
                payload: {
                  questions: [
                    {
                      prompt: "Which character is read “ki”?",
                      choices: ["き", "さ", "ち", "ら"],
                      answerIndex: 0,
                      explain: "き is the k-row paired with the vowel i.",
                    },
                    {
                      prompt: "How many characters are in the basic gojūon set?",
                      choices: ["26", "46", "50", "108"],
                      answerIndex: 1,
                      explain:
                        "46 characters remain in modern use out of the historical 50-sound grid.",
                    },
                  ],
                },
              },
            ],
          },
          {
            slug: "hiragana-extended",
            title: "Dakuten, handakuten & yōon",
            kind: "CONCEPT",
            estMinutes: 12,
            objective: "Read voiced sounds and contracted syllables.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "Two small marks unlock a whole second layer of sounds. Dakuten (two ticks, ゛) voices a consonant: か ka → が ga. Handakuten (a small circle, ゜) turns the h-row into p: は ha → ぱ pa. And a small ゃゅょ after an i-row character fuses two sounds into one syllable: き + ゃ → きゃ kya.",
                },
              },
              { kind: "kana-table", payload: { kind: "HIRAGANA", category: "DAKUTEN" } },
              { kind: "kana-table", payload: { kind: "HIRAGANA", category: "YOON" } },
              {
                kind: "callout",
                payload: {
                  tone: "gold",
                  title: "Watch the size",
                  text: "きや (two full-size characters) is ki-ya — two syllables. きゃ (small ゃ) is kya — one. The size of the character changes the word.",
                },
              },
            ],
          },
          {
            slug: "katakana-basics",
            title: "Katakana: loanwords & emphasis",
            kind: "CONCEPT",
            estMinutes: 15,
            objective: "Recognise katakana and know when Japanese reaches for it.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "Katakana covers the same sounds as hiragana with a different set of shapes. It marks foreign loanwords (コーヒー kōhī, coffee), onomatopoeia, scientific names, and emphasis — roughly the job italics do in English.",
                },
              },
              { kind: "kana-table", payload: { kind: "KATAKANA", category: "GOJUON" } },
              {
                kind: "callout",
                payload: {
                  tone: "vermilion",
                  title: "The easy confusions",
                  text: "シ shi / ツ tsu and ソ so / ン n differ only in stroke direction. シ and ン sweep upward from the bottom-left; ツ and ソ come down from the top.",
                },
              },
            ],
          },
        ],
      },

      // ── Unit 2 ────────────────────────────────────────────────────────────
      {
        slug: "first-kanji",
        title: "Your First Kanji",
        summary: "Pictographs first — the kanji that still look like the thing they mean.",
        lessons: [
          {
            slug: "nature-kanji",
            title: "Nature: 日月山川",
            kind: "CONCEPT",
            estMinutes: 18,
            objective: "Read and write eight pictographic kanji and their core readings.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "The oldest kanji are pictures. Once you see the sun in 日 and the three peaks in 山, they stop being arbitrary strokes. Each kanji below carries two kinds of reading: on'yomi, borrowed from Chinese and used in compounds, and kun'yomi, the native Japanese word.",
                },
              },
              {
                kind: "kanji-card",
                payload: { literals: ["日", "月", "山", "川", "木", "水", "火", "田"] },
              },
              {
                kind: "callout",
                payload: {
                  tone: "indigo",
                  title: "Reading rule of thumb",
                  text: "A kanji standing alone or followed by hiragana usually takes its kun'yomi (山 = やま). Two kanji stuck together usually take on'yomi (火山 = かざん, volcano).",
                },
              },
              {
                kind: "vocab-list",
                payload: { words: ["水", "山", "川", "木", "水曜日", "火曜日"] },
              },
              {
                kind: "quiz",
                payload: {
                  questions: [
                    {
                      prompt: "水曜日 means which day?",
                      choices: ["Monday", "Tuesday", "Wednesday", "Friday"],
                      answerIndex: 2,
                      explain: "水 (water) + 曜日 (day of the week) = Wednesday.",
                    },
                    {
                      prompt: "Which reading of 山 would you expect in 富士山?",
                      choices: ["やま (kun)", "サン (on)", "かわ", "き"],
                      answerIndex: 1,
                      explain: "In a compound, on'yomi is typical: ふじさん.",
                    },
                  ],
                },
              },
            ],
          },
          {
            slug: "people-body-kanji",
            title: "People & the body",
            kind: "CONCEPT",
            estMinutes: 15,
            objective: "Read the kanji for people, body parts, and size.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "This set covers who is in the sentence and what they are doing it with. 人 is a walking figure; 大 is a person standing with arms outstretched — literally “big”.",
                },
              },
              {
                kind: "kanji-card",
                payload: { literals: ["人", "口", "目", "手", "女", "子", "大", "小"] },
              },
              {
                kind: "vocab-list",
                payload: {
                  words: ["人", "一人", "口", "目", "手", "女", "子供", "大きい", "小さい"],
                },
              },
            ],
          },
        ],
      },

      // ── Unit 3 ────────────────────────────────────────────────────────────
      {
        slug: "core-sentences",
        title: "Building a Sentence",
        summary: "Particles are the grammar. Get four of them right and you can say most things.",
        lessons: [
          {
            slug: "topic-and-copula",
            title: "は and です",
            kind: "CONCEPT",
            estMinutes: 14,
            objective: "State what something is, politely.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "The simplest Japanese sentence names a topic and says something about it. は marks the topic; です closes the statement politely. Everything else in N5 grammar hangs off this frame.",
                },
              },
              { kind: "grammar-point", payload: { slug: "wa-topic" } },
              { kind: "grammar-point", payload: { slug: "desu-copula" } },
              { kind: "example", payload: { sentences: ["私は学生です。"] } },
              {
                kind: "callout",
                payload: {
                  tone: "vermilion",
                  title: "The classic trap",
                  text: "は as a particle is pronounced wa, not ha. It is the only place the character changes its sound — and it happens in nearly every sentence you will write.",
                },
              },
              {
                kind: "quiz",
                payload: {
                  questions: [
                    {
                      prompt: "How is the particle は pronounced?",
                      choices: ["ha", "wa", "ba", "pa"],
                      answerIndex: 1,
                      explain:
                        "Written は, pronounced wa — but only when acting as the topic particle.",
                    },
                    {
                      prompt: "Which is the polite way to say “I am a student”?",
                      choices: ["私が学生。", "私は学生です。", "学生を私です。", "私は学生ます。"],
                      answerIndex: 1,
                      explain: "Topic + は + noun + です. ます attaches to verbs, not nouns.",
                    },
                  ],
                },
              },
            ],
          },
          {
            slug: "objects-and-destinations",
            title: "を and に",
            kind: "CONCEPT",
            estMinutes: 14,
            objective: "Mark what an action affects and where it goes.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "を marks the direct object — the thing being acted on. に marks a destination, a point in time, or an indirect object. Japanese word order is flexible precisely because these particles, not position, carry the roles.",
                },
              },
              { kind: "grammar-point", payload: { slug: "wo-object" } },
              { kind: "grammar-point", payload: { slug: "ni-particle" } },
              { kind: "example", payload: { sentences: ["水を飲みます。"] } },
              { kind: "vocab-list", payload: { words: ["食べる", "行く", "持つ", "待つ"] } },
            ],
          },
        ],
      },

      // ── Unit 4 ────────────────────────────────────────────────────────────
      {
        slug: "everyday-words",
        title: "Everyday Words",
        summary: "The vocabulary you will actually use on day one.",
        lessons: [
          {
            slug: "people-and-places",
            title: "People & places",
            kind: "PRACTICE",
            estMinutes: 12,
            objective: "Talk about who you are and where you study.",
            blocks: [
              {
                kind: "prose",
                payload: {
                  text: "先生 (teacher) is literally “born before”. 学生 (student) is “learning person”. Once kanji carry meaning, vocabulary stops being memorisation and starts being arithmetic.",
                },
              },
              {
                kind: "vocab-list",
                payload: { words: ["学生", "先生", "大学", "日本語", "自分", "時間"] },
              },
              { kind: "example", payload: { sentences: ["毎朝、日本語を勉強します。"] } },
            ],
          },
        ],
      },
    ],
  },
];
