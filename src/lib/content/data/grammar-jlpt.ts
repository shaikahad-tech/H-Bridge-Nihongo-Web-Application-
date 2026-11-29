import type { GrammarSeed } from "../seed-types";

/**
 * JLPT grammar guide — N5 → N1.
 *
 * The set of points per level follows the widely-used tanos.co.uk JLPT grammar
 * lists (Jonathan Waller, CC-BY): those lists are the community standard for
 * *which* patterns belong to each level. Patterns, meanings and example
 * sentences here are written for this app. Slugs that already appear in the
 * sentence corpus (wa-topic, wo-object, te-form, …) are kept so those links
 * keep resolving.
 *
 * This supersedes the small starter set in grammar.ts as the seed's grammar
 * source; it is intentionally the spine of the Study curriculum's grammar units.
 */
export const GRAMMAR_JLPT: GrammarSeed[] = [
  // ══════════════════════════════════════════════════════════════════════════
  //  N5
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "wa-topic",
    title: "〜は",
    structure: "[Noun] + は + [comment]",
    jlpt: "N5",
    summary: "Marks the topic — what the sentence is about.",
    explanation:
      "は (pronounced 'wa' as a particle) sets the topic: the thing the rest of the sentence comments on. It often reads as 'as for…'. The topic is frequently the subject but does not have to be.",
    usageNotes:
      "Written は, pronounced 'wa'. Use it to establish or contrast what you're talking about.",
    commonMistakes:
      "Confusing は with the subject marker が. は backgrounds known information; が introduces or emphasises new information.",
    related: [
      { slug: "desu-copula", kind: "SIMILAR" },
      { slug: "ga-subject", kind: "CONTRAST" },
    ],
    examples: [
      { japanese: "私は学生です。", english: "I am a student." },
      { japanese: "今日は暑いです。", english: "Today is hot." },
    ],
  },
  {
    slug: "desu-copula",
    title: "〜です",
    structure: "[Noun / な-adjective] + です",
    jlpt: "N5",
    summary: "The polite 'to be' — links a topic to a noun or adjective.",
    explanation:
      "です is the polite copula, equivalent to 'is/are'. It attaches to nouns and な-adjectives to make polite statements, and follows い-adjectives for politeness without changing their meaning.",
    usageNotes: "Past tense is でした; negative is ではありません / じゃないです.",
    commonMistakes:
      "Adding です directly after a plain verb — verbs are already complete; use the ます-form instead.",
    related: [{ slug: "wa-topic", kind: "SIMILAR" }],
    examples: [
      { japanese: "これは本です。", english: "This is a book." },
      { japanese: "昨日は休みでした。", english: "Yesterday was a day off." },
    ],
  },
  {
    slug: "ga-subject",
    title: "〜が",
    structure: "[Noun] + が + [predicate]",
    jlpt: "N5",
    summary: "Marks the grammatical subject, often new or emphasised information.",
    explanation:
      "が marks the subject of a sentence. It highlights new information, answers 'who/what?', and is required with existence verbs (あります/います) and many adjectives of feeling like 好き and 上手.",
    usageNotes: "Use が for the thing you can do / like / that exists: 日本語がわかります.",
    commonMistakes:
      "Using は when introducing something for the first time — new subjects usually take が.",
    related: [
      { slug: "wa-topic", kind: "CONTRAST" },
      { slug: "arimasu-imasu", kind: "SIMILAR" },
    ],
    examples: [
      { japanese: "猫がいます。", english: "There is a cat." },
      { japanese: "だれが来ましたか。", english: "Who came?" },
    ],
  },
  {
    slug: "wo-object",
    title: "〜を",
    structure: "[Noun] + を + [transitive verb]",
    jlpt: "N5",
    summary: "Marks the direct object that receives the action.",
    explanation:
      "を marks the direct object — the thing the verb acts on. It also marks the place through/from which motion happens (公園を散歩する, 家を出る).",
    usageNotes: "Written を but pronounced 'o'. Only used as a particle.",
    commonMistakes: "Using を with intransitive verbs — 行く and 来る take に/へ, not を.",
    related: [{ slug: "ni-particle", kind: "SIMILAR" }],
    examples: [
      { japanese: "水を飲みます。", english: "I drink water." },
      { japanese: "毎朝、新聞を読みます。", english: "I read the newspaper every morning." },
    ],
  },
  {
    slug: "ni-particle",
    title: "〜に",
    structure: "[Time / place / target] + に",
    jlpt: "N5",
    summary: "Points to a specific time, destination, or target of an action.",
    explanation:
      "に has several core jobs: a point in time (三時に), a destination (東京に行く), an indirect object/recipient (友達に電話する), and location of existence (机の上にある).",
    usageNotes:
      "Use に for specific clock times and dates; don't use it for relative times like 今日 or 明日.",
    commonMistakes: "Adding に to 今日・明日・毎日 — these never take に.",
    related: [
      { slug: "de-place", kind: "CONTRAST" },
      { slug: "he-direction", kind: "SIMILAR" },
    ],
    examples: [
      { japanese: "七時に起きます。", english: "I get up at seven." },
      { japanese: "学校に行きます。", english: "I go to school." },
    ],
  },
  {
    slug: "de-place",
    title: "〜で",
    structure: "[Place / means] + で",
    jlpt: "N5",
    summary: "Marks where an action happens, or the means used.",
    explanation:
      "で marks the place an action occurs (図書館で勉強する) and the means or tool (電車で行く, はしで食べる). Contrast with に, which marks existence and destination rather than activity.",
    usageNotes: "Action location = で; existence location = に.",
    commonMistakes:
      "Using に for the place of an action — 'I study at the library' is 図書館で, not 図書館に.",
    related: [{ slug: "ni-particle", kind: "CONTRAST" }],
    examples: [
      { japanese: "カフェでコーヒーを飲みます。", english: "I drink coffee at a café." },
      { japanese: "バスで行きます。", english: "I go by bus." },
    ],
  },
  {
    slug: "he-direction",
    title: "〜へ",
    structure: "[Place] + へ",
    jlpt: "N5",
    summary: "Marks direction of movement — toward a place.",
    explanation:
      "へ marks the direction of movement and overlaps heavily with に for destinations. へ stresses the direction/heading, に stresses arrival at the goal.",
    usageNotes: "Written へ, pronounced 'e'. Often interchangeable with に after motion verbs.",
    related: [{ slug: "ni-particle", kind: "SIMILAR" }],
    examples: [{ japanese: "日本へ行きます。", english: "I'm going to Japan." }],
  },
  {
    slug: "no-possessive",
    title: "〜の",
    structure: "[Noun A] + の + [Noun B]",
    jlpt: "N5",
    summary: "Links two nouns — possession, type, or belonging.",
    explanation:
      "の joins nouns: 私の本 (my book), 日本語の先生 (Japanese teacher), 東京の大学 (a university in Tokyo). It can also nominalise, standing in for a noun already understood: 赤いのをください.",
    usageNotes: "A の B means B is the main noun, modified by A.",
    related: [{ slug: "wa-topic", kind: "SIMILAR" }],
    examples: [
      { japanese: "これは私の傘です。", english: "This is my umbrella." },
      { japanese: "日本語の本を読みます。", english: "I read a Japanese book." },
    ],
  },
  {
    slug: "mo-also",
    title: "〜も",
    structure: "[Noun] + も",
    jlpt: "N5",
    summary: "'Also / too' — replaces は, が, or を.",
    explanation:
      "も means 'also' or 'too' and replaces は/が/を. Repeated, it means 'both… and…' (AもBも). With a negative it means 'not even'.",
    commonMistakes: "Keeping は/が/を alongside も — も replaces them, it doesn't stack.",
    examples: [
      { japanese: "私も行きます。", english: "I'll go too." },
      { japanese: "コーヒーもお茶も好きです。", english: "I like both coffee and tea." },
    ],
  },
  {
    slug: "ka-question",
    title: "〜か",
    structure: "[Sentence] + か",
    jlpt: "N5",
    summary: "Turns a statement into a question.",
    explanation:
      "Adding か to the end of a polite sentence makes it a question — no word-order change needed. It also joins alternatives: コーヒーか お茶 (coffee or tea).",
    usageNotes:
      "In speech the か is often dropped and replaced by rising intonation, but keep it in polite/written Japanese.",
    examples: [
      { japanese: "学生ですか。", english: "Are you a student?" },
      { japanese: "何を食べますか。", english: "What will you eat?" },
    ],
  },
  {
    slug: "arimasu-imasu",
    title: "あります・います",
    structure: "[Place] に [thing] が あります／います",
    jlpt: "N5",
    summary: "Existence — あります for things, います for living beings.",
    explanation:
      "あります states that an inanimate thing exists; います is for people and animals. The location takes に and the thing that exists takes が.",
    commonMistakes:
      "Using あります for people or います for objects — the animate/inanimate split is strict.",
    related: [{ slug: "ga-subject", kind: "SIMILAR" }],
    examples: [
      { japanese: "机の上に本があります。", english: "There is a book on the desk." },
      { japanese: "教室に学生がいます。", english: "There are students in the classroom." },
    ],
  },
  {
    slug: "i-adjective",
    title: "い-adjectives",
    structure: "[い-adjective] + Noun／です",
    jlpt: "N5",
    summary: "Adjectives ending in い; conjugate by changing い.",
    explanation:
      "い-adjectives attach directly to nouns (高い山) and conjugate on the い: negative 〜くない, past 〜かった, past-negative 〜くなかった. です adds politeness without changing the stem.",
    usageNotes: "いい is irregular — negative よくない, past よかった.",
    commonMistakes: "Saying 高いくない — drop the final い before adding くない: 高くない.",
    examples: [
      { japanese: "この本は面白いです。", english: "This book is interesting." },
      { japanese: "昨日は寒くなかったです。", english: "It wasn't cold yesterday." },
    ],
  },
  {
    slug: "na-adjective",
    title: "な-adjectives",
    structure: "[な-adjective] + な + Noun",
    jlpt: "N5",
    summary: "Adjectives that need な before a noun; conjugate like nouns.",
    explanation:
      "な-adjectives take な when modifying a noun (静かな町) and behave like nouns otherwise: negative 〜ではない, past 〜だった. With です they form polite statements.",
    commonMistakes:
      "Dropping the な before a noun — it's 有名な人, not 有名人 (which is a separate compound noun).",
    related: [{ slug: "i-adjective", kind: "CONTRAST" }],
    examples: [
      { japanese: "ここは静かな場所です。", english: "This is a quiet place." },
      { japanese: "彼は親切です。", english: "He is kind." },
    ],
  },
  {
    slug: "masu-form",
    title: "〜ます",
    structure: "[Verb stem] + ます",
    jlpt: "N5",
    summary: "The polite non-past verb form.",
    explanation:
      "The ます-form is the standard polite verb ending: negative 〜ません, past 〜ました, past-negative 〜ませんでした. It expresses present habit or future action.",
    related: [{ slug: "mashou", kind: "SIMILAR" }],
    examples: [
      { japanese: "毎日日本語を勉強します。", english: "I study Japanese every day." },
      { japanese: "昨日映画を見ました。", english: "I watched a movie yesterday." },
    ],
  },
  {
    slug: "te-form",
    title: "〜て form",
    structure: "Verb stem + て / で",
    jlpt: "N5",
    summary: "The connective verb form — the gateway to dozens of patterns.",
    explanation:
      "The て-form joins clauses ('do X and then Y'), makes requests with ください, and underlies progressive ている, permission てもいい, and many more. Formation depends on the verb group.",
    usageNotes:
      "Godan て-form follows the euphonic rules (く→いて, ぐ→いで, む/ぶ/ぬ→んで, う/つ/る→って, す→して).",
    commonMistakes: "Mixing up 行く → 行って (irregular; not 行いて).",
    related: [
      { slug: "te-kudasai", kind: "SIMILAR" },
      { slug: "te-iru", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "朝起きて、顔を洗います。",
        english: "I get up in the morning and wash my face.",
      },
    ],
  },
  {
    slug: "te-kudasai",
    title: "〜てください",
    structure: "Verb (て-form) + ください",
    jlpt: "N5",
    summary: "A polite request or instruction — 'please do…'.",
    explanation:
      "て + ください asks someone to do something politely. The negative request 'please don't…' is ないで + ください.",
    related: [{ slug: "te-form", kind: "PREREQUISITE" }],
    examples: [
      { japanese: "ここに名前を書いてください。", english: "Please write your name here." },
      { japanese: "心配しないでください。", english: "Please don't worry." },
    ],
  },
  {
    slug: "te-iru",
    title: "〜ている",
    structure: "Verb (て-form) + いる",
    jlpt: "N5",
    summary: "Ongoing action or a continuing resulting state.",
    explanation:
      "て + いる expresses an action in progress (本を読んでいる) or a state that resulted from a change and still holds (結婚している, 'is married'). Polite form is 〜ています.",
    commonMistakes: "Reading 知っている as 'am knowing' — it means the resulting state 'know'.",
    related: [{ slug: "te-form", kind: "PREREQUISITE" }],
    examples: [
      { japanese: "今、音楽を聞いています。", english: "I'm listening to music now." },
      { japanese: "彼は東京に住んでいます。", english: "He lives in Tokyo." },
    ],
  },
  {
    slug: "te-mo-ii",
    title: "〜てもいい",
    structure: "Verb (て-form) + もいい（です）",
    jlpt: "N5",
    summary: "Permission — 'may / it's okay to…'.",
    explanation:
      "て + もいい grants or asks permission. As a question it means 'may I…?'. The opposite, prohibition, is てはいけない.",
    related: [{ slug: "te-wa-ikenai", kind: "CONTRAST" }],
    examples: [{ japanese: "写真を撮ってもいいですか。", english: "May I take a photo?" }],
  },
  {
    slug: "te-wa-ikenai",
    title: "〜てはいけない",
    structure: "Verb (て-form) + はいけない",
    jlpt: "N5",
    summary: "Prohibition — 'must not / may not…'.",
    explanation:
      "て + はいけない states a rule against doing something. Casual speech contracts では to じゃ: 入っちゃいけない.",
    related: [{ slug: "te-mo-ii", kind: "CONTRAST" }],
    examples: [
      { japanese: "ここでたばこを吸ってはいけません。", english: "You must not smoke here." },
    ],
  },
  {
    slug: "tai-want",
    title: "〜たい",
    structure: "Verb stem + たい",
    jlpt: "N5",
    summary: "Express your own desire to do something.",
    explanation:
      "たい attaches to the verb stem to say 'want to do'. It conjugates like an い-adjective (たくない, たかった). For a third person's desire, use たがっている.",
    commonMistakes: "Using たい for someone else's wants — that needs たがる / たがっている.",
    examples: [
      { japanese: "日本へ行きたいです。", english: "I want to go to Japan." },
      { japanese: "何も食べたくないです。", english: "I don't want to eat anything." },
    ],
  },
  {
    slug: "hoshii",
    title: "〜がほしい",
    structure: "[Noun] + がほしい",
    jlpt: "N5",
    summary: "Want a thing (a noun, not an action).",
    explanation:
      "ほしい expresses wanting to possess a noun. Like たい it's an い-adjective and describes the speaker's desire; a third party's is ほしがっている.",
    related: [{ slug: "tai-want", kind: "SIMILAR" }],
    examples: [{ japanese: "新しいパソコンがほしいです。", english: "I want a new computer." }],
  },
  {
    slug: "mashou",
    title: "〜ましょう／ましょうか",
    structure: "Verb stem + ましょう（か）",
    jlpt: "N5",
    summary: "Suggest doing something together — 'let's…'.",
    explanation:
      "ましょう proposes doing something together; ましょうか offers to do something or checks the other person's wish ('shall we/I?').",
    related: [{ slug: "masu-form", kind: "PREREQUISITE" }],
    examples: [
      { japanese: "一緒に昼ご飯を食べましょう。", english: "Let's eat lunch together." },
      { japanese: "窓を開けましょうか。", english: "Shall I open the window?" },
    ],
  },
  {
    slug: "kara-because",
    title: "〜から（reason）",
    structure: "[Reason] + から、[result]",
    jlpt: "N5",
    summary: "State a reason — 'because / so'.",
    explanation:
      "から after a clause gives a subjective reason. The reason comes first, the result second. Compare ので, which is softer and more objective.",
    related: [{ slug: "node-because", kind: "SIMILAR" }],
    examples: [
      { japanese: "寒いから、窓を閉めます。", english: "It's cold, so I'll close the window." },
    ],
  },
  {
    slug: "kara-made",
    title: "〜から〜まで",
    structure: "[Start] から [end] まで",
    jlpt: "N5",
    summary: "'From … to …' — range of time or space.",
    explanation:
      "から marks a starting point and まで an end point, for both time (九時から五時まで) and place (家から駅まで).",
    examples: [
      { japanese: "月曜日から金曜日まで働きます。", english: "I work from Monday to Friday." },
    ],
  },
  {
    slug: "to-and",
    title: "〜と（and / with）",
    structure: "[Noun] と [Noun] ／ [person] と",
    jlpt: "N5",
    summary: "Joins nouns exhaustively, or marks 'with someone'.",
    explanation:
      "と links a complete list of nouns ('A and B') and marks the person you do something with (友達と行く). For a partial list, use や.",
    related: [{ slug: "ya-and", kind: "CONTRAST" }],
    examples: [
      { japanese: "パンと卵を買いました。", english: "I bought bread and eggs." },
      { japanese: "family と旅行します。", english: "I travel with my family." },
    ],
  },
  {
    slug: "ya-and",
    title: "〜や",
    structure: "[Noun] や [Noun]（など）",
    jlpt: "N5",
    summary: "Lists examples non-exhaustively — 'things like A and B'.",
    explanation:
      "や joins nouns as representative examples, implying the list is not complete. It's often paired with など ('etc.').",
    related: [{ slug: "to-and", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "机の上に本やペンなどがあります。",
        english: "There are books, pens, and so on, on the desk.",
      },
    ],
  },
  {
    slug: "adjective-past",
    title: "Adjective past tense",
    structure: "い-adj: 〜かった／な-adj: 〜だった",
    jlpt: "N5",
    summary: "Past forms of adjectives.",
    explanation:
      "い-adjectives form the past by replacing い with かった (楽しい→楽しかった). な-adjectives and nouns use だった / でした (静かだった, 静かでした).",
    commonMistakes: "Saying 楽しいでした — the past is already in かった: 楽しかったです.",
    related: [{ slug: "i-adjective", kind: "PREREQUISITE" }],
    examples: [{ japanese: "旅行は楽しかったです。", english: "The trip was fun." }],
  },
  {
    slug: "mae-ni",
    title: "〜前に",
    structure: "Verb (dict.) / Noun の + 前に",
    jlpt: "N5",
    summary: "'Before doing…' — sequence of actions.",
    explanation:
      "前に marks what happens before something else. Verbs stay in the dictionary form regardless of the main clause's tense; nouns take の.",
    related: [{ slug: "te-kara", kind: "CONTRAST" }],
    examples: [
      { japanese: "寝る前に歯を磨きます。", english: "I brush my teeth before sleeping." },
    ],
  },
  {
    slug: "te-kara",
    title: "〜てから",
    structure: "Verb (て-form) + から",
    jlpt: "N5",
    summary: "'After doing…, then…' — ordered actions.",
    explanation:
      "てから emphasises that the second action happens only after the first is finished. Different from plain て, which just links actions loosely.",
    related: [
      { slug: "mae-ni", kind: "CONTRAST" },
      { slug: "te-form", kind: "PREREQUISITE" },
    ],
    examples: [
      {
        japanese: "宿題をしてから、テレビを見ます。",
        english: "After doing my homework, I watch TV.",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  N4
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "potential-form",
    title: "Potential form（〜られる／〜える）",
    structure: "Godan: 〜える／Ichidan: 〜られる／する→できる",
    jlpt: "N4",
    summary: "Express ability or possibility — 'can do'.",
    explanation:
      "The potential form says you're able to do something. Godan verbs shift the final -u to -eru (書く→書ける); ichidan verbs take られる (食べる→食べられる); する→できる, 来る→来られる. The object usually takes が.",
    commonMistakes: "Use 書ける for the ability to write. 書かれる is passive. Both が and を occur with potential verbs depending on context.",
    related: [{ slug: "koto-ga-dekiru", kind: "SIMILAR" }],
    examples: [
      { japanese: "私は漢字が読めます。", english: "I can read kanji." },
      { japanese: "明日は来られません。", english: "I can't come tomorrow." },
    ],
  },
  {
    slug: "koto-ga-dekiru",
    title: "〜ことができる",
    structure: "Verb (dict.) + ことができる",
    jlpt: "N4",
    summary: "Another way to say 'can / be able to'.",
    explanation:
      "Dictionary form + ことができる expresses ability, a bit more formal than the potential form. ことができない is the negative.",
    related: [{ slug: "potential-form", kind: "SIMILAR" }],
    examples: [{ japanese: "彼はピアノを弾くことができます。", english: "He can play the piano." }],
  },
  {
    slug: "volitional",
    title: "Volitional form（〜よう／〜おう）",
    structure: "Godan: 〜おう／Ichidan: 〜よう",
    jlpt: "N4",
    summary: "The plain 'let's' — intention or suggestion.",
    explanation:
      "The volitional is the casual equivalent of ましょう: 行こう ('let's go'). With と思う it expresses personal intention ('I think I'll…').",
    related: [
      { slug: "mashou", kind: "SIMILAR" },
      { slug: "you-to-omou", kind: "SIMILAR" },
    ],
    examples: [{ japanese: "少し休もう。", english: "Let's take a little break." }],
  },
  {
    slug: "you-to-omou",
    title: "〜ようと思う",
    structure: "Verb (volitional) + と思う",
    jlpt: "N4",
    summary: "State an intention — 'I think I'll…'.",
    explanation:
      "Volitional + と思う expresses a decision the speaker has been considering. ようと思っている suggests an intention held over time.",
    related: [
      { slug: "volitional", kind: "PREREQUISITE" },
      { slug: "tsumori", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "来年、留学しようと思います。",
        english: "I'm thinking of studying abroad next year.",
      },
    ],
  },
  {
    slug: "tsumori",
    title: "〜つもり",
    structure: "Verb (dict. / ない) + つもり",
    jlpt: "N4",
    summary: "A firm plan or intention.",
    explanation:
      "つもり states a settled intention, stronger than ようと思う. The negative intention is ないつもり ('intend not to') or つもりはない ('have no intention of').",
    related: [
      { slug: "you-to-omou", kind: "SIMILAR" },
      { slug: "yotei", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "夏休みに国へ帰るつもりです。",
        english: "I intend to go home during summer vacation.",
      },
    ],
  },
  {
    slug: "ta-koto-ga-aru",
    title: "〜たことがある",
    structure: "Verb (past plain) + ことがある",
    jlpt: "N4",
    summary: "Describe past experience — 'have done before'.",
    explanation:
      "Past plain + ことがある says you've experienced something at least once. Present-tense ことがある (dict. form) instead means 'there are times when…'.",
    related: [{ slug: "koto-ga-dekiru", kind: "CONTRAST" }],
    examples: [{ japanese: "日本に行ったことがあります。", english: "I have been to Japan." }],
  },
  {
    slug: "nakereba-naranai",
    title: "〜なければならない",
    structure: "Verb (ない-stem) + なければならない",
    jlpt: "N4",
    summary: "Obligation — 'must / have to'.",
    explanation:
      "なければならない expresses a necessity or duty. Casual/spoken variants include なければいけない and なきゃ. The near-synonym なくてはいけない is interchangeable in most contexts.",
    usageNotes:
      "Drop the final い of the ない-form and add ければならない: 行く→行かなければならない.",
    related: [{ slug: "nakute-mo-ii", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "明日までにレポートを出さなければなりません。",
        english: "I must submit the report by tomorrow.",
      },
    ],
  },
  {
    slug: "nakute-mo-ii",
    title: "〜なくてもいい",
    structure: "Verb (ない-stem) + なくてもいい",
    jlpt: "N4",
    summary: "Lack of obligation — 'don't have to'.",
    explanation:
      "なくてもいい says something is not necessary. It's the negative counterpart of なければならない.",
    related: [{ slug: "nakereba-naranai", kind: "CONTRAST" }],
    examples: [
      { japanese: "明日は来なくてもいいです。", english: "You don't have to come tomorrow." },
    ],
  },
  {
    slug: "ba-conditional",
    title: "〜ば（conditional）",
    structure: "Verb/adj (ば-form)",
    jlpt: "N4",
    summary: "General 'if' — a natural or logical consequence.",
    explanation:
      "The ば-conditional states that if one thing holds, another follows. It suits general truths and hypotheticals: 安ければ買う ('if it's cheap, I'll buy it').",
    related: [
      { slug: "tara-conditional", kind: "SIMILAR" },
      { slug: "to-conditional", kind: "SIMILAR" },
    ],
    examples: [{ japanese: "時間があれば、手伝います。", english: "If I have time, I'll help." }],
  },
  {
    slug: "tara-conditional",
    title: "〜たら",
    structure: "Verb/adj (past plain) + ら",
    jlpt: "N4",
    summary: "'When / if' — the most versatile conditional.",
    explanation:
      "たら covers both 'if' and 'when', and works for one-off situations: 家に帰ったら電話する ('when I get home, I'll call'). It's the go-to conditional in conversation.",
    related: [
      { slug: "ba-conditional", kind: "SIMILAR" },
      { slug: "nara-conditional", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "駅に着いたら、連絡してください。",
        english: "When you arrive at the station, please contact me.",
      },
    ],
  },
  {
    slug: "to-conditional",
    title: "〜と（conditional）",
    structure: "Verb/adj (dict.) + と",
    jlpt: "N4",
    summary: "'Whenever / if' — automatic, invariable results.",
    explanation:
      "と states that one thing inevitably follows another — natural laws, directions, machine behaviour: このボタンを押すと、ドアが開く. The result clause can't be a request or command.",
    commonMistakes:
      "Using と with a request or intention in the result clause — use たら/ば instead.",
    related: [{ slug: "tara-conditional", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "春になると、桜が咲きます。",
        english: "When spring comes, the cherry blossoms bloom.",
      },
    ],
  },
  {
    slug: "nara-conditional",
    title: "〜なら",
    structure: "[Noun / plain form] + なら",
    jlpt: "N4",
    summary: "'If it's the case that…' — responding to a topic.",
    explanation:
      "なら picks up something just mentioned and gives advice or a reaction to it: 日本へ行くなら、京都がいい ('if you're going to Japan, Kyoto is good').",
    related: [{ slug: "tara-conditional", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "そのレストランなら、駅の近くにあります。",
        english: "If it's that restaurant, it's near the station.",
      },
    ],
  },
  {
    slug: "passive",
    title: "Passive form（〜られる）",
    structure: "Godan: 〜れる／Ichidan: 〜られる",
    jlpt: "N4",
    summary: "'Be done to' — the receiver's viewpoint, often adversative.",
    explanation:
      "The passive expresses that the subject is affected by an action. The agent takes に. Japanese often uses the 'suffering passive' for events that inconvenience the speaker: 雨に降られた.",
    commonMistakes:
      "Confusing passive られる with potential られる on ichidan verbs — context decides.",
    related: [{ slug: "causative", kind: "CONTRAST" }],
    examples: [
      { japanese: "先生に褒められました。", english: "I was praised by the teacher." },
      { japanese: "電車で足を踏まれた。", english: "My foot got stepped on in the train." },
    ],
  },
  {
    slug: "causative",
    title: "Causative form（〜せる／〜させる）",
    structure: "Godan: 〜せる／Ichidan: 〜させる",
    jlpt: "N4",
    summary: "'Make / let someone do' something.",
    explanation:
      "The causative expresses making or letting someone act. The person made to act takes に or を. する→させる, 来る→来させる.",
    related: [
      { slug: "passive", kind: "CONTRAST" },
      { slug: "causative-passive", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "母は妹に部屋を掃除させました。",
        english: "Mother made my sister clean the room.",
      },
    ],
  },
  {
    slug: "sugiru",
    title: "〜すぎる",
    structure: "Verb stem / adj stem + すぎる",
    jlpt: "N4",
    summary: "'Too much' — excess beyond what's appropriate.",
    explanation:
      "すぎる attaches to a verb stem or an adjective stem to mean doing/being something to excess: 食べすぎる (overeat), 高すぎる (too expensive).",
    examples: [{ japanese: "昨日は飲みすぎました。", english: "I drank too much yesterday." }],
  },
  {
    slug: "hoshii-te",
    title: "〜てほしい",
    structure: "Verb (て-form) + ほしい",
    jlpt: "N4",
    summary: "Want someone else to do something.",
    explanation:
      "て + ほしい expresses wanting another person to do something. The person is marked with に. For a negative wish, use ないでほしい.",
    related: [{ slug: "hoshii", kind: "SIMILAR" }],
    examples: [{ japanese: "手伝ってほしいです。", english: "I want you to help me." }],
  },
  {
    slug: "yasui-nikui",
    title: "〜やすい・〜にくい",
    structure: "Verb stem + やすい／にくい",
    jlpt: "N4",
    summary: "Easy or hard to do.",
    explanation:
      "Verb stem + やすい means 'easy to…'; + にくい means 'hard to…'. Both conjugate like い-adjectives: 読みやすい本, 食べにくい.",
    examples: [
      { japanese: "この本は分かりやすいです。", english: "This book is easy to understand." },
    ],
  },
  {
    slug: "ageru-kureru-morau",
    title: "あげる・くれる・もらう",
    structure: "Giving/receiving verbs (+ て-form for favours)",
    jlpt: "N4",
    summary: "Direction of giving and receiving, including favours.",
    explanation:
      "あげる = give (away from me), くれる = give (to me/my side), もらう = receive. With the て-form they express doing a favour: 教えてくれた ('did me the favour of teaching').",
    commonMistakes: "Using あげる when the action benefits you — that requires くれる.",
    examples: [
      {
        japanese: "友達が本を貸してくれました。",
        english: "My friend lent me a book (did me the favour).",
      },
      {
        japanese: "先生に日本語を教えてもらいました。",
        english: "I had the teacher teach me Japanese.",
      },
    ],
  },
  {
    slug: "deshou",
    title: "〜でしょう／だろう",
    structure: "[Plain form] + でしょう／だろう",
    jlpt: "N4",
    summary: "Probability or seeking agreement — 'probably / right?'.",
    explanation:
      "でしょう expresses likelihood ('probably') or, with rising intonation, seeks agreement ('…right?'). だろう is the plain form.",
    examples: [{ japanese: "明日は雨でしょう。", english: "It will probably rain tomorrow." }],
  },
  {
    slug: "tokoro",
    title: "〜ところ",
    structure: "Verb (dict./ている/た) + ところ",
    jlpt: "N4",
    summary: "The exact stage of an action — about to, in the middle of, just finished.",
    explanation:
      "ところ pins down timing: dict.-form + ところ ('about to'), ている + ところ ('in the middle of'), た + ところ ('just did').",
    examples: [
      { japanese: "今、出かけるところです。", english: "I'm just about to go out." },
      { japanese: "ご飯を食べたところです。", english: "I've just eaten." },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  N3
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "souda-hearsay",
    title: "〜そうだ（hearsay）",
    structure: "[Plain form] + そうだ",
    jlpt: "N3",
    summary: "Report information heard from another source.",
    explanation:
      "Plain form + そうだ reports second-hand information ('I hear that…'). It follows the plain form directly and does not conjugate. Distinguish it from the 'looks like' そう, which attaches to a stem.",
    commonMistakes:
      "Confusing hearsay そうだ (plain form + そうだ) with appearance そう (stem + そう): 雨だそうだ vs 雨が降りそう.",
    related: [
      { slug: "souda-appearance", kind: "CONTRAST" },
      { slug: "rashii", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "天気予報によると、明日は雨だそうだ。",
        english: "According to the forecast, it will rain tomorrow.",
      },
    ],
  },
  {
    slug: "souda-appearance",
    title: "〜そう（appearance）",
    structure: "Verb stem / adj stem + そう",
    jlpt: "N3",
    summary: "'Looks like / seems' — a judgement from what you observe.",
    explanation:
      "Stem + そう describes how something looks or seems about to happen: おいしそう ('looks tasty'), 降りそう ('looks like it'll rain'). いい→よさそう, ない→なさそう are irregular.",
    related: [
      { slug: "souda-hearsay", kind: "CONTRAST" },
      { slug: "you-da", kind: "SIMILAR" },
    ],
    examples: [
      {
        japanese: "このケーキ、おいしそうですね。",
        english: "This cake looks delicious, doesn't it?",
      },
    ],
  },
  {
    slug: "rashii",
    title: "〜らしい",
    structure: "[Plain form] + らしい",
    jlpt: "N3",
    summary: "'Seems / apparently' — a judgement from reliable information.",
    explanation:
      "らしい reports what seems to be the case based on information you've gathered. It can also mean 'typical of' (男らしい, 'manly').",
    related: [
      { slug: "you-da", kind: "SIMILAR" },
      { slug: "souda-hearsay", kind: "SIMILAR" },
    ],
    examples: [{ japanese: "彼はもう帰ったらしい。", english: "It seems he's already gone home." }],
  },
  {
    slug: "you-da",
    title: "〜ようだ／みたいだ",
    structure: "[Plain form] + ようだ（casual: みたいだ）",
    jlpt: "N3",
    summary: "'Seems / looks like' — a conclusion from direct evidence.",
    explanation:
      "ようだ draws a conclusion from what the speaker directly senses. みたいだ is the casual equivalent. Also used for resemblance/metaphor: 夢のようだ.",
    related: [
      { slug: "rashii", kind: "SIMILAR" },
      { slug: "souda-appearance", kind: "SIMILAR" },
    ],
    examples: [{ japanese: "誰かいるようだ。", english: "It seems someone is there." }],
  },
  {
    slug: "youni-suru",
    title: "〜ようにする",
    structure: "Verb (dict./ない) + ようにする",
    jlpt: "N3",
    summary: "Make an effort to do (or avoid) something habitually.",
    explanation:
      "ようにする expresses trying to make something a habit or standing practice. ようにしている stresses an ongoing effort.",
    related: [{ slug: "youni-naru", kind: "CONTRAST" }],
    examples: [
      { japanese: "毎日運動するようにしています。", english: "I try to exercise every day." },
    ],
  },
  {
    slug: "youni-naru",
    title: "〜ようになる",
    structure: "Verb (dict./potential) + ようになる",
    jlpt: "N3",
    summary: "A change reaching a new state — 'come to / start to'.",
    explanation:
      "ようになる marks a gradual change, especially reaching a new ability: 泳げるようになった ('came to be able to swim'). The negative change is なくなる.",
    related: [{ slug: "youni-suru", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "日本語が話せるようになりました。",
        english: "I've become able to speak Japanese.",
      },
    ],
  },
  {
    slug: "tame-ni",
    title: "〜ために",
    structure: "Verb (dict.) / Noun の + ために",
    jlpt: "N3",
    summary: "Purpose or benefit — 'in order to / for the sake of'.",
    explanation:
      "ために gives a purpose (dict. form) or a beneficiary (noun + の). For purpose it needs a volitional action; for a natural result use ように instead.",
    related: [{ slug: "youni-purpose", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "留学するために、お金を貯めています。",
        english: "I'm saving money in order to study abroad.",
      },
    ],
  },
  {
    slug: "youni-purpose",
    title: "〜ように（purpose）",
    structure: "Verb (potential / ない) + ように",
    jlpt: "N3",
    summary: "Purpose with a non-volitional verb — 'so that…'.",
    explanation:
      "ように marks a purpose that isn't directly willed, typically with potential or negative verbs: 忘れないようにメモする ('take notes so as not to forget').",
    related: [{ slug: "tame-ni", kind: "CONTRAST" }],
    examples: [
      {
        japanese: "後ろの人が聞こえるように、大きい声で話した。",
        english: "I spoke loudly so the people at the back could hear.",
      },
    ],
  },
  {
    slug: "noni-although",
    title: "〜のに",
    structure: "[Plain form] + のに",
    jlpt: "N3",
    summary: "'Even though / despite' — with a nuance of surprise or complaint.",
    explanation:
      "のに links two clauses that clash, adding a feeling of dissatisfaction or unexpectedness: 薬を飲んだのに、まだ痛い ('even though I took medicine, it still hurts').",
    related: [{ slug: "keredomo", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "約束したのに、彼は来なかった。",
        english: "Even though he promised, he didn't come.",
      },
    ],
  },
  {
    slug: "noun-modifying",
    title: "Noun-modifying clauses",
    structure: "[Plain-form clause] + Noun",
    jlpt: "N3",
    summary: "Put a whole clause in front of a noun to describe it.",
    explanation:
      "A plain-form clause can modify a noun directly, like a relative clause: 昨日読んだ本 ('the book I read yesterday'). The subject inside the clause often takes が or の.",
    examples: [
      { japanese: "これは母が作った料理です。", english: "This is the dish my mother made." },
    ],
  },
  {
    slug: "bakari",
    title: "〜ばかり",
    structure: "Noun / Verb (て / た) + ばかり",
    jlpt: "N3",
    summary: "'Nothing but / just did' — excess or immediacy.",
    explanation:
      "ばかり means 'only/nothing but' after a noun (ゲームばかりする) and 'just did' after the た-form (来たばかり). てばかりいる criticises a repeated action.",
    examples: [
      { japanese: "彼は文句ばかり言っている。", english: "He does nothing but complain." },
    ],
  },
  {
    slug: "hazu",
    title: "〜はず",
    structure: "[Plain form] + はず",
    jlpt: "N3",
    summary: "Logical expectation — 'should / ought to be'.",
    explanation:
      "はず expresses what you reasonably expect to be true based on evidence. はずがない denies that possibility ('couldn't possibly').",
    related: [{ slug: "wake", kind: "SIMILAR" }],
    examples: [
      { japanese: "彼はもう着いているはずです。", english: "He should have already arrived." },
    ],
  },
  {
    slug: "kamoshirenai",
    title: "〜かもしれない",
    structure: "[Plain form] + かもしれない",
    jlpt: "N3",
    summary: "Possibility — 'might / maybe'.",
    explanation:
      "かもしれない marks something as possible but uncertain, weaker than でしょう. The polite form is かもしれません.",
    examples: [{ japanese: "彼女は来ないかもしれない。", english: "She might not come." }],
  },
  {
    slug: "tokoro-de-verb",
    title: "〜ておく",
    structure: "Verb (て-form) + おく",
    jlpt: "N3",
    summary: "Do something in advance / leave it done.",
    explanation:
      "ておく means doing something ahead of time in preparation, or leaving a state as it is. Casual speech contracts ておく to とく: 買っとく.",
    examples: [
      {
        japanese: "パーティーの前に、飲み物を買っておきます。",
        english: "I'll buy drinks in advance before the party.",
      },
    ],
  },
  {
    slug: "te-shimau",
    title: "〜てしまう",
    structure: "Verb (て-form) + しまう",
    jlpt: "N3",
    summary: "Completion, or regret over something that happened.",
    explanation:
      "てしまう marks an action as fully completed, and often adds regret ('ended up…'). Casual contractions are ちゃう/じゃう: 食べちゃった.",
    examples: [
      { japanese: "宿題を忘れてしまった。", english: "I ended up forgetting my homework." },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  N2
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "wake-da",
    title: "〜わけだ",
    structure: "[Plain form] + わけだ",
    jlpt: "N2",
    summary: "'No wonder / that means' — a conclusion that naturally follows.",
    explanation:
      "わけだ presents something as the logical consequence of what was just said. わけではない softens a denial ('it's not that…'); わけにはいかない means 'can't (for social reasons)'.",
    related: [{ slug: "hazu", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "十年住んでいるのだから、日本語が上手なわけだ。",
        english: "He's lived here ten years, so no wonder his Japanese is good.",
      },
    ],
  },
  {
    slug: "you-ni-natteiru",
    title: "〜べきだ",
    structure: "Verb (dict.) + べきだ",
    jlpt: "N2",
    summary: "'Should / ought to' — a strong opinion about what is right.",
    explanation:
      "べきだ states what one ought to do as a matter of principle. する→すべき is a common irregular. The negative is べきではない.",
    commonMistakes:
      "Using べき for simple recommendations — for advice, たほうがいい is softer and more natural.",
    examples: [{ japanese: "約束は守るべきだ。", english: "You should keep your promises." }],
  },
  {
    slug: "ni-chigainai",
    title: "〜に違いない",
    structure: "[Plain form] + に違いない",
    jlpt: "N2",
    summary: "Strong conviction — 'must be / no doubt'.",
    explanation:
      "に違いない expresses the speaker's near-certainty based on evidence, stronger than はず or だろう.",
    related: [{ slug: "hazu", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "電気が消えている。もう寝たに違いない。",
        english: "The lights are off. They must have gone to bed.",
      },
    ],
  },
  {
    slug: "kagiri",
    title: "〜限り",
    structure: "Verb (dict./ている) / Noun の + 限り",
    jlpt: "N2",
    summary: "'As far as / as long as' — a limit or condition.",
    explanation:
      "限り sets a boundary or condition: 私が知る限り ('as far as I know'), 生きている限り ('as long as I live'). ない限り means 'unless'.",
    examples: [
      {
        japanese: "私が知る限り、彼は正直な人です。",
        english: "As far as I know, he is an honest person.",
      },
    ],
  },
  {
    slug: "tabi-ni",
    title: "〜たびに",
    structure: "Verb (dict.) / Noun の + たびに",
    jlpt: "N2",
    summary: "'Every time / whenever' something happens.",
    explanation:
      "たびに says that each time one thing occurs, another regularly follows: 会うたびに ('every time we meet').",
    examples: [
      {
        japanese: "この写真を見るたびに、故郷を思い出す。",
        english: "Every time I see this photo, I remember my hometown.",
      },
    ],
  },
  {
    slug: "sae",
    title: "〜さえ／さえ〜ば",
    structure: "Noun + さえ／Verb (ば-stem) + さえ + すれば",
    jlpt: "N2",
    summary: "'Even'; with ば, 'if only…'.",
    explanation:
      "さえ means 'even' (子供さえできる, 'even a child can'). The pattern さえ〜ば sets a single sufficient condition: お金さえあれば ('if only I had money').",
    examples: [
      {
        japanese: "薬を飲みさえすれば、治りますよ。",
        english: "As long as you just take the medicine, you'll get better.",
      },
    ],
  },
  {
    slug: "wari-ni",
    title: "〜割に（は）",
    structure: "[Plain form] / Noun の + 割に",
    jlpt: "N2",
    summary: "'Considering / for…' — a result out of proportion to expectation.",
    explanation:
      "割に says something is unexpected given the circumstances: 値段の割においしい ('tasty for the price').",
    examples: [
      {
        japanese: "この店は、値段の割に量が多い。",
        english: "For the price, this restaurant serves a lot.",
      },
    ],
  },
  {
    slug: "mono-da",
    title: "〜ものだ",
    structure: "Verb / adj (plain) + ものだ",
    jlpt: "N2",
    summary: "General truths, strong feelings, or nostalgia.",
    explanation:
      "ものだ states what is generally true or expected (時間は守るものだ), expresses deep feeling (きれいなものだ), or recalls the past (よく遊んだものだ).",
    examples: [
      {
        japanese: "年を取ると、昔が懐かしくなるものだ。",
        english: "As you age, you naturally grow nostalgic for the past.",
      },
    ],
  },
  {
    slug: "uchi-ni",
    title: "〜うちに",
    structure: "Verb (dict./ている/ない) / Noun の + うちに",
    jlpt: "N2",
    summary: "'While / before' a state changes.",
    explanation:
      "うちに means doing something within a window before conditions change: 熱いうちに食べる ('eat it while it's hot'), 忘れないうちに ('before I forget').",
    related: [{ slug: "aida-ni", kind: "SIMILAR" }],
    examples: [
      { japanese: "明るいうちに帰りましょう。", english: "Let's go home while it's still light." },
    ],
  },
  {
    slug: "aida-ni",
    title: "〜間に",
    structure: "Verb (ている) / Noun の + 間に",
    jlpt: "N2",
    summary: "'During / while' — something happens within a period.",
    explanation:
      "間に marks a point within a span when something occurs: 留守の間に ('while I was out'). Plain 間 (without に) means throughout the whole period.",
    related: [{ slug: "uchi-ni", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "夏休みの間に、本を十冊読んだ。",
        english: "During summer vacation, I read ten books.",
      },
    ],
  },
  {
    slug: "you-ni-mieru",
    title: "〜ものだから／もので",
    structure: "[Plain form] + ものだから",
    jlpt: "N2",
    summary: "Give an excuse or reason — 'because (I couldn't help it)'.",
    explanation:
      "ものだから explains a reason, often as an excuse for something the speaker feels needs justifying.",
    related: [{ slug: "kara-because", kind: "SIMILAR" }],
    examples: [
      {
        japanese: "道が込んでいたものだから、遅れてしまいました。",
        english: "The roads were crowded, so I ended up being late.",
      },
    ],
  },
  {
    slug: "totan",
    title: "〜とたん（に）",
    structure: "Verb (past plain) + とたんに",
    jlpt: "N2",
    summary: "'The moment that…' — an immediate, often surprising result.",
    explanation:
      "とたんに marks something happening the instant after another action, usually unexpectedly: ドアを開けたとたん、猫が飛び出した.",
    examples: [
      {
        japanese: "立ち上がったとたんに、めまいがした。",
        english: "The moment I stood up, I felt dizzy.",
      },
    ],
  },
  {
    slug: "okage-de",
    title: "〜おかげで／せいで",
    structure: "[Plain form] / Noun の + おかげで／せいで",
    jlpt: "N2",
    summary: "Credit (おかげ) or blame (せい) for a result.",
    explanation:
      "おかげで attributes a good result to a cause ('thanks to'); せいで attributes a bad result ('because of, and it's their fault').",
    examples: [
      {
        japanese: "先生のおかげで、合格できました。",
        english: "Thanks to my teacher, I was able to pass.",
      },
      {
        japanese: "雨のせいで、試合が中止になった。",
        english: "Because of the rain, the match was cancelled.",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  N1
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "zaru-o-enai",
    title: "〜ざるを得ない",
    structure: "Verb (ない-stem) + ざるを得ない",
    jlpt: "N1",
    summary: "'Have no choice but to' — unavoidable obligation.",
    explanation:
      "ざるを得ない expresses being forced to do something against your wishes. する becomes せざるを得ない (irregular). Formal and often written.",
    examples: [
      {
        japanese: "台風のため、旅行は中止せざるを得なかった。",
        english: "Because of the typhoon, we had no choice but to cancel the trip.",
      },
    ],
  },
  {
    slug: "you-ga-nai",
    title: "〜ようがない",
    structure: "Verb stem + ようがない",
    jlpt: "N1",
    summary: "'There's no way to…' — impossible to do.",
    explanation:
      "ようがない says there's no means or method to do something: 連絡しようがない ('there's no way to reach them').",
    examples: [
      {
        japanese: "住所が分からないので、手紙の送りようがない。",
        english: "I don't know the address, so there's no way to send the letter.",
      },
    ],
  },
  {
    slug: "ni-suginai",
    title: "〜に過ぎない",
    structure: "[Plain form] / Noun + に過ぎない",
    jlpt: "N1",
    summary: "'No more than / merely'.",
    explanation:
      "に過ぎない downplays something as nothing more than what's stated: 言い訳に過ぎない ('it's merely an excuse').",
    examples: [
      {
        japanese: "それは個人的な意見に過ぎない。",
        english: "That is no more than a personal opinion.",
      },
    ],
  },
  {
    slug: "ni-kakawarazu",
    title: "〜にかかわらず",
    structure: "Noun / [plain] + にかかわらず",
    jlpt: "N1",
    summary: "'Regardless of / irrespective of'.",
    explanation:
      "にかかわらず means an outcome holds no matter the variable: 天候にかかわらず ('regardless of the weather'). Often paired with opposites (あるなしにかかわらず).",
    examples: [
      {
        japanese: "経験の有無にかかわらず、応募できます。",
        english: "You can apply regardless of whether you have experience.",
      },
    ],
  },
  {
    slug: "wo-tooshite",
    title: "〜を通して／を通じて",
    structure: "Noun + を通して／を通じて",
    jlpt: "N1",
    summary: "'Through / via / throughout'.",
    explanation:
      "を通して marks a medium or intermediary ('through a friend') or an extent of time ('throughout the year'). を通じて is largely interchangeable.",
    examples: [
      {
        japanese: "この仕事を通して、多くのことを学んだ。",
        english: "Through this job, I learned many things.",
      },
    ],
  },
  {
    slug: "gatai",
    title: "〜がたい",
    structure: "Verb stem + がたい",
    jlpt: "N1",
    summary: "'Hard to / difficult to' (do), often psychologically.",
    explanation:
      "がたい marks something difficult to do, usually in an abstract or emotional sense: 信じがたい ('hard to believe'), 忘れがたい ('unforgettable'). More formal than にくい.",
    related: [{ slug: "yasui-nikui", kind: "SIMILAR" }],
    examples: [
      { japanese: "彼の態度は理解しがたい。", english: "His attitude is hard to understand." },
    ],
  },
  {
    slug: "beku",
    title: "〜べく",
    structure: "Verb (dict.) + べく",
    jlpt: "N1",
    summary: "'In order to' — formal, written purpose.",
    explanation:
      "べく is a literary form expressing purpose or intention, like ために but formal: 真相を確かめるべく調査した ('investigated in order to establish the truth').",
    examples: [
      {
        japanese: "問題を解決すべく、会議を開いた。",
        english: "We held a meeting in order to solve the problem.",
      },
    ],
  },
  {
    slug: "to-iu-mono-dewa-nai",
    title: "〜というものではない",
    structure: "[Plain form] + というものではない",
    jlpt: "N1",
    summary: "'It's not necessarily the case that…'.",
    explanation:
      "というものではない refutes an over-generalisation: 高ければいいというものではない ('it's not as if expensive automatically means good').",
    examples: [
      {
        japanese: "お金があれば幸せというものではない。",
        english: "Having money doesn't necessarily mean you're happy.",
      },
    ],
  },
  {
    slug: "nagara-mo",
    title: "〜ながら（も）",
    structure: "Verb stem / adj / Noun + ながら（も）",
    jlpt: "N1",
    summary: "'While / although' — contrast (distinct from 'while doing').",
    explanation:
      "This concessive ながら（も） means 'although', joining two clashing facts: 狭いながらも快適な部屋 ('a cramped but comfortable room'). Different from simultaneous ながら.",
    examples: [
      {
        japanese: "残念ながら、ご期待には添えません。",
        english: "Regrettably, we cannot meet your expectations.",
      },
    ],
  },
  {
    slug: "koto-ka",
    title: "〜ことか",
    structure: "どんなに／なんと + [plain] + ことか",
    jlpt: "N1",
    summary: "An exclamation of strong emotion — 'how very…!'.",
    explanation:
      "ことか, usually with どんなに or 何度, expresses deep feeling: どんなに心配したことか ('how worried I was!').",
    examples: [
      {
        japanese: "この日をどんなに待っていたことか。",
        english: "How long I have waited for this day!",
      },
    ],
  },
  {
    slug: "matomo",
    title: "〜まみれ／〜ずくめ／〜だらけ",
    structure: "Noun + まみれ／だらけ／ずくめ",
    jlpt: "N1",
    summary: "Covered in / full of something.",
    explanation:
      "だらけ = full of (often negative: 間違いだらけ); まみれ = physically smeared with (泥まみれ); ずくめ = entirely made up of (いいことずくめ, 'nothing but good things').",
    examples: [
      {
        japanese: "子供たちは泥まみれになって遊んでいた。",
        english: "The children were playing, covered in mud.",
      },
    ],
  },
  {
    slug: "to-aimatte",
    title: "〜と相まって",
    structure: "Noun + と相まって",
    jlpt: "N1",
    summary: "'Coupled with / combined with' — factors reinforcing a result.",
    explanation:
      "と相まって describes two factors working together to intensify an effect. Formal and written.",
    examples: [
      {
        japanese: "彼の才能は努力と相まって、大きな成功をもたらした。",
        english: "His talent, combined with effort, brought great success.",
      },
    ],
  },
  {
    slug: "de-ara-nai",
    title: "〜ではあるまいし",
    structure: "Noun / [plain] + ではあるまいし",
    jlpt: "N1",
    summary: "'It's not as though…, so…' — a reproachful reason.",
    explanation:
      "ではあるまいし dismisses an unreasonable premise to justify what follows: 子供ではあるまいし、それくらい分かるだろう ('you're not a child, so surely you understand that much').",
    examples: [
      {
        japanese: "神様ではあるまいし、未来のことは分からない。",
        english: "I'm not a god, so I can't know the future.",
      },
    ],
  },
];

/** Grammar point count per level, for the curriculum overview. */
export const GRAMMAR_JLPT_BY_LEVEL = GRAMMAR_JLPT.reduce<Record<string, number>>(
  (acc, g) => ((acc[g.jlpt] = (acc[g.jlpt] ?? 0) + 1), acc),
  {},
);
