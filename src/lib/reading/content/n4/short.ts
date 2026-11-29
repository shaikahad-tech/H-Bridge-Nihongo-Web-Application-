/**
 * N4 内容理解（短文） — 100–200字 (accepted 80–240), one question each,
 * written with spaces between phrases as the N4 test booklet is. Three per
 * mock section. Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N4_SHORT = [
  passage({
    slug: "n4-short-01-borrowed-umbrella",
    level: "N4",
    format: "short",
    mock: 1,
    title: "The borrowed umbrella",
    titleJa: "かさの　メモ",
    purpose: "Read a note from a colleague and find out what will happen to the umbrella tomorrow.",
    genre: "memo",
    segments: [
      para("リンさん", "Lin,"),
      para(
        "きのうは　かさを　貸[か]して　くれて、ありがとう　ございました。今日[きょう]　返[かえ]そうと　思[おも]って　いましたが、うちに　忘[わす]れて　しまいました。明日[あした]の　朝[あさ]、会社[かいしゃ]に　持[も]って　来[き]ます。わたしは　明日[あした]の　午後[ごご]から　出[で]かけるので、かさは　リンさんの　つくえの　横[よこ]に　置[お]いて　おきますね。",
        "Thank you for lending me your umbrella yesterday. I meant to give it back today, but I left it at home. I'll bring it to the office tomorrow morning. I'm going out from tomorrow afternoon, so I'll leave the umbrella beside your desk.",
      ),
      para("山田[やまだ]", "Yamada"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "山田[やまだ]さんは　明日[あした]、かさを　どう　しますか。",
        [
          yes("朝[あさ]　会社[かいしゃ]に　持[も]って　来[き]て、リンさんの　つくえの　横[よこ]に　置[お]く。", "Right: Yamada brings it in the morning and leaves it beside Lin's desk."),
          no("午後[ごご]、リンさんに　会[あ]って　返[かえ]す。", "Yamada is out from the afternoon, so the umbrella is left at the desk instead."),
          no("今日[きょう]　うちに　取[と]りに　帰[かえ]って、リンさんに　返[かえ]す。", "Yamada left it at home and will bring it tomorrow; going home for it today is not mentioned."),
          no("リンさんの　うちに　持[も]って　行[い]く。", "The umbrella goes to the office, not to Lin's home."),
        ],
        ["明日の　朝、会社に　持って　来ます", "かさは　リンさんの　つくえの　横に　置いて　おきますね"],
        "Tomorrow morning Yamada brings the umbrella to the office and, being out in the afternoon, leaves it beside Lin's desk.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-02-practice-moved",
    level: "N4",
    format: "short",
    mock: 1,
    title: "Practice moves to Sunday",
    titleJa: "練習[れんしゅう]の　日[ひ]が　変[か]わります",
    purpose: "Read an email from a club captain and find out what members who cannot come on Sunday must do.",
    genre: "email",
    segments: [
      para("テニス部[ぶ]の　みなさんへ", "To all tennis club members"),
      para(
        "今週[こんしゅう]の　土曜日[どようび]の　練習[れんしゅう]は、体育館[たいいくかん]が　使[つか]えないので、日曜日[にちようび]に　なりました。時間[じかん]は　同[おな]じで、朝[あさ]　9時[じ]から　12時[じ]までです。日曜日[にちようび]に　来[こ]られない　人[ひと]は、金曜日[きんようび]までに　わたしに　メールで　知[し]らせて　ください。",
        "This Saturday's practice has moved to Sunday because the gym can't be used. The time is the same, 9 to 12 in the morning. If you can't come on Sunday, please let me know by email by Friday.",
      ),
      para("部長[ぶちょう]　田中[たなか]", "Tanaka, captain"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "日曜日[にちようび]の　練習[れんしゅう]に　行[い]けない　人[ひと]は、どう　しなければ　なりませんか。",
        [
          no("土曜日[どようび]の　朝[あさ]　9時[じ]に　体育館[たいいくかん]へ　行[い]く。", "The gym can't be used on Saturday; that is why practice moved."),
          yes("金曜日[きんようび]までに　部長[ぶちょう]に　メールを　送[おく]る。", "Right: people who can't come on Sunday must email the captain by Friday."),
          no("日曜日[にちようび]の　朝[あさ]、部長[ぶちょう]に　電話[でんわ]を　かける。", "The captain asks for an email, by Friday."),
          no("金曜日[きんようび]の　練習[れんしゅう]に　出[で]る。", "There is no Friday practice; Friday is the deadline for the email."),
        ],
        ["日曜日に　来られない　人は、金曜日までに　わたしに　メールで　知らせて　ください"],
        "The last sentence: anyone who can't come on Sunday tells the captain by email, by Friday.",
      ),
    ],
    glossary: [gloss("体育館", "たいいくかん", "gym; sports hall")],
  }),

  passage({
    slug: "n4-short-03-rubbish-days",
    level: "N4",
    format: "short",
    mock: 1,
    title: "New rubbish days",
    titleJa: "ごみを　出[だ]す　日[ひ]",
    purpose: "Read a notice in a block of flats and find out when plastic rubbish goes out from next month.",
    genre: "notice",
    segments: [
      para("アパートの　みなさんへ", "To all residents"),
      para(
        "来月[らいげつ]から、ごみを　出[だ]す　日[ひ]が　変[か]わります。もえる　ごみは　月曜日[げつようび]と　木曜日[もくようび]、プラスチックは　水曜日[すいようび]、古[ふる]い　新聞[しんぶん]や　ざっしは　金曜日[きんようび]です。ごみは、その　日[ひ]の　朝[あさ]　8時[じ]までに　出[だ]して　ください。前[まえ]の　日[ひ]の　夜[よる]には　出[だ]さないで　ください。",
        "From next month the rubbish days change. Burnable rubbish is Monday and Thursday, plastic is Wednesday, and old newspapers and magazines are Friday. Put rubbish out by 8 a.m. on the day. Please don't put it out the night before.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "来月[らいげつ]から、プラスチックの　ごみは　いつ　出[だ]しますか。",
        [
          no("月曜日[げつようび]の　朝[あさ]　8時[じ]まで", "Monday is for burnable rubbish."),
          no("水曜日[すいようび]の　前[まえ]の　日[ひ]の　夜[よる]", "Rubbish must not go out the night before."),
          yes("水曜日[すいようび]の　朝[あさ]　8時[じ]まで", "Right: plastic is Wednesday, by 8 a.m. on the day."),
          no("金曜日[きんようび]の　朝[あさ]　8時[じ]まで", "Friday is for old newspapers and magazines."),
        ],
        ["プラスチックは　水曜日", "その　日の　朝　8時までに　出して　ください"],
        "Plastic goes out on Wednesday, by 8 a.m. that morning — not the night before.",
      ),
    ],
    glossary: [gloss("もえる", "もえる", "to burn (もえる ごみ = burnable rubbish)")],
  }),

  passage({
    slug: "n4-short-04-morning-run",
    level: "N4",
    format: "short",
    mock: 2,
    title: "Why I run",
    titleJa: "毎朝[まいあさ]　走[はし]る　わけ",
    purpose: "Read a short essay and find out why the writer started running.",
    genre: "essay",
    segments: [
      para(
        "わたしは　去年[きょねん]の　春[はる]から、毎朝[まいあさ]　30分[ぷん]ぐらい　走[はし]って　います。前[まえ]は　運動[うんどう]が　きらいでしたが、会社[かいしゃ]まで　歩[ある]いて　行[い]く　とき、すぐに　つかれて　しまうように　なったので、始[はじ]めました。はじめは　10分[ぷん]しか　走[はし]れませんでしたが、今[いま]は　走[はし]るのが　楽[たの]しく　なりました。",
        "Since last spring I have run for about 30 minutes every morning. I used to dislike exercise, but I started because I had begun to get tired quickly when walking to work. At first I could only run for ten minutes, but now I enjoy running.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は　どうして　走[はし]るように　なりましたか。",
        [
          no("前[まえ]から　運動[うんどう]が　好[す]きだったから", "The writer used to dislike exercise."),
          no("会社[かいしゃ]が　遠[とお]く　なったから", "The office moving is not mentioned."),
          no("朝[あさ]　早[はや]く　起[お]きるように　なったから", "Getting up early is not given as the reason."),
          yes("歩[ある]く　とき、すぐ　つかれるように　なったから", "Right: 〜ので gives the reason — walking to work had become tiring."),
        ],
        ["会社まで　歩いて　行く　とき、すぐに　つかれて　しまうように　なったので"],
        "〜ので gives the reason: the writer had started getting tired quickly when walking to work.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-05-reserved-book",
    level: "N4",
    format: "short",
    mock: 2,
    title: "Your book has arrived",
    titleJa: "図書館[としょかん]からの　メール",
    purpose: "Read an email from a library and find out what Mr Yamada has to do.",
    genre: "email",
    segments: [
      para("山田[やまだ]　様[さま]", "Dear Mr Yamada,"),
      para(
        "ご予約[よやく]の　本[ほん]「日本[にほん]の　古[ふる]い　町[まち]」を　ご用意[ようい]しました。10月[がつ]18日[にち]まで　カウンターで　お待[ま]ちして　います。かりる　ときは、図書館[としょかん]の　カードを　持[も]って　来[き]て　ください。18日[にち]を　すぎると、つぎの　人[ひと]に　かしますので、ご注意[ちゅうい]　ください。",
        "The book you reserved, Old Towns of Japan, is ready for you. We will keep it for you at the counter until 18 October. Please bring your library card when you borrow it. After the 18th it will go to the next person, so please take care.",
      ),
      para("みどり図書館[としょかん]", "Midori Library"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "山田[やまだ]さんは　どう　しなければ　なりませんか。",
        [
          no("10月[がつ]18日[にち]に　図書館[としょかん]に　電話[でんわ]を　かける。", "No phone call is asked for."),
          yes("10月[がつ]18日[にち]までに　カードを　持[も]って　図書館[としょかん]へ　行[い]く。", "Right: the book is kept until the 18th, and the library card is needed to borrow it."),
          no("つぎの　人[ひと]に　本[ほん]を　わたす。", "The library passes the book on if Mr Yamada doesn't come."),
          no("10月[がつ]18日[にち]の　あとで　本[ほん]を　返[かえ]す。", "He hasn't borrowed it yet; after the 18th it goes to the next person."),
        ],
        ["10月18日まで　カウンターで　お待ちして　います", "かりる　ときは、図書館の　カードを　持って　来て　ください"],
        "The book waits at the counter until the 18th, and he needs his card to borrow it.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-06-kanji-test",
    level: "N4",
    format: "short",
    mock: 2,
    title: "Next week's kanji test",
    titleJa: "漢字[かんじ]の　テスト",
    purpose: "Read a teacher's message to the class and find out what is true about the test.",
    genre: "notice",
    segments: [
      para(
        "みなさん、来週[らいしゅう]の　金曜日[きんようび]に　漢字[かんじ]の　テストを　します。教科書[きょうかしょ]の　20ページから　35ページまでです。テストの　時間[じかん]は　30分[ぷん]です。じしょを　見[み]ては　いけません。テストの　前[まえ]の　日[ひ]に、もう　一度[いちど]　練習[れんしゅう]の　プリントを　わたします。",
        "Everyone, there will be a kanji test next Friday. It covers pages 20 to 35 of the textbook. The test takes 30 minutes. You may not look at a dictionary. The day before the test I will hand out the practice sheet once more.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "テストに　ついて、正[ただ]しい　ものは　どれですか。",
        [
          no("テストは　来週[らいしゅう]の　月曜日[げつようび]に　ある。", "The test is next Friday."),
          no("じしょを　使[つか]っても　いい。", "Looking at a dictionary is not allowed."),
          yes("教科書[きょうかしょ]の　20ページから　35ページまでが　出[で]る。", "Right: the test covers pages 20 to 35."),
          no("テストの　日[ひ]に　練習[れんしゅう]の　プリントを　もらう。", "The practice sheet is handed out the day before."),
        ],
        ["教科書の　20ページから　35ページまでです"],
        "Only the page range is stated correctly; the day, the dictionary rule and the practice sheet are all different in the message.",
      ),
    ],
    glossary: [gloss("教科書", "きょうかしょ", "textbook")],
  }),

  passage({
    slug: "n4-short-07-new-bakery",
    level: "N4",
    format: "short",
    mock: 3,
    title: "The new bakery",
    titleJa: "新[あたら]しい　パン屋[や]",
    purpose: "Read a short essay and find out why the writer went to the bakery at seven in the morning.",
    genre: "essay",
    segments: [
      para(
        "駅[えき]の　前[まえ]に　新[あたら]しい　パン屋[や]が　できました。とても　おいしいと　有名[ゆうめい]で、いつも　店[みせ]の　前[まえ]に　人[ひと]が　ならんで　います。わたしも　行[い]って　みたかったのですが、昼[ひる]は　いつも　人[ひと]が　多[おお]いので、きのうは　店[みせ]が　開[あ]く　7時[じ]に　行[い]きました。その　時間[じかん]は　だれも　ならんで　いなくて、すぐに　買[か]う　ことが　できました。",
        "A new bakery has opened in front of the station. It is famous for being delicious, and there is always a queue outside. I wanted to try it too, but there are always lots of people at midday, so yesterday I went at seven, when it opens. At that time nobody was queuing, and I could buy straight away.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は　どうして　朝[あさ]　7時[じ]に　パン屋[や]へ　行[い]きましたか。",
        [
          no("店[みせ]は　朝[あさ]しか　開[あ]いて　いないから", "Only the opening time is given; the shop is open at midday too."),
          no("朝[あさ]ごはんの　パンが　なかったから", "Breakfast is not mentioned."),
          no("友[とも]だちと　7時[じ]に　会[あ]う　やくそくを　したから", "No friend is mentioned."),
          yes("昼[ひる]は　人[ひと]が　多[おお]くて、ならばなければ　ならないから", "Right: 昼は いつも 人が 多いので — the queue at midday is the reason."),
        ],
        ["昼は　いつも　人が　多いので、きのうは　店が　開く　7時に　行きました"],
        "〜ので gives the reason: at midday there are always too many people.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-08-found-wallet",
    level: "N4",
    format: "short",
    mock: 3,
    title: "A wallet on the road",
    titleJa: "道[みち]で　ひろった　さいふ",
    purpose: "Read a diary entry and find out what the writer did with a wallet found on the road.",
    genre: "diary",
    segments: [
      para(
        "今日[きょう]、駅[えき]の　近[ちか]くの　道[みち]で　さいふを　ひろいました。中[なか]には　お金[かね]と　カードが　入[はい]って　いました。わたしは　すぐ　近[ちか]くの　交番[こうばん]に　とどけました。けいかんは「持[も]ち主[ぬし]が　わかったら、れんらくします」と　言[い]って、わたしの　名前[なまえ]と　電話番号[でんわばんごう]を　書[か]きました。",
        "Today I found a wallet on the road near the station. There was money and a card inside. I took it straight to the police box nearby. The officer said, \"We'll contact you when we find the owner,\" and wrote down my name and phone number.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この　人[ひと]は　さいふを　ひろって、どう　しましたか。",
        [
          yes("近[ちか]くの　交番[こうばん]に　持[も]って　行[い]った。", "Right: すぐ 近くの 交番に とどけました."),
          no("持[も]ち主[ぬし]に　電話[でんわ]を　かけた。", "The police will contact the writer; the writer did not call the owner."),
          no("駅[えき]の　人[ひと]に　わたした。", "It was found near the station but taken to the police box."),
          no("中[なか]の　カードを　見[み]て、持[も]ち主[ぬし]の　うちへ　行[い]った。", "The writer did not look for the owner."),
        ],
        ["すぐ　近くの　交番に　とどけました"],
        "The writer handed the wallet in at the nearby police box.",
      ),
    ],
    glossary: [gloss("持ち主", "もちぬし", "owner")],
  }),

  passage({
    slug: "n4-short-09-new-flat",
    level: "N4",
    format: "short",
    mock: 3,
    title: "Come and see my new flat",
    titleJa: "新[あたら]しい　アパート",
    purpose: "Read an invitation and find out where the writer's new flat is.",
    genre: "email",
    segments: [
      para("マリアさん", "Maria,"),
      para(
        "先月[せんげつ]、新[あたら]しい　アパートに　ひっこしました。今度[こんど]の　日曜日[にちようび]に、うちで　いっしょに　食事[しょくじ]を　しませんか。駅[えき]の　北口[きたぐち]を　出[で]て、まっすぐ　5分[ふん]ぐらい　歩[ある]くと、左[ひだり]に　大[おお]きい　本屋[ほんや]が　あります。その　本屋[ほんや]の　となりの　白[しろ]い　たてものの　3階[がい]です。駅[えき]に　ついたら、電話[でんわ]して　ください。",
        "Last month I moved to a new flat. Would you like to have a meal at my place this Sunday? Go out of the station's north exit and walk straight on for about five minutes, and there's a big bookshop on the left. It's the third floor of the white building next to that bookshop. Please call me when you get to the station.",
      ),
      para("ともこ", "Tomoko"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "ともこさんの　アパートは　どこに　ありますか。",
        [
          no("駅[えき]の　北口[きたぐち]の　前[まえ]の　たてもの", "From the north exit you walk about five minutes first."),
          no("大[おお]きい　本屋[ほんや]の　3階[がい]", "The flat is in the building next to the bookshop."),
          yes("本屋[ほんや]の　横[よこ]に　ある　白[しろ]い　たてものの　3階[がい]", "Right: その 本屋の となりの 白い たてものの 3階です."),
          no("本屋[ほんや]の　右[みぎ]に　ある　白[しろ]い　たてものの　1階[かい]", "It is on the third floor, and the text only says it is next to the bookshop."),
        ],
        ["左に　大きい　本屋が　あります", "その　本屋の　となりの　白い　たてものの　3階です"],
        "Walk five minutes from the north exit to the big bookshop; the flat is on the third floor of the white building next to it.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-10-fathers-cooking",
    level: "N4",
    format: "short",
    mock: 4,
    title: "My father's cooking",
    titleJa: "父[ちち]の　料理[りょうり]",
    purpose: "Read a short essay about the writer's father and find out what is true about him.",
    genre: "essay",
    segments: [
      para(
        "わたしの　父[ちち]は、去年[きょねん]　会社[かいしゃ]を　やめてから、料理[りょうり]を　始[はじ]めました。はじめは　カレーしか　作[つく]れませんでしたが、今[いま]は　毎日[まいにち]　ちがう　料理[りょうり]を　作[つく]って　くれます。母[はは]は「お父[とう]さんの　料理[りょうり]の　ほうが、わたしのより　おいしいね」と　言[い]って、わらって　います。",
        "My father started cooking after he left his company last year. At first he could only make curry, but now he makes us something different every day. My mother laughs and says, \"Your father's cooking is tastier than mine.\"",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この　人[ひと]の　父[ちち]に　ついて、正[ただ]しい　ものは　どれですか。",
        [
          no("会社[かいしゃ]で　料理[りょうり]を　作[つく]って　いる。", "He left his company before he began cooking."),
          no("今[いま]も　カレーしか　作[つく]れない。", "That was only at first; now he cooks something different every day."),
          no("母[はは]より　料理[りょうり]が　下手[へた]だ。", "Mother says his cooking is tastier than hers."),
          yes("会社[かいしゃ]を　やめてから、料理[りょうり]を　するように　なった。", "Right: 会社を やめてから、料理を 始めました."),
        ],
        ["会社を　やめてから、料理を　始めました"],
        "He took up cooking after leaving his company; the other options contradict the essay.",
      ),
    ],
    glossary: [gloss("やめる", "やめる", "to quit; to leave (a job)")],
  }),

  passage({
    slug: "n4-short-11-new-year-hours",
    level: "N4",
    format: "short",
    mock: 4,
    title: "New Year opening hours",
    titleJa: "お正月[しょうがつ]の　お知[し]らせ",
    purpose: "Read a shop's New Year notice and find out from when you can shop in January.",
    genre: "notice",
    segments: [
      para("お客[きゃく]さまへ", "To our customers"),
      para(
        "12月[がつ]31日[にち]は、午後[ごご]　5時[じ]に　店[みせ]を　しめます。新[あたら]しい　年[とし]は、1月[がつ]4日[か]から　開[あ]けます。1月[がつ]4日[か]からは、朝[あさ]　10時[じ]から　夜[よる]　8時[じ]まで　開[あ]いて　います。1月[がつ]4日[か]と　5日[か]に　買[か]い物[もの]を　した　お客[きゃく]さまには、小[ちい]さい　カレンダーを　さしあげます。",
        "On 31 December we close at 5 p.m. In the new year we open from 4 January. From 4 January we are open 10 a.m. to 8 p.m. Customers who shop on 4 or 5 January will receive a small calendar.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "1月[がつ]の　はじめに　この　店[みせ]で　買[か]い物[もの]を　したいです。いつから　できますか。",
        [
          yes("1月[がつ]4日[か]の　朝[あさ]　10時[じ]から", "Right: the shop reopens on 4 January, with the usual hours from 10 a.m."),
          no("1月[がつ]4日[か]の　夜[よる]　8時[じ]から", "8 p.m. is closing time."),
          no("12月[がつ]31日[にち]の　午後[ごご]　5時[じ]から", "The shop closes at 5 p.m. on 31 December."),
          no("1月[がつ]3日[か]の　朝[あさ]　10時[じ]から", "The shop opens again on the 4th, not the 3rd."),
        ],
        ["1月4日から　開けます", "朝　10時から　夜　8時まで　開いて　います"],
        "The shop reopens on 4 January with its usual hours, so the earliest is 10 a.m. on the 4th.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-short-12-watering-flowers",
    level: "N4",
    format: "short",
    mock: 4,
    title: "Could you water my flowers?",
    titleJa: "花[はな]に　水[みず]を",
    purpose: "Read a note from a neighbour and find out what Ms Nishikawa is asked to do.",
    genre: "memo",
    segments: [
      para("西川[にしかわ]さん", "Ms Nishikawa,"),
      para(
        "明日[あした]から　1週間[しゅうかん]、旅行[りょこう]に　行[い]きます。すみませんが、るすの　間[あいだ]、ベランダの　花[はな]に　水[みず]を　やって　いただけませんか。2日[か]に　1回[かい]で　大丈夫[だいじょうぶ]です。かぎは　ポストの　中[なか]に　入[い]れて　おきます。おみやげを　買[か]って　来[き]ますね。",
        "I'm going travelling for a week from tomorrow. Sorry to ask, but could you water the flowers on my balcony while I'm away? Once every two days is fine. I'll leave the key in the letterbox. I'll bring you back a souvenir.",
      ),
      para("上田[うえだ]", "Ueda"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "西川[にしかわ]さんは　何[なに]を　たのまれましたか。",
        [
          no("毎日[まいにち]　花[はな]に　水[みず]を　やる　こと", "Once every two days is enough."),
          yes("2日[か]に　1回[かい]、花[はな]に　水[みず]を　やる　こと", "Right: 2日に 1回で 大丈夫です."),
          no("ポストに　かぎを　入[い]れる　こと", "Ueda puts the key in the letterbox."),
          no("上田[うえだ]さんと　いっしょに　旅行[りょこう]に　行[い]く　こと", "Ueda is going alone and asks Ms Nishikawa to look after the flowers."),
        ],
        ["ベランダの　花に　水を　やって　いただけませんか", "2日に　1回で　大丈夫です"],
        "Ueda asks her to water the balcony flowers, once every two days.",
      ),
    ],
    glossary: [],
  }),
];
