/**
 * N5 情報検索 — about 250字 (accepted 200–300) of structured material, one
 * question each, spaced between phrases. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { cell, gloss, heading, item, no, para, passage, q, table, yes } from "../helpers";

export const N5_INFO = [
  passage({
    slug: "n5-info-01-cafe-lunch",
    level: "N5",
    format: "info",
    mock: 1,
    title: "A café lunch menu",
    titleJa: "きっさてんの　ランチ",
    purpose: "Use a café menu to work out how much a lunch order costs.",
    genre: "advert",
    segments: [
      heading("きっさてん「モモ」　ランチメニュー", "Café Momo — lunch menu"),
      para(
        "ランチは　11時[じ]から　2時[じ]までです。おみせは　あさ　9時[じ]から　よる　8時[じ]まで　あいて　います。",
        "Lunch is from 11 to 2. The café is open from 9 a.m. to 8 p.m.",
      ),
      table({
        columns: [cell("メニュー", "Menu"), cell("ねだん", "Price")],
        rows: [
          [cell("カレーライス", "Curry and rice"), cell("650円[えん]", "650 yen")],
          [cell("ハンバーグ", "Hamburger steak"), cell("800円[えん]", "800 yen")],
          [cell("スパゲッティ", "Spaghetti"), cell("700円[えん]", "700 yen")],
          [cell("ピザ", "Pizza"), cell("750円[えん]", "750 yen")],
          [cell("やさいスープ", "Vegetable soup"), cell("300円[えん]", "300 yen")],
          [cell("アイスクリーム", "Ice cream"), cell("350円[えん]", "350 yen")],
          [cell("コーヒー・こうちゃ", "Coffee / tea"), cell("250円[えん]", "250 yen")],
        ],
        rowHeaders: true,
      }),
      item(
        "カレーライス、ハンバーグ、スパゲッティ、ピザを　たのんだ　人[ひと]は、コーヒーと　こうちゃが　100円[えん]に　なります。",
        "If you order curry, hamburger steak, spaghetti or pizza, coffee and tea are 100 yen.",
      ),
      item("水[すい]よう日[び]は、アイスクリームが　200円[えん]です。", "On Wednesdays, ice cream is 200 yen."),
      item("月[げつ]よう日[び]は　やすみです。", "Closed on Mondays."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "火[か]よう日[び]の　12時[じ]に、マイクさんは　この　きっさてんで　ハンバーグと　コーヒーを　たのみます。ぜんぶで　いくらですか。",
        [
          yes("900円[えん]", "Right: hamburger steak 800 yen, and coffee is 100 yen with a lunch dish."),
          no("1,050円[えん]", "That uses the full coffee price; with a lunch dish coffee is 100 yen."),
          no("800円[えん]", "That is the hamburger steak alone; the coffee costs 100 yen more."),
          no("1,000円[えん]", "No prices in the menu add up to 1,000 yen for this order."),
        ],
        [{ cell: [1, 1] }, { quote: "コーヒーと　こうちゃが　100円に　なります" }],
        "Hamburger steak is 800 yen; ordering it makes coffee 100 yen, so the total is 900 yen.",
      ),
    ],
    glossary: [gloss("ねだん", "ねだん", "price")],
  }),

  passage({
    slug: "n5-info-02-library-events",
    level: "N5",
    format: "info",
    mock: 2,
    title: "Library events in November",
    titleJa: "としょかんの　イベント",
    purpose: "Use a library's event list to choose an event for a child and a parent.",
    genre: "notice",
    segments: [
      heading("みどり図書館[としょかん]　11月[がつ]の　イベント", "Midori Library — November events"),
      table({
        columns: [cell("ひ", "Date"), cell("じかん", "Time"), cell("なにを　しますか", "What's on")],
        rows: [
          [cell("15日[にち]（日[にち]）", "Sun 15"), cell("10:30〜11:00"), cell("えほんの　じかん（3さい〜6さい）", "Picture-book time (ages 3–6)")],
          [cell("21日[にち]（土[ど]）", "Sat 21"), cell("2:00〜3:00"), cell("日本[にほん]の　むかしばなし（小学生[しょうがくせい]）", "Old Japanese tales (primary-school children)")],
          [cell("22日[にち]（日[にち]）", "Sun 22"), cell("10:00〜12:00"), cell("こどもの　えいが（だれでも）", "Children's film (anyone)")],
          [cell("28日[にち]（土[ど]）", "Sat 28"), cell("1:30〜3:00"), cell("おりがみ（小学生[しょうがくせい]と　かぞく）", "Origami (primary-school children and their families)")],
        ],
        rowHeaders: true,
      }),
      item("どれも、お金[かね]は　いりません。", "All events are free."),
      item("えほんの　じかんと　こどもの　えいがは、その　日[ひ]に　来[き]て　ください。", "For picture-book time and the film, just come on the day."),
      item(
        "むかしばなしと　おりがみは、まえの　日[ひ]に　カウンターで　なまえを　書[か]いて　ください。",
        "For the old tales and origami, write your name at the counter the day before.",
      ),
      item("としょかんは　月[げつ]よう日[び]が　やすみです。", "The library is closed on Mondays."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "小学生[しょうがくせい]の　ケンくんは、土[ど]よう日[び]の　ごごに、お母[かあ]さんと　いっしょに　としょかんの　イベントに　行[い]きたいです。どれに　行[い]きますか。",
        [
          no("日本[にほん]の　むかしばなし", "It is on a Saturday afternoon, but it is for primary-school children only."),
          yes("おりがみ", "Right: Saturday 28th, 1:30–3:00, for primary-school children and their families."),
          no("えほんの　じかん", "It is on a Sunday morning, for ages 3 to 6."),
          no("こどもの　えいが", "It is on a Sunday morning."),
        ],
        [{ cell: [3, 0] }, { cell: [3, 1] }, { cell: [3, 2] }],
        "Saturday afternoon events are the old tales (children only) and origami (children with their families), so Ken and his mother go to origami.",
      ),
    ],
    glossary: [
      gloss("えほん", "えほん", "picture book"),
      gloss("むかしばなし", "むかしばなし", "old folk tale"),
      gloss("小学生", "しょうがくせい", "primary-school child"),
    ],
  }),

  passage({
    slug: "n5-info-03-city-pool",
    level: "N5",
    format: "info",
    mock: 3,
    title: "The city pool",
    titleJa: "プールの　じかん",
    purpose: "Use a swimming pool's hours and prices to work out what an adult pays on a weekday evening.",
    genre: "guide",
    segments: [
      heading("みなみ市民[しみん]プール", "Minami City Pool"),
      table({
        columns: [cell("ひ", "Days"), cell("じかん", "Hours"), cell("おとな", "Adults"), cell("こども（中学生[ちゅうがくせい]まで）", "Children (up to junior high)")],
        rows: [
          [cell("月[げつ]よう日[び]〜金[きん]よう日[び]", "Monday–Friday"), cell("10:00〜20:00"), cell("400円[えん]", "400 yen"), cell("200円[えん]", "200 yen")],
          [cell("土[ど]よう日[び]・日[にち]よう日[び]", "Saturday, Sunday"), cell("9:00〜18:00"), cell("500円[えん]", "500 yen"), cell("250円[えん]", "250 yen")],
        ],
        rowHeaders: true,
      }),
      item("月[げつ]よう日[び]〜金[きん]よう日[び]は、ごご　6時[じ]からは　おとなも　300円[えん]です。", "On weekdays, from 6 p.m. adults also pay 300 yen."),
      item("まいしゅう　木[もく]よう日[び]は　やすみです。", "Closed every Thursday."),
      item("6さいより　小[ちい]さい　子[こ]どもは、おとなと　いっしょに　入[はい]って　ください。", "Children under 6 must come in with an adult."),
      item("プールでは　ぼうしが　いります。", "You need a swimming cap in the pool."),
      item("タオルは　ありません。いえから　もって　きて　ください。", "There are no towels. Please bring one from home."),
      item("プールの　中[なか]では、ものを　食[た]べないで　ください。", "Please don't eat in the pool area."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "リーさんは　おとなです。金[きん]よう日[び]の　ごご　7時[じ]に　プールへ　行[い]きます。いくらですか。",
        [
          no("200円[えん]", "200 yen is the weekday price for children."),
          no("400円[えん]", "That is the daytime weekday price; after 6 p.m. adults pay 300 yen."),
          yes("300円[えん]", "Right: on weekdays from 6 p.m., adults pay 300 yen."),
          no("500円[えん]", "500 yen is the weekend price for adults."),
        ],
        [{ cell: [0, 2] }, { quote: "ごご　6時からは　おとなも　300円です" }],
        "Friday is a weekday; after 6 p.m. the adult price drops from 400 to 300 yen.",
      ),
    ],
    glossary: [
      gloss("市民", "しみん", "citizens; city (facility)"),
      gloss("中学生", "ちゅうがくせい", "junior-high-school student"),
    ],
  }),

  passage({
    slug: "n5-info-04-supermarket-sale",
    level: "N5",
    format: "info",
    mock: 4,
    title: "This week's bargains",
    titleJa: "スーパーの　やすい　もの",
    purpose: "Use a supermarket flyer to find what someone can buy cheaply on the one day they shop.",
    genre: "advert",
    segments: [
      heading("スーパー「マルイ」　今週[こんしゅう]の　やすい　もの", "Marui Supermarket — this week's bargains"),
      table({
        columns: [cell("ひ", "Day"), cell("やすい　もの", "On sale"), cell("ねだん", "Price")],
        rows: [
          [cell("月[げつ]よう日[び]", "Monday"), cell("たまご（10こ）", "Eggs (10)"), cell("180円[えん]", "180 yen")],
          [cell("火[か]よう日[び]", "Tuesday"), cell("ぎゅうにゅう（1本[ぽん]）", "Milk (1 carton)"), cell("150円[えん]", "150 yen")],
          [cell("水[すい]よう日[び]", "Wednesday"), cell("パン（6まい）", "Bread (6 slices)"), cell("120円[えん]", "120 yen")],
          [cell("木[もく]よう日[び]", "Thursday"), cell("さかな（1ぴき）", "Fish (1)"), cell("250円[えん]", "250 yen")],
          [cell("金[きん]よう日[び]", "Friday"), cell("とりにく（100グラム）", "Chicken (100 g)"), cell("98円[えん]", "98 yen")],
          [cell("土[ど]よう日[び]", "Saturday"), cell("やさい", "Vegetables"), cell("ぜんぶ　100円[えん]", "All 100 yen")],
        ],
        rowHeaders: true,
      }),
      item("やすい　ものは、その　日[ひ]だけ　この　ねだんです。", "Sale items are this price on that day only."),
      item("たまごは、ひとり　ひとつまでです。", "Eggs: one pack per person."),
      item("パンは　この　みせで　つくって　います。", "Our bread is baked in the shop."),
      item("あさ　9時[じ]から　よる　10時[じ]まで　あいて　います。日[にち]よう日[び]は　やすみです。", "Open 9 a.m. to 10 p.m. Closed on Sundays."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "ナナさんは　ぎゅうにゅうと　パンを　やすく　かいたいです。でも、ナナさんは　水[すい]よう日[び]だけ　かいものに　行[い]きます。ナナさんが　やすく　かう　ものは　どれですか。",
        [
          no("ぎゅうにゅうと　パン", "Milk is cheap only on Tuesday."),
          no("ぎゅうにゅうだけ", "Milk is on sale on Tuesday, and Nana only goes on Wednesday."),
          no("どちらも　やすく　ありません。", "Bread is on sale on Wednesday."),
          yes("パンだけ", "Right: Wednesday's bargain is bread; milk is cheap only on Tuesday."),
        ],
        [{ cell: [2, 1] }, { cell: [1, 1] }, { quote: "その　日だけ　この　ねだんです" }],
        "Sale prices apply only on their day: Wednesday is bread, while milk is Tuesday.",
      ),
    ],
    glossary: [gloss("ねだん", "ねだん", "price")],
  }),
];
