/**
 * N2 内容理解（短文） — about 200字 (accepted 160–240), one question each.
 * Five per mock section. Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N2_SHORT = [
  passage({
    slug: "n2-short-01-expense-claims",
    level: "N2",
    format: "short",
    mock: 1,
    title: "A new way to claim expenses",
    titleJa: "経費[けいひ]精算[せいさん]の手続[てつづ]きについて",
    purpose: "Read an internal email and find out what staff must do for expenses over 10,000 yen.",
    genre: "email",
    segments: [
      para("社員[しゃいん]各位[かくい]", "To all staff"),
      para(
        "来月[らいげつ]から、経費[けいひ]の精算[せいさん]方法[ほうほう]が変[か]わります。これまでは領収[りょうしゅう]書[しょ]を紙[かみ]の申請[しんせい]書[しょ]に貼[は]って経理[けいり]部[ぶ]に提出[ていしゅつ]していただいていましたが、今後[こんご]は社内[しゃない]システムから申請[しんせい]してください。領収[りょうしゅう]書[しょ]は、スマートフォンなどで撮影[さつえい]した画像[がぞう]を添付[てんぷ]すれば、原本[げんぽん]を提出[ていしゅつ]する必要[ひつよう]はありません。ただし、1万[まん]円[えん]を超[こ]える支出[ししゅつ]については、確認[かくにん]のため、原本[げんぽん]も申請[しんせい]後[ご]1週間[しゅうかん]以内[いない]に経理[けいり]部[ぶ]へ送[おく]ってください。",
        "From next month the way expenses are claimed will change. Until now you have stuck receipts onto a paper form and handed it in to Accounts; from now on, please apply through the in-house system. If you attach a photo of the receipt taken with a smartphone or similar, you need not hand in the original. However, for expenses over 10,000 yen, please also send the original to Accounts within a week of applying, so that it can be checked.",
      ),
      para("経理[けいり]部[ぶ]　山本[やまもと]", "Yamamoto, Accounts"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "来月[らいげつ]から、1万[まん]円[えん]を超[こ]える支出[ししゅつ]を精算[せいさん]する場合[ばあい]、どうしなければならないか。",
        [
          yes("システムから申請[しんせい]し、1週間[しゅうかん]以内[いない]に領収[りょうしゅう]書[しょ]の原本[げんぽん]も経理[けいり]部[ぶ]に送[おく]る。", "Right: apply in the system, and for amounts over 10,000 yen send the original receipt within a week."),
          no("領収[りょうしゅう]書[しょ]を申請[しんせい]書[しょ]に貼[は]って、経理[けいり]部[ぶ]に提出[ていしゅつ]する。", "That is the old procedure, which ends this month."),
          no("領収[りょうしゅう]書[しょ]の画像[がぞう]をシステムで送[おく]れば、原本[げんぽん]は必要[ひつよう]ない。", "That applies only to expenses of 10,000 yen or less."),
          no("経理[けいり]部[ぶ]に行[い]って原本[げんぽん]を見[み]せてから、システムで申請[しんせい]する。", "The original is sent after applying, not shown beforehand."),
        ],
        ["今後は社内システムから申請してください", "1万円を超える支出については、確認のため、原本も申請後1週間以内に経理部へ送ってください"],
        "Everyone applies through the system; above 10,000 yen the original receipt must also reach Accounts within a week.",
      ),
    ],
    glossary: [gloss("経費", "けいひ", "expenses (business)"), gloss("精算", "せいさん", "settling (an account); claiming back")],
  }),

  passage({
    slug: "n2-short-02-bookshop-shelves",
    level: "N2",
    format: "short",
    mock: 1,
    title: "Books you weren't looking for",
    titleJa: "書店[しょてん]の棚[たな]の前[まえ]で",
    purpose: "Read a short essay about buying books and find out what the writer suggests.",
    genre: "essay",
    segments: [
      para(
        "本[ほん]はインターネットで注文[ちゅうもん]するのがすっかり当[あ]たり前[まえ]になった。題名[だいめい]を入力[にゅうりょく]すれば数[すう]秒[びょう]で見[み]つかり、翌日[よくじつ]には家[いえ]に届[とど]く。しかし、書店[しょてん]の棚[たな]の前[まえ]を歩[ある]いていて、探[さが]してもいなかった一冊[いっさつ]に手[て]が伸[の]びる、という経験[けいけん]はなくなりつつある。目的[もくてき]の本[ほん]だけを手[て]に入[い]れる買[か]い方[かた]は効率[こうりつ]がいいが、自分[じぶん]の興味[きょうみ]の外[そと]にある本[ほん]と出会[であ]う機会[きかい]を減[へ]らしているのかもしれない。たまには目的[もくてき]を持[も]たずに書店[しょてん]に入[はい]ってみるのもいいと思[おも]う。",
        "Ordering books online has become completely normal. Type in a title and it is found in seconds and delivered the next day. But the experience of walking past a bookshop's shelves and reaching for a book you weren't even looking for is disappearing. Buying only the book you want is efficient, but it may be reducing our chances of meeting books outside our interests. I think it's good to walk into a bookshop without a purpose now and then.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("インターネットで本[ほん]を買[か]うのは、やめるべきだ。", "The writer calls online buying efficient and only suggests visiting shops sometimes."),
          yes("目的[もくてき]を持[も]たずに書店[しょてん]を歩[ある]くと、思[おも]いがけない本[ほん]に出会[であ]える。", "Right: wandering without a purpose lets you meet books outside your interests."),
          no("書店[しょてん]では、探[さが]している本[ほん]がなかなか見[み]つからない。", "The problem is the opposite: online, you only ever find what you searched for."),
          no("本[ほん]は届[とど]くまで時間[じかん]がかかるので、書店[しょてん]で買[か]ったほうがいい。", "Online books arrive the next day; speed is not the writer's concern."),
        ],
        ["自分の興味の外にある本と出会う機会を減らしているのかもしれない", "たまには目的を持たずに書店に入ってみるのもいいと思う"],
        "The writer values chance meetings with books outside one's interests, which aimless browsing makes possible.",
      ),
    ],
    glossary: [gloss("効率", "こうりつ", "efficiency")],
  }),

  passage({
    slug: "n2-short-03-drain-inspection",
    level: "N2",
    format: "short",
    mock: 1,
    title: "Drain inspection",
    titleJa: "排水[はいすい]管[かん]点検[てんけん]のお知[し]らせ",
    purpose: "Read a notice to residents and find out what to do if you will be out on the inspection day.",
    genre: "notice",
    segments: [
      para("入居[にゅうきょ]者[しゃ]の皆様[みなさま]へ", "To all residents"),
      para(
        "排水[はいすい]管[かん]の点検[てんけん]と清掃[せいそう]を下記[かき]のとおり行[おこな]います。作業[さぎょう]は各[かく]部屋[へや]の台所[だいどころ]、浴室[よくしつ]、洗面所[せんめんじょ]で行[おこな]い、一部屋[ひとへや]につき30分[ぷん]ほどかかります。当日[とうじつ]ご不在[ふざい]の方[かた]は、管理[かんり]事務所[じむしょ]に鍵[かぎ]をお預[あず]けいただければ、係員[かかりいん]が立[た]ち会[あ]ったうえで作業[さぎょう]いたします。鍵[かぎ]をお預[あず]けになる場合[ばあい]は、点検[てんけん]日[び]の3日[か]前[まえ]までにお申[もう]し出[で]ください。",
        "The drainpipes will be inspected and cleaned as below. The work is done in each flat's kitchen, bathroom and washroom and takes about thirty minutes per flat. If you will be out on the day, leave your key at the management office and the work will be done with a member of staff present. If you are leaving your key, please tell us at least three days before the inspection day.",
      ),
      para("点検[てんけん]日[び]：10月[がつ]15日[にち]（火[か]）午前[ごぜん]9時[じ]～午後[ごご]4時[じ]", "Inspection day: Tuesday 15 October, 9 a.m. to 4 p.m."),
    ],
    questions: [
      q(
        "q1",
        "content",
        "点検[てんけん]の日[ひ]に家[いえ]にいない人[ひと]は、どうすればよいか。",
        [
          no("点検[てんけん]日[び]の当日[とうじつ]に、管理[かんり]事務所[じむしょ]に鍵[かぎ]を預[あず]ける。", "The office must be told at least three days before."),
          no("点検[てんけん]日[び]の3日[か]前[まえ]までに、作業[さぎょう]を別[べつ]の日[ひ]にしてもらう。", "No other date is offered; the key is left instead."),
          yes("点検[てんけん]日[び]の3日[か]前[まえ]までに申[もう]し出[で]て、管理[かんり]事務所[じむしょ]に鍵[かぎ]を預[あず]ける。", "Right: tell the office three days ahead and leave the key there."),
          no("係員[かかりいん]に電話[でんわ]をして、部屋[へや]の鍵[かぎ]を開[あ]けてもらう。", "Staff work with the key left at the office; phoning is not mentioned."),
        ],
        ["当日ご不在の方は、管理事務所に鍵をお預けいただければ", "点検日の3日前までにお申し出ください"],
        "Residents who will be out leave their key at the office — and must say so three days before.",
      ),
    ],
    glossary: [gloss("排水管", "はいすいかん", "drainpipe"), gloss("浴室", "よくしつ", "bathroom")],
  }),

  passage({
    slug: "n2-short-04-asking-questions",
    level: "N2",
    format: "short",
    mock: 1,
    title: "Ask while you can",
    titleJa: "分[わ]からないことは",
    purpose: "Read a short essay about a first job and find out why a senior colleague wanted to be asked questions.",
    genre: "essay",
    segments: [
      para(
        "新人[しんじん]のころ、私[わたし]は分[わ]からないことがあっても、なかなか先輩[せんぱい]に質問[しつもん]できなかった。忙[いそが]しそうな先輩[せんぱい]の時間[じかん]を奪[うば]うのは悪[わる]いと思[おも]っていたからだ。ところがある日[ひ]、先輩[せんぱい]に「聞[き]かれないほうが困[こま]る」と言[い]われた。間違[まちが]えたまま仕事[しごと]を進[すす]められると、後[あと]で直[なお]すのにかえって時間[じかん]がかかるというのだ。それ以来[いらい]、私[わたし]は分[わ]からないことはその場[ば]で聞[き]くようにしている。",
        "When I was new, I could hardly bring myself to ask my seniors questions, even when I didn't understand something. I thought it was wrong to take up the time of someone who looked busy. But one day a senior colleague told me, \"It's worse for me if you don't ask.\" If you carry on with work that's wrong, it takes even longer to fix later, she said. Since then I ask about anything I don't understand on the spot.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①聞[き]かれないほうが困[こま]る」とあるが、なぜか。",
        [
          no("質問[しつもん]に答[こた]える時間[じかん]がないから", "The senior says the opposite: not being asked costs more time."),
          no("新人[しんじん]には、自分[じぶん]で考[かんが]えてほしいから", "The senior wants to be asked, not for the newcomer to work it out alone."),
          no("質問[しつもん]されると、自分[じぶん]の仕事[しごと]が進[すす]まないから", "That is what the writer feared, not what the senior meant."),
          yes("間違[まちが]いを後[ご]から直[なお]すほうが、時間[じかん]がかかるから", "Right: work done wrong takes even longer to fix later."),
        ],
        ["間違えたまま仕事を進められると、後で直すのにかえって時間がかかる"],
        "The next sentence explains the remark: mistakes found late take longer to put right than a question would.",
        { quote: "聞かれないほうが困る", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-05-kettle-recall",
    level: "N2",
    format: "short",
    mock: 1,
    title: "Kettle recall",
    titleJa: "製品[せいひん]交換[こうかん]のお知[し]らせ",
    purpose: "Read a recall notice and find out what owners of the product should do first.",
    genre: "notice",
    segments: [
      para("お客様[きゃくさま]各位[かくい]", "To our customers"),
      para(
        "弊社[へいしゃ]が2024年[ねん]3月[がつ]から8月[がつ]までに販売[はんばい]した電気[でんき]ケトル「ミニ300」の一部[いちぶ]に、使用[しよう]中[ちゅう]に電源[でんげん]コードの付[つ]け根[ね]が熱[あつ]くなるおそれがあることが分[わ]かりました。対象[たいしょう]の製品[せいひん]をお持[も]ちのお客様[きゃくさま]は、直[ただ]ちにご使用[しよう]をおやめいただき、下記[かき]の窓口[まどぐち]までご連絡[れんらく]ください。無料[むりょう]で新[あたら]しい製品[せいひん]と交換[こうかん]いたします。対象[たいしょう]となるのは、製品[せいひん]の底[そこ]にある製造[せいぞう]番号[ばんごう]の最初[さいしょ]の数字[すうじ]が「2」のものです。",
        "We have found that in some of the Mini 300 electric kettles we sold between March and August 2024, the base of the power cord may become hot during use. Customers who own an affected product should stop using it at once and contact the help desk below. We will exchange it for a new product free of charge. The products affected are those whose serial number, on the bottom, begins with the digit 2.",
      ),
      para("お客様[きゃくさま]相談[そうだん]室[しつ]　0120-000-000（平日[へいじつ]9時[じ]～17時[じ]）", "Customer help desk: 0120-000-000 (weekdays 9:00–17:00)"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この電気[でんき]ケトルを持[も]っている人[ひと]は、まず何[なに]をしなければならないか。",
        [
          yes("製造[せいぞう]番号[ばんごう]を確[たし]かめ、対象[たいしょう]であれば使[つか]うのをやめて連絡[れんらく]する。", "Right: check whether the number starts with 2; if so, stop using it and contact the desk."),
          no("製品[せいひん]を店[みせ]に持[も]って行[い]き、新[あたら]しい製品[せいひん]を買[か]う。", "The company exchanges affected kettles free of charge."),
          no("電源[でんげん]コードが熱[あつ]くなっていないか、使[つか]いながら確[たし]かめる。", "Owners of affected products must stop using them at once."),
          no("製造[せいぞう]番号[ばんごう]に関係[かんけい]なく、製品[せいひん]を会社[かいしゃ]に送[おく]る。", "Only kettles whose number begins with 2 are affected."),
        ],
        ["直ちにご使用をおやめいただき、下記の窓口までご連絡ください", "製造番号の最初の数字が「2」のものです"],
        "First find out whether your kettle is affected (serial number starting with 2); if it is, stop using it and call the help desk.",
      ),
    ],
    glossary: [gloss("電源", "でんげん", "power supply (電源コード = power cord)")],
  }),

  passage({
    slug: "n2-short-06-handwritten-notes",
    level: "N2",
    format: "short",
    mock: 2,
    title: "Notes by hand",
    titleJa: "手書[てが]きのノート",
    purpose: "Read a short essay about taking notes and find out why handwritten notes help memory.",
    genre: "essay",
    segments: [
      para(
        "授業[じゅぎょう]のノートをパソコンで取[と]る学生[がくせい]が増[ふ]えている。手[て]で書[か]くより速[はや]く、後[あと]で検索[けんさく]もできるのだから当然[とうぜん]だろう。だが、ある調査[ちょうさ]によると、手書[てが]きでノートを取[と]った学生[がくせい]のほうが、内容[ないよう]をよく覚[おぼ]えていたという。手[て]で書[か]くのは時間[じかん]がかかるため、聞[き]いたことを全部[ぜんぶ]は書[か]けない。そのため、何[なに]が大切[たいせつ]かを考[かんが]え、自分[じぶん]の言葉[ことば]にまとめながら書[か]くことになる。その作業[さぎょう]こそが、理解[りかい]につながるのだろう。",
        "More and more students take lecture notes on a computer. It is faster than writing by hand and can be searched later, so it's only natural. But according to one study, students who took notes by hand remembered the content better. Writing by hand takes time, so you can't write down everything you hear. Instead, you end up thinking about what matters and summing it up in your own words as you write. It is probably that very work that leads to understanding.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]によると、手書[てが]きでノートを取[と]ると内容[ないよう]をよく覚[おぼ]えているのはなぜか。",
        [
          no("パソコンより速[はや]く書[か]けるから", "Handwriting is slower — which is exactly the point."),
          yes("全部[ぜんぶ]は書[か]けないので、大切[たいせつ]なことを選[えら]んでまとめるから", "Right: because you can't write it all, you choose what matters and summarise it."),
          no("後[あと]で検索[けんさく]できないので、何[なん]度[ど]も読[よ]み返[かえ]すから", "Re-reading is not mentioned."),
          no("手[て]を動[うご]かすと、目[め]が覚[さ]めて集中[しゅうちゅう]できるから", "Alertness is not the writer's explanation."),
        ],
        ["何が大切かを考え、自分の言葉にまとめながら書くことになる"],
        "Being unable to write everything forces you to decide what matters and put it in your own words; that work deepens understanding.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-07-another-date",
    level: "N2",
    format: "short",
    mock: 2,
    title: "Could we meet another day?",
    titleJa: "打[う]ち合[あ]わせの日程[にってい]について",
    purpose: "Read a business email and find out what the sender most wants to say.",
    genre: "email",
    segments: [
      para("株式会社[かぶしきがいしゃ]みどり商事[しょうじ]　営業[えいぎょう]部[ぶ]　田中[たなか]様[さま]", "Mr Tanaka, Sales Department, Midori Trading"),
      para(
        "いつもお世話[せわ]になっております。先日[せんじつ]ご提案[ていあん]いただいた打[う]ち合[あ]わせの件[けん]ですが、ご指定[してい]の12日[にち]（木[もく]）は、終日[しゅうじつ]社外[しゃがい]での予定[よてい]が入[はい]っております。大変[たいへん]申[もう]し訳[わけ]ございませんが、翌週[よくしゅう]の16日[にち]（月[げつ]）か17日[にち]（火[か]）の午後[ごご]でしたら、いつでも伺[うかが]うことができます。ご都合[つごう]のよい日時[にちじ]をお知[し]らせいただけますでしょうか。",
        "Thank you as always for your support. Regarding the meeting you proposed the other day: I have appointments outside the office all day on Thursday the 12th, the day you named. I'm very sorry, but I can visit you any time on the afternoon of Monday the 16th or Tuesday the 17th the following week. Could you let me know which day and time suit you?",
      ),
      para("さくら印刷[いんさつ]　鈴木[すずき]", "Suzuki, Sakura Printing"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このメールで鈴木[すずき]さんが最[もっと]も伝[つた]えたいことは何[なに]か。",
        [
          no("12日[にち]の打[う]ち合[あ]わせに、遅[おく]れて参加[さんか]したい。", "Suzuki is out of the office all day on the 12th."),
          no("打[う]ち合[あ]わせを中止[ちゅうし]したい。", "Suzuki offers other days instead."),
          yes("12日[にち]は都合[つごう]が悪[わる]いので、別[べつ]の日[ひ]に打[う]ち合[あ]わせをしたい。", "Right: the 12th is impossible, so Suzuki proposes the 16th or 17th."),
          no("田中[たなか]さんに、さくら印刷[いんさつ]まで来[き]てほしい。", "Suzuki offers to visit (伺う) Mr Tanaka."),
        ],
        ["ご指定の12日（木）は、終日社外での予定が入っております", "翌週の16日（月）か17日（火）の午後でしたら、いつでも伺うことができます"],
        "The email turns down the proposed date and offers two alternatives.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-08-politeness-and-distance",
    level: "N2",
    format: "short",
    mock: 2,
    title: "Polite words and distance",
    titleJa: "敬語[けいご]と距離[きょり]",
    purpose: "Read a short essay about polite language and find out what the writer thinks matters.",
    genre: "essay",
    segments: [
      para(
        "敬語[けいご]は相手[あいて]への敬意[けいい]を表[あらわ]す言葉[ことば]だが、使[つか]い方[かた]によっては相手[あいて]との間[あいだ]に壁[かべ]を作[つく]ってしまう。親[した]しくなりたい相手[あいて]に、いつまでも丁寧[ていねい]すぎる言葉[ことば]で話[はな]していると、相手[あいて]は「この人[ひと]は自分[じぶん]と距離[きょり]を置[お]きたいのだ」と感[かん]じるかもしれない。反対[はんたい]に、親[した]しさを示[しめ]そうとして急[きゅう]にくだけた言葉[ことば]を使[つか]えば、失礼[しつれい]だと受[う]け取[と]られることもある。大切[たいせつ]なのは、相手[あいて]との関係[かんけい]に合[あ]わせて言葉[ことば]を選[えら]ぶことだろう。",
        "Honorific language expresses respect for the other person, but depending on how it is used it can build a wall between you. If you keep speaking over-politely to someone you want to become close to, they may feel, \"This person wants to keep their distance from me.\" On the other hand, if you suddenly switch to casual speech to show friendliness, it may be taken as rude. What matters is probably choosing your words to suit your relationship with the other person.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("親[した]しい相手[あいて]にも、敬語[けいご]を使[つか]い続[つづ]けるべきだ。", "Over-politeness with someone close can feel distant."),
          no("敬語[けいご]は相手[あいて]との間[あいだ]に壁[かべ]を作[つく]るので、使[つか]わないほうがいい。", "Only some uses build a wall; the writer doesn't reject honorifics."),
          no("くだけた言葉[ことば]を使[つか]えば、相手[あいて]とすぐに親[した]しくなれる。", "Sudden casual speech can be taken as rude."),
          yes("相手[あいて]との関係[かんけい]を考[かんが]えて、言葉[ことば]の丁寧[ていねい]さを変[か]えることが大切[たいせつ]だ。", "Right: choose your words to suit the relationship."),
        ],
        ["大切なのは、相手との関係に合わせて言葉を選ぶことだろう"],
        "Both extremes can go wrong, so the writer concludes that politeness should match the relationship.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-09-registration-deadline",
    level: "N2",
    format: "short",
    mock: 2,
    title: "Course registration deadline",
    titleJa: "履修[りしゅう]登録[とうろく]の締[し]め切[き]り",
    purpose: "Read a university notice about course registration and find out which statement is true.",
    genre: "notice",
    segments: [
      para("学生[がくせい]の皆[みな]さんへ", "To all students"),
      para(
        "システムの点検[てんけん]のため、後期[こうき]の履修[りしゅう]登録[とうろく]の締[し]め切[き]りを9月[がつ]25日[にち]（水[すい]）から9月[がつ]27日[にち]（金[きん]）に延期[えんき]します。また、9月[がつ]24日[か]（火[か]）の午後[ごご]6時[じ]から翌朝[よくあさ]8時[じ]までは、点検[てんけん]のため登録[とうろく]システムが使用[しよう]できません。登録[とうろく]の内容[ないよう]に誤[あやま]りがあっても、締[し]め切[き]り後[ご]に修正[しゅうせい]することはできませんので、締[し]め切[き]りまでに必[かなら]ず確認[かくにん]してください。登録[とうろく]の方法[ほうほう]は、学生用[がくせいよう]のホームページで確認[かくにん]できます。",
        "Because of system maintenance, the deadline for second-semester course registration is put back from Wednesday 25 September to Friday 27 September. Note that the registration system cannot be used from 6 p.m. on Tuesday 24 September until 8 a.m. the next morning, during maintenance. Even if your registration contains mistakes, it cannot be corrected after the deadline, so be sure to check it before then. Instructions for registering can be found on the student website.",
      ),
      para("教務[きょうむ]課[か]", "Academic Affairs Office"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このお知[し]らせの内容[ないよう]と合[あ]うものはどれか。",
        [
          yes("登録[とうろく]の内容[ないよう]は、9月[がつ]27日[にち]までなら直[なお]すことができる。", "Right: the deadline is now the 27th, and corrections are possible until then."),
          no("登録[とうろく]の締[し]め切[き]りは、9月[がつ]25日[にち]のままである。", "It has been put back to the 27th."),
          no("9月[がつ]24日[か]は、一日中[いちにちじゅう]システムが使[つか]えない。", "Only from 6 p.m. that day until 8 a.m. the next morning."),
          no("締[し]め切[き]りの後[あと]でも、教務[きょうむ]課[か]に行[い]けば内容[ないよう]を修正[しゅうせい]できる。", "Nothing can be corrected after the deadline."),
        ],
        ["9月25日（水）から9月27日（金）に延期します", "締め切り後に修正することはできませんので"],
        "The deadline moves to the 27th, and mistakes can only be fixed up to the deadline.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-10-waiting-time",
    level: "N2",
    format: "short",
    mock: 2,
    title: "Time spent waiting",
    titleJa: "待[ま]ち時間[じかん]",
    purpose: "Read a short essay about waiting and find out what the writer means by 'that kind of time'.",
    genre: "essay",
    segments: [
      para(
        "病院[びょういん]や駅[えき]で待[ま]たされると、私[わたし]たちはすぐにスマートフォンを取[と]り出[だ]す。何[なに]もしない時間[じかん]はもったいない、と感[かん]じるからだ。しかし、以前[いぜん]はそうした待[ま]ち時間[じかん]に、周[まわ]りの人[ひと]の様子[ようす]を眺[なが]めたり、ぼんやり考[かんが]え事[ごと]をしたりしていた。思[おも]いがけない考[かんが]えが浮[う]かぶのは、むしろそういう時[とき]だった。空白[くうはく]の時間[じかん]を全部[ぜんぶ]埋[う]めてしまうことで、私[わたし]たちは考[かんが]える機会[きかい]まで失[うしな]っているのではないだろうか。",
        "When we're kept waiting at a hospital or a station, we take out our smartphones straight away, because time spent doing nothing feels wasted. But in the past, during such waits, we watched the people around us or let our minds wander. It was rather at times like that that unexpected ideas came to mind. By filling every empty moment, aren't we losing even the chances to think?",
      ),
    ],
    questions: [
      q(
        "q1",
        "reference",
        "「①そういう時[とき]」とは、どのような時[とき]か。",
        [
          no("スマートフォンで何[なに]かを調[しら]べている時[とき]", "That is how we fill waiting time now — the opposite of what the writer means."),
          yes("何[なに]もせずに、ぼんやり考[かんが]え事[ごと]をしている時[とき]", "Right: そういう時 refers back to watching people and letting one's mind wander."),
          no("病院[びょういん]で、自分[じぶん]の名前[なまえ]を呼[よ]ばれた時[とき]", "Being called is not mentioned."),
          no("待[ま]ち時間[じかん]を、もったいないと感[かん]じた時[とき]", "That feeling is why we reach for our phones."),
        ],
        ["周りの人の様子を眺めたり、ぼんやり考え事をしたりしていた"],
        "そういう時 points back to the sentence before: idle moments of people-watching and daydreaming.",
        { quote: "そういう時", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-11-translation-deadline",
    level: "N2",
    format: "short",
    mock: 3,
    title: "A change to the deadline",
    titleJa: "納期[のうき]の変更[へんこう]について",
    purpose: "Read an email to translators and find out what they must send and by when.",
    genre: "email",
    segments: [
      para("翻訳[ほんやく]者[しゃ]各位[かくい]", "To all translators"),
      para(
        "現在[げんざい]ご依頼[いらい]している観光[かんこう]パンフレットの翻訳[ほんやく]について、納期[のうき]を変更[へんこう]することになりました。当初[とうしょ]の納期[のうき]は今月[こんげつ]22日[にち]でしたが、原稿[げんこう]の一部[いちぶ]に修正[しゅうせい]が入[はい]ったため、修正[しゅうせい]部分[ぶぶん]を含[ふく]めた全体[ぜんたい]の納期[のうき]を来月[らいげつ]5日[か]とします。ただし、修正[しゅうせい]のない第[だい]1章[しょう]から第[だい]3章[しょう]までは、予定[よてい]どおり今月[こんげつ]22日[にち]までにお送[おく]りください。修正[しゅうせい]後[ご]の原稿[げんこう]は、今週[こんしゅう]中[ちゅう]にお送[おく]りします。",
        "We have changed the deadline for the tourist brochure translation you are working on for us. The original deadline was the 22nd of this month, but because part of the source text is being revised, the deadline for the whole job, including the revised parts, is now the 5th of next month. However, please send chapters 1 to 3, which are not being revised, by the 22nd of this month as planned. We will send you the revised text this week.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "翻訳[ほんやく]者[しゃ]は、何[なに]をしなければならないか。",
        [
          no("すべての原稿[げんこう]を、来月[らいげつ]5日[か]までに送[おく]る。", "Chapters 1 to 3 are still due on the 22nd."),
          no("修正[しゅうせい]された原稿[げんこう]を受[う]け取[と]ってから、全体[ぜんたい]を今月[こんげつ]22日[にち]までに送[おく]る。", "The whole job is now due on the 5th of next month."),
          yes("第[だい]1章[しょう]から第[だい]3章[しょう]までを今月[こんげつ]22日[にち]までに、残[のこ]りを来月[らいげつ]5日[か]までに送[おく]る。", "Right: the unrevised chapters keep the old deadline; the rest is due on the 5th."),
          no("修正[しゅうせい]の部分[ぶぶん]だけを、今週[こんしゅう]中[ちゅう]に送[おく]る。", "It is the client who sends the revised text this week."),
        ],
        ["修正部分を含めた全体の納期を来月5日とします", "修正のない第1章から第3章までは、予定どおり今月22日までにお送りください"],
        "Two deadlines now apply: chapters 1–3 by the 22nd, everything else by the 5th of next month.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-12-recommendations",
    level: "N2",
    format: "short",
    mock: 3,
    title: "Recommended for you",
    titleJa: "「おすすめ」の外[そと]へ",
    purpose: "Read a short essay about recommendation features and find out what the writer wants to say.",
    genre: "essay",
    segments: [
      para(
        "動画[どうが]や音楽[おんがく]のサービスは、利用[りよう]者[しゃ]の好[この]みを分析[ぶんせき]して、次々[つぎつぎ]に「おすすめ」を表示[ひょうじ]してくれる。好[す]きなものばかりが並[なら]ぶのだから、便利[べんり]で心地[ここち]よい。だが、そこに表示[ひょうじ]されるのは、これまでに選[えら]んだものと似[に]たものだけだ。自分[じぶん]では選[えら]ばないような作品[さくひん]に偶然[ぐうぜん]出会[であ]い、新[あたら]しい好[この]みが生[う]まれることは少[すく]なくなる。便利[べんり]さに任[まか]せきりにせず、ときには自分[じぶん]から知[し]らない分野[ぶんや]に手[て]を伸[の]ばす必要[ひつよう]があるだろう。",
        "Video and music services analyse users' tastes and show one 'recommendation' after another. Since everything on display is something you like, it's convenient and comfortable. But what appears there is only what resembles what you have chosen before. Chancing upon a work you would never choose yourself, and acquiring a new taste, becomes rarer. Rather than leaving everything to convenience, we probably need to reach out into unknown areas ourselves now and then.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]が言[い]いたいことは何[なに]か。",
        [
          no("おすすめの機能[きのう]は、利用[りよう]者[しゃ]の好[この]みを正[ただ]しく分析[ぶんせき]していない。", "The writer assumes the analysis works — that is the problem."),
          no("好[す]きな作品[さくひん]だけを楽[たの]しむのが、一番[いちばん]の楽[たの]しみ方[かた]だ。", "The writer warns against seeing only what you already like."),
          no("おすすめに表示[ひょうじ]された作品[さくひん]は、選[えら]ばないほうがいい。", "The writer doesn't reject recommendations, only relying on them entirely."),
          yes("おすすめに頼[たよ]りきらず、自分[じぶん]から新[あたら]しい分野[ぶんや]を探[さが]すことも必要[ひつよう]だ。", "Right: sometimes reach out to unknown areas yourself."),
        ],
        ["便利さに任せきりにせず、ときには自分から知らない分野に手を伸ばす必要があるだろう"],
        "The last sentence carries the point: don't leave everything to the recommendations; explore on your own sometimes.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-13-library-closure",
    level: "N2",
    format: "short",
    mock: 3,
    title: "New Year closure",
    titleJa: "年末年始[ねんまつねんし]の休館[きゅうかん]について",
    purpose: "Read a library notice and find out how to return a magazine that falls due while the library is closed.",
    genre: "notice",
    segments: [
      para("利用[りよう]者[しゃ]の皆様[みなさま]へ", "To all library users"),
      para(
        "年末年始[ねんまつねんし]は、12月[がつ]28日[にち]（土[ど]）から1月[がつ]4日[か]（土[ど]）まで休館[きゅうかん]します。休館[きゅうかん]中[ちゅう]に返却[へんきゃく]する場合[ばあい]は、正面[しょうめん]入口[いりぐち]の横[よこ]にある返却[へんきゃく]ポストをご利用[りよう]ください。ただし、付録[ふろく]のついた雑誌[ざっし]は、傷[いた]むおそれがあるため、返却[へんきゃく]ポストには入[い]れず、開館[かいかん]後[ご]にカウンターへお返[かえ]しください。また、休館[きゅうかん]中[ちゅう]に返却[へんきゃく]期限[きげん]が来[く]る資料[しりょう]は、期限[きげん]を1月[がつ]11日[にち]（土[ど]）まで延長[えんちょう]します。",
        "Over the New Year the library is closed from Saturday 28 December to Saturday 4 January. To return items while we are closed, please use the return box beside the main entrance. However, magazines with free supplements may be damaged, so please don't put them in the return box — bring them to the counter after we reopen. Items that fall due while we are closed will have their due date extended to Saturday 11 January.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "返却[へんきゃく]期限[きげん]が12月[がつ]30日[にち]の、付録[ふろく]のついた雑誌[ざっし]を借[か]りている。どうすればよいか。",
        [
          yes("開館[かいかん]してから1月[がつ]11日[にち]までに、カウンターで返[かえ]す。", "Right: its due date moves to 11 January, and magazines with supplements go back over the counter."),
          no("12月[がつ]30日[にち]までに、返却[へんきゃく]ポストに入[い]れる。", "Magazines with supplements must not go in the return box."),
          no("休館[きゅうかん]中[ちゅう]に、返却[へんきゃく]ポストに入[い]れる。", "Same problem: they go back at the counter."),
          no("1月[がつ]4日[か]までに、カウンターで返[かえ]す。", "The library is still closed until the 4th."),
        ],
        ["付録のついた雑誌は、傷むおそれがあるため、返却ポストには入れず、開館後にカウンターへお返しください", "休館中に返却期限が来る資料は、期限を1月11日（土）まで延長します"],
        "Two rules combine: magazines with supplements go to the counter after reopening, and due dates during the closure move to 11 January.",
      ),
    ],
    glossary: [gloss("付録", "ふろく", "free supplement (with a magazine)")],
  }),

  passage({
    slug: "n2-short-14-children-in-the-park",
    level: "N2",
    format: "short",
    mock: 3,
    title: "Children's voices",
    titleJa: "公園[こうえん]の子[こ]どもの声[こえ]",
    purpose: "Read a short essay about noise complaints and find out what the writer thinks.",
    genre: "essay",
    segments: [
      para(
        "近所[きんじょ]の公園[こうえん]で遊[あそ]ぶ子[こ]どもの声[こえ]がうるさいという苦情[くじょう]が増[ふ]えているそうだ。静[しず]かに暮[く]らしたいという気持[きも]ちは分[わ]からなくもない。しかし、子[こ]どもが声[こえ]を上[あ]げて遊[あそ]ぶのは自然[しぜん]なことで、それを禁止[きんし]してしまえば、子[こ]どもたちは外[そと]で遊[あそ]ぶ場所[ばしょ]を失[うしな]ってしまう。少[すこ]しの音[おと]は、地域[ちいき]で子[こ]どもが育[そだ]っている証拠[しょうこ]だと考[かんが]えることはできないだろうか。互[たが]いに少[すこ]しずつ我慢[がまん]することが、住[す]みやすい町[まち]をつくるのだと思[おも]う。",
        "Complaints that children playing in local parks are too noisy are said to be increasing. I can more or less understand wanting to live quietly. But it is natural for children to shout as they play, and if it were forbidden, they would lose their places to play outdoors. Couldn't a little noise be seen as proof that children are growing up in the neighbourhood? I think a town that is pleasant to live in is made by everyone putting up with a little.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("子[こ]どもの声[こえ]がうるさい公園[こうえん]は、使[つか]えないようにするべきだ。", "The writer warns that this would take away children's places to play."),
          yes("子[こ]どもの遊[あそ]ぶ声[こえ]は、ある程度[ていど]は受[う]け入[い]れるべきだ。", "Right: a little noise is a sign of children growing up, and everyone should tolerate a little."),
          no("静[しず]かに暮[く]らしたい人[ひと]は、公園[こうえん]の近[ちか]くに住[す]まないほうがいい。", "The writer understands that wish and suggests mutual tolerance instead."),
          no("子[こ]どもは、大[おお]きな声[こえ]を出[だ]さずに遊[あそ]ぶべきだ。", "Shouting while playing is called natural."),
        ],
        ["少しの音は、地域で子どもが育っている証拠だと考えることはできないだろうか", "互いに少しずつ我慢することが、住みやすい町をつくるのだと思う"],
        "The writer asks us to see some noise as a good sign and to tolerate it a little.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-short-15-two-sides",
    level: "N2",
    format: "short",
    mock: 3,
    title: "Strengths and weaknesses",
    titleJa: "短所[たんしょ]と長所[ちょうしょ]",
    purpose: "Read a short essay about strengths and weaknesses and find out what the writer means.",
    genre: "essay",
    segments: [
      para(
        "就職[しゅうしょく]の面接[めんせつ]で「あなたの短所[たんしょ]は何[なに]ですか」と聞[き]かれ、答[こた]えに困[こま]ったことがある。しかし、短所[たんしょ]と長所[ちょうしょ]は表裏一体[ひょうりいったい]だ。慎重[しんちょう]な人[ひと]は決[き]めるのが遅[おそ]いと言[い]われるかもしれないが、失敗[しっぱい]が少[すく]ないとも言[い]える。せっかちな人[ひと]は気[き]が短[みじか]いと思[おも]われがちだが、仕事[しごと]が速[はや]いとも言[い]える。短所[たんしょ]を無理[むり]になくそうとするより、それがどんな場面[ばめん]で長所[ちょうしょ]として働[はたら]くのかを考[かんが]えるほうが、ずっと前向[まえむ]きではないだろうか。",
        "At a job interview I was once asked, \"What are your weaknesses?\" and didn't know what to say. But weaknesses and strengths are two sides of the same coin. A careful person may be called slow to decide, but you could also say they make few mistakes. An impatient person tends to be seen as short-tempered, but you could also say they work fast. Rather than forcing yourself to get rid of a weakness, isn't it far more positive to think about where it works as a strength?",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①表裏一体[ひょうりいったい]だ」とは、どういうことか。",
        [
          no("短所[たんしょ]は、努力[どりょく]すればすぐに長所[ちょうしょ]に変[か]わる。", "The writer doesn't talk about changing a trait through effort."),
          no("長所[ちょうしょ]と短所[たんしょ]は、人[ひと]によってまったく違[ちが]う。", "The point is that one and the same trait has both sides."),
          yes("同[おな]じ性格[せいかく]が、短所[たんしょ]にも長所[ちょうしょ]にもなる。", "Right: carefulness is slow but safe; impatience is restless but quick."),
          no("短所[たんしょ]が多[おお]い人[ひと]ほど、長所[ちょうしょ]も多[おお]い。", "No such relationship is claimed."),
        ],
        ["慎重な人は決めるのが遅いと言われるかもしれないが、失敗が少ないとも言える"],
        "The examples that follow show it: the same trait reads as a weakness or a strength depending on the situation.",
        { quote: "表裏一体だ", label: "①" },
      ),
    ],
    glossary: [gloss("表裏一体", "ひょうりいったい", "two sides of the same thing")],
  }),
];
