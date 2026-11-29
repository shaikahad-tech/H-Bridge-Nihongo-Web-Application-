/**
 * N3 内容理解（短文） — 150–200字 (accepted 120–240), one question each.
 * Four per mock section. Original AI drafts awaiting editorial sign-off.
 */
import { gloss, heading, item, no, para, passage, q, yes } from "../helpers";

export const N3_SHORT = [
  passage({
    slug: "n3-short-01-meeting-room",
    level: "N3",
    format: "short",
    mock: 1,
    title: "Booking the meeting room",
    titleJa: "会議室[かいぎしつ]の予約[よやく]について",
    purpose: "Read an office email and find out how to book the meeting room from next week.",
    genre: "email",
    segments: [
      heading("会議室[かいぎしつ]の予約[よやく]について", "About booking the meeting room"),
      para("社員[しゃいん]の皆様[みなさま]", "To all staff"),
      para(
        "来週[らいしゅう]から、会議室[かいぎしつ]の予約[よやく]の方法[ほうほう]が変[か]わります。これまでは、使[つか]う日[ひ]の朝[あさ]に総務課[そうむか]へ電話[でんわ]をして予約[よやく]していましたが、来週[らいしゅう]からは、社内[しゃない]のホームページで予約[よやく]してください。予約[よやく]は、使[つか]う日[ひ]の一週間[いっしゅうかん]前[まえ]からできます。",
        "From next week, the way to book the meeting room is changing. Until now you phoned the General Affairs Section on the morning of the day you needed it; from next week, please book on the company intranet. You can book from one week before the day you use the room.",
      ),
      para(
        "また、会議室[かいぎしつ]を使[つか]った後[あと]は、机[つくえ]といすを元[もと]の場所[ばしょ]に戻[もど]し、電気[でんき]を消[け]してから出[で]るようにしてください。",
        "Also, after using the room, please put the desks and chairs back where they were and switch off the lights before you leave.",
      ),
      para("分[わ]からないことがあれば、総務課[そうむか]の山田[やまだ]までご連絡[れんらく]ください。", "If anything is unclear, please contact Yamada in General Affairs."),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このメールの内容[ないよう]について、正[ただ]しいものはどれか。",
        [
          no("会議室[かいぎしつ]を使[つか]う日[ひ]の朝[あさ]に、総務課[そうむか]へ電話[でんわ]で予約[よやく]する。", "That is how booking worked until now; from next week it moves to the intranet."),
          yes(
            "会議室[かいぎしつ]は、使[つか]う日[ひ]の一週間[いっしゅうかん]前[まえ]からホームページで予約[よやく]できる。",
            "Right: book on the company website, from one week before the day you need the room.",
          ),
          no("会議室[かいぎしつ]を使[つか]った後[あと]は、電気[でんき]をつけたままにしておく。", "The email asks you to switch the lights off before leaving."),
          no("会議室[かいぎしつ]を使[つか]った後[あと]は、総務課[そうむか]の山田[やまだ]さんに連絡[れんらく]する。", "You contact Yamada only if something is unclear, not after every use."),
        ],
        ["社内のホームページで予約してください", "予約は、使う日の一週間前からできます"],
        "The email says booking moves to the company intranet from next week, and that you can book from one week before the day you use the room.",
      ),
    ],
    glossary: [gloss("総務課", "そうむか", "General Affairs Section (office administration)")],
  }),

  passage({
    slug: "n3-short-02-water-stop",
    level: "N3",
    format: "short",
    mock: 1,
    title: "Water will be turned off",
    titleJa: "断水[だんすい]のお知[し]らせ",
    purpose: "Read a notice in an apartment building and find out what residents should do before the water is turned off.",
    genre: "notice",
    segments: [
      heading("断水[だんすい]のお知[し]らせ", "Notice: water supply interruption"),
      para("このマンションに住[す]んでいる皆様[みなさま]へ", "To everyone living in this building"),
      para("水道管[すいどうかん]の工事[こうじ]のため、次[つぎ]の時間[じかん]は水[みず]が出[で]なくなります。", "Because of work on the water pipes, there will be no water during the following hours."),
      item("時間[じかん]：11月[がつ]12日[にち]（木[もく]）午前[ごぜん]9時[じ]〜午後[ごご]3時[じ]", "When: Thursday 12 November, 9 a.m. to 3 p.m."),
      para(
        "工事[こうじ]の間[あいだ]は、トイレも使[つか]えません。必要[ひつよう]な水[みず]は、前[まえ]の日[ひ]の夜[よる]までに用意[ようい]しておいてください。また、工事[こうじ]が終[お]わった後[あと]、しばらく色[いろ]のついた水[みず]が出[で]ることがあります。その場合[ばあい]は、きれいになるまで水[みず]を流[なが]してから使[つか]ってください。",
        "The toilets cannot be used during the work either. Please have the water you will need ready by the night before. After the work, discoloured water may come out for a while. If so, let the water run until it is clear before you use it.",
      ),
      para("管理[かんり]事務所[じむしょ]", "Building management office"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このお知[し]らせを読[よ]んだ人[ひと]は、何[なに]をしなければならないか。",
        [
          no("工事[こうじ]の日[ひ]の朝[あさ]、9時[じ]までに管理[かんり]事務所[じむしょ]に行[い]く。", "Nobody is asked to visit the office; 9:00 is just when the work starts."),
          no("工事[こうじ]の間[あいだ]、トイレの水[みず]を流[なが]しておく。", "The toilets cannot be used during the work; running water is not possible then."),
          no("工事[こうじ]の後[あと]、色[いろ]のついた水[みず]が出[で]たら管理[かんり]事務所[じむしょ]に連絡[れんらく]する。", "If the water is discoloured, you run it until it is clear — there is no need to contact the office."),
          yes("工事[こうじ]の前[まえ]の日[ひ]までに、使[つか]う水[みず]を用意[ようい]しておく。", "Right: the notice asks residents to have the water they need ready by the night before."),
        ],
        ["必要な水は、前の日の夜までに用意しておいてください"],
        "Water and toilets are unavailable during the work, so residents must get the water they need ready by the night before.",
      ),
    ],
    glossary: [
      gloss("断水", "だんすい", "water supply cut off"),
      gloss("水道管", "すいどうかん", "water pipe"),
      gloss("工事", "こうじ", "construction work; repairs"),
      gloss("管理事務所", "かんりじむしょ", "management office"),
    ],
  }),

  passage({
    slug: "n3-short-03-class-cancelled",
    level: "N3",
    format: "short",
    mock: 1,
    title: "Tomorrow's class",
    titleJa: "明日[あした]の授業[じゅぎょう]について",
    purpose: "Read a teacher's email and work out what students must still do this week.",
    genre: "email",
    segments: [
      heading("明日[あした]の授業[じゅぎょう]について", "About tomorrow's class"),
      para("経済学[けいざいがく]入門[にゅうもん]のクラスの皆[みな]さん", "To everyone in Introduction to Economics"),
      para(
        "私[わたし]の急[きゅう]な出張[しゅっちょう]のため、明日[あした]の授業[じゅぎょう]は休講[きゅうこう]にします。来週[らいしゅう]提出[ていしゅつ]のレポートは、予定[よてい]どおり、来週[らいしゅう]の授業[じゅぎょう]の始[はじ]めに出[だ]してください。ただし、明日[あした]説明[せつめい]するはずだった書[か]き方[かた]の注意[ちゅうい]は、今夜[こんや]、大学[だいがく]のホームページにのせておきます。必[かなら]ず読[よ]んでから書[か]いてください。",
        "Because of a sudden business trip, tomorrow's class is cancelled. Please hand in the report due next week as planned, at the start of next week's class. However, the points about how to write it, which I was going to explain tomorrow, will be posted on the university website tonight. Be sure to read them before you write.",
      ),
      para("山下[やました]", "Yamashita"),
    ],
    questions: [
      q(
        "q1",
        "gist",
        "このメールで先生[せんせい]が一番[いちばん]伝[つた]えたいことは何[なに]か。",
        [
          no("明日[あした]の授業[じゅぎょう]で、レポートの書[か]き方[かた]を説明[せつめい]する。", "The class is cancelled; the explanation goes on the website instead."),
          no("レポートは、明日[あした]までにホームページから出[だ]す。", "The report is handed in at the start of next week's class, not online by tomorrow."),
          yes(
            "ホームページの注意[ちゅうい]を読[よ]んでから、レポートを書[か]いて来週[らいしゅう]出[だ]す。",
            "Right: read the notes posted tonight, then write the report and hand it in next week as planned.",
          ),
          no("授業[じゅぎょう]が休[やす]みになるので、レポートの提出[ていしゅつ]も一週間[いっしゅうかん]遅[おそ]くなる。", "The deadline does not move: 予定どおり means as planned."),
        ],
        ["予定どおり、来週の授業の始めに出してください", "必ず読んでから書いてください"],
        "The class is cancelled, but the report is still due next week (予定どおり), and students must read the notes on the website before writing it.",
      ),
    ],
    glossary: [
      gloss("経済学", "けいざいがく", "economics"),
      gloss("入門", "にゅうもん", "introduction (to a subject)"),
      gloss("休講", "きゅうこう", "class cancelled"),
      gloss("出張", "しゅっちょう", "business trip"),
      gloss("ただし", "ただし", "however; but (adding a condition)"),
      gloss("提出", "ていしゅつ", "handing in; submission"),
    ],
  }),

  passage({
    slug: "n3-short-04-phone-message",
    level: "N3",
    format: "short",
    mock: 1,
    title: "A phone message",
    titleJa: "伝言[でんごん]メモ",
    purpose: "Read a message left on a desk and decide what Tanaka-san should do.",
    genre: "memo",
    segments: [
      heading("伝言[でんごん]メモ", "Phone message"),
      para("田中[たなか]さんへ", "To Tanaka-san"),
      para(
        "午後[ごご]2時[じ]ごろ、さくら商事[しょうじ]の木村[きむら]様[さま]からお電話[でんわ]がありました。明日[あした]の打[う]ち合[あ]わせを、10時[じ]から11時[じ]に変[か]えてほしいそうです。11時[じ]で大丈夫[だいじょうぶ]なら、メールで返事[へんじ]をしてほしいとのことでした。もし11時[じ]が無理[むり]なら、今日[きょう]の5時[じ]までに木村[きむら]様[さま]にお電話[でんわ]をください。",
        "Around 2 p.m. there was a call from Kimura-sama of Sakura Trading. They would like to move tomorrow's meeting from 10:00 to 11:00. If 11:00 is fine, they asked you to reply by email. If 11:00 is not possible, please phone Kimura-sama by 5 o'clock today.",
      ),
      para("鈴木[すずき]", "Suzuki"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "田中[たなか]さんは、明日[あした]の11時[じ]に打[う]ち合[あ]わせができる場合[ばあい]、どうすればいいか。",
        [
          yes("木村[きむら]様[さま]にメールで返事[へんじ]をする。", "Right: if 11:00 is fine, Kimura-sama wants a reply by email."),
          no("今日[きょう]の5時[じ]までに、木村[きむら]様[さま]に電話[でんわ]をする。", "Phoning by 5 is only for when 11:00 is not possible."),
          no("鈴木[すずき]さんに、返事[へんじ]をしてくれるようにたのむ。", "Suzuki only took the message; nothing says Suzuki will reply."),
          no("明日[あした]の10時[じ]に、さくら商事[しょうじ]へ行[い]く。", "The meeting is being moved from 10:00 to 11:00."),
        ],
        ["11時で大丈夫なら、メールで返事をしてほしいとのことでした"],
        "The message gives two cases: if 11:00 is fine, reply by email; if not, phone by 5 today.",
      ),
    ],
    glossary: [
      gloss("伝言", "でんごん", "message (left for someone)"),
      gloss("商事", "しょうじ", "trading company (in company names)"),
      gloss("打ち合わせ", "うちあわせ", "(business) meeting"),
    ],
  }),

  passage({
    slug: "n3-short-05-paper-books",
    level: "N3",
    format: "short",
    mock: 2,
    title: "Paper books",
    titleJa: "紙[かみ]の本[ほん]",
    purpose: "Read a short essay and find out which books the writer still buys on paper, and why.",
    genre: "essay",
    segments: [
      para(
        "最近[さいきん]は、電子[でんし]書籍[しょせき]で本[ほん]を読[よ]む人[ひと]が増[ふ]えた。重[おも]い本[ほん]を何冊[なんさつ]も持[も]ち歩[ある]かなくてもいいし、夜[よる]、電気[でんき]をつけなくても読[よ]めるので、私[わたし]もよく使[つか]っている。しかし、本当[ほんとう]に大切[たいせつ]な本[ほん]だけは、紙[かみ]で買[か]うことにしている。紙[かみ]の本[ほん]は、ページをめくったときの音[おと]や、少[すこ]しずつ古[ふる]くなっていく様子[ようす]まで、思[おも]い出[で]といっしょに残[のこ]るからだ。",
        "These days more people read e-books. You don't have to carry several heavy books around, and you can read at night without turning on a light, so I use them a lot too. But the books that really matter to me, I make a point of buying on paper. With a paper book, even the sound of turning a page and the way it slowly ages stay with you, along with your memories.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("電子[でんし]書籍[しょせき]は不便[ふべん]なので、使[つか]わないほうがいい。", "The writer uses e-books often and lists their advantages."),
          no("本[ほん]は、暗[くら]いところでも読[よ]める電子[でんし]書籍[しょせき]で読[よ]むべきだ。", "Reading in the dark is one advantage, but the writer does not say all books should be e-books."),
          no("紙[かみ]の本[ほん]は重[おも]いので、何冊[なんさつ]も買[か]わないほうがいい。", "Weight is a reason e-books are handy, not advice against buying paper books."),
          yes("大切[たいせつ]な本[ほん]は、思[おも]い出[で]が残[のこ]る紙[かみ]の本[ほん]で持[も]ちたい。", "Right: important books are bought on paper because the book itself keeps memories."),
        ],
        ["本当に大切な本だけは、紙で買うことにしている", "思い出といっしょに残るからだ"],
        "After しかし the writer gives their own practice and the reason: important books on paper, because they keep memories.",
      ),
    ],
    glossary: [gloss("筆者", "ひっしゃ", "the writer (of this text)"), gloss("電子書籍", "でんししょせき", "e-book")],
  }),

  passage({
    slug: "n3-short-06-point-card",
    level: "N3",
    format: "short",
    mock: 2,
    title: "The new point card",
    titleJa: "ポイントカードが新[あたら]しくなります",
    purpose: "Read a café notice and find out what to do with points on the old card.",
    genre: "notice",
    segments: [
      heading("ポイントカードが新[あたら]しくなります", "Our point card is changing"),
      para(
        "いつもカフェ・ミドリをご利用[りよう]いただき、ありがとうございます。12月[がつ]から、ポイントカードがスマートフォンのアプリに変[か]わります。今[いま]お持[も]ちの紙[かみ]のカードのポイントは、11月[がつ]30日[にち]までにお店[みせ]でアプリに移[うつ]すことができます。12月[がつ]からは紙[かみ]のカードは使[つか]えなくなりますので、ご注意[ちゅうい]ください。また、アプリを入[い]れた方[かた]には、コーヒー1杯[ぱい]の無料[むりょう]券[けん]をさしあげます。",
        "Thank you for always choosing Café Midori. From December the point card becomes a smartphone app. The points on your current paper card can be moved to the app in the shop until 30 November. Please note that paper cards cannot be used from December. Customers who install the app will receive a voucher for one free coffee.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このお知[し]らせの内容[ないよう]と合[あ]うものはどれか。",
        [
          no("紙[かみ]のカードのポイントは、12月[がつ]からアプリに移[うつ]せる。", "Points can be moved only until 30 November; from December the paper card stops working."),
          yes("11月[がつ]中[ちゅう]なら、お店[みせ]で紙[かみ]のカードのポイントをアプリに移[うつ]せる。", "Right: points move to the app in the shop until 30 November."),
          no("12月[がつ]からも、紙[かみ]のカードとアプリの両方[りょうほう]が使[つか]える。", "The notice says paper cards cannot be used from December."),
          no("アプリを入[い]れると、コーヒーのポイントが毎回[まいかい]2倍[ばい]になる。", "Installing the app gives one free-coffee voucher, not double points."),
        ],
        ["11月30日までにお店でアプリに移すことができます"],
        "The deadline for moving points is 30 November, in the shop; after that the paper card no longer works.",
      ),
    ],
    glossary: [gloss("無料券", "むりょうけん", "voucher for something free")],
  }),

  passage({
    slug: "n3-short-07-walking-to-work",
    level: "N3",
    format: "short",
    mock: 2,
    title: "Walking to work",
    titleJa: "歩[ある]いて会社[かいしゃ]へ",
    purpose: "Read a short essay and find out why the writer started walking to work.",
    genre: "essay",
    segments: [
      para(
        "去年[きょねん]の春[はる]から、会社[かいしゃ]まで歩[ある]いて通[かよ]っている。家[いえ]から会社[かいしゃ]までは40分[ぷん]ぐらいかかるので、最初[さいしょ]はバスがあるのに歩[ある]くなんて時間[じかん]がもったいないと思[おも]っていた。始[はじ]めたきっかけは、健康[けんこう]診断[しんだん]で医者[いしゃ]に「もう少[すこ]し体[からだ]を動[うご]かしてください」と言[い]われたことだ。今[いま]では、季節[きせつ]の変化[へんか]を感[かん]じながら歩[ある]く時間[じかん]が、一日[いちにち]で一番[いちばん]好[す]きな時間[じかん]になった。",
        "Since last spring I have been walking to work. It takes about forty minutes from home to the office, so at first I thought walking was a waste of time when there was a bus. What started it was a health check-up, when the doctor told me, \"Please move your body a bit more.\" Now the time I spend walking and feeling the seasons change has become my favourite part of the day.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]が歩[ある]いて会社[かいしゃ]に通[かよ]い始[はじ]めたのはなぜか。",
        [
          no("バスに乗[の]るのはお金[かね]がもったいないと思[おも]ったから", "The writer thought walking wasted time — and money is never mentioned."),
          no("季節[きせつ]の変化[へんか]を感[かん]じたかったから", "Enjoying the seasons came later; it is not why the writer started."),
          yes("医者[いしゃ]に体[からだ]を動[うご]かすように言[い]われたから", "Right: the きっかけ was the doctor's advice at a health check-up."),
          no("会社[かいしゃ]まで40分[ぷん]しかかからないから", "The 40 minutes made the writer hesitate, not start."),
        ],
        ["始めたきっかけは、健康診断で医者に「もう少し体を動かしてください」と言われたことだ"],
        "きっかけ means what started it: the doctor's advice to move more.",
      ),
    ],
    glossary: [
      gloss("筆者", "ひっしゃ", "the writer (of this text)"),
      gloss("健康診断", "けんこうしんだん", "health check-up"),
      gloss("きっかけ", "きっかけ", "what started something; the trigger"),
    ],
  }),

  passage({
    slug: "n3-short-08-self-checkout",
    level: "N3",
    format: "short",
    mock: 2,
    title: "The library's new machine",
    titleJa: "自動[じどう]貸出機[かしだしき]を使[つか]ってみませんか",
    purpose: "Read a library notice and find out how the new self-checkout machine works.",
    genre: "notice",
    segments: [
      heading("自動[じどう]貸出機[かしだしき]を使[つか]ってみませんか", "Why not try the self-checkout machine?"),
      para(
        "4月[がつ]から、図書館[としょかん]の入口[いりぐち]の近[ちか]くに自動[じどう]貸出機[かしだしき]を置[お]きました。カウンターに並[なら]ばなくても、自分[じぶん]で本[ほん]を借[か]りることができます。使[つか]うときは、図書館[としょかん]のカードと借[か]りたい本[ほん]を機械[きかい]の上[うえ]に置[お]いてください。一度[いちど]に5冊[さつ]まで借[か]りられます。ただし、雑誌[ざっし]の最新号[さいしんごう]と地域[ちいき]の資料[しりょう]は、これまでどおりカウンターでお申[もう]し込[こ]みください。",
        "Since April there has been a self-checkout machine near the library entrance. You can borrow books yourself without queuing at the counter. To use it, place your library card and the books you want to borrow on the machine. You can borrow up to five books at a time. However, please ask at the counter as before for the latest issues of magazines and local-history materials.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "自動[じどう]貸出機[かしだしき]について、正[ただ]しいものはどれか。",
        [
          yes("一度[いちど]に借[か]りられるのは5冊[さつ]までだ。", "Right: the notice says up to five books at a time."),
          no("図書館[としょかん]のカードがなくても、本[ほん]を借[か]りられる。", "You place your library card on the machine, so you need it."),
          no("雑誌[ざっし]の最新号[さいしんごう]も、この機械[きかい]で借[か]りられる。", "The latest magazine issues are still borrowed at the counter."),
          no("使[つか]う前[まえ]に、カウンターに並[なら]ばなければならない。", "The point of the machine is that you don't queue at the counter."),
        ],
        ["一度に5冊まで借りられます"],
        "The notice states the limit directly: five books at a time.",
      ),
    ],
    glossary: [
      gloss("自動貸出機", "じどうかしだしき", "self-checkout machine (library)"),
      gloss("最新号", "さいしんごう", "latest issue"),
      gloss("資料", "しりょう", "materials; documents"),
      gloss("ただし", "ただし", "however; but (adding a condition)"),
    ],
  }),

  passage({
    slug: "n3-short-09-barbecue",
    level: "N3",
    format: "short",
    mock: 3,
    title: "Saturday's barbecue",
    titleJa: "土曜日[どようび]のバーベキュー",
    purpose: "Read an email between friends and find out what each person should bring.",
    genre: "email",
    segments: [
      heading("土曜日[どようび]のバーベキュー", "Saturday's barbecue"),
      para(
        "みんな、土曜日[どようび]のバーベキューのことで連絡[れんらく]です。天気[てんき]予報[よほう]によると、土曜日[どようび]は午後[ごご]から雨[あめ]になるそうなので、始[はじ]める時間[じかん]を11時[じ]から10時[じ]に変[か]えます。集[あつ]まる場所[ばしょ]は同[おな]じで、駅[えき]の北口[きたぐち]です。それから、肉[にく]と野菜[やさい]は私[わたし]が買[か]っておくので、飲[の]み物[もの]だけ各自[かくじ]で持[も]ってきてください。もし雨[あめ]が早[はや]く降[ふ]り出[だ]したら、うちで続[つづ]きをしましょう。",
        "Everyone, a message about Saturday's barbecue. The forecast says it will rain from the afternoon, so I'm moving the start from 11 to 10. We'll meet at the same place, the north exit of the station. Also, I'll buy the meat and vegetables, so just bring your own drinks. If the rain starts early, let's carry on at my place.",
      ),
      para("まゆみ", "Mayumi"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このメールを読[よ]んだ人[ひと]は、土曜日[どようび]に何[なに]を持[も]っていけばいいか。",
        [
          no("肉[にく]と野菜[やさい]", "Mayumi is buying the meat and vegetables herself."),
          yes("自分[じぶん]の飲[の]み物[もの]", "Right: 飲み物だけ各自で — everyone brings just their own drinks."),
          no("雨[あめ]の日[ひ]に使[つか]うかさ", "Umbrellas are never mentioned; if it rains they move to Mayumi's home."),
          no("何[なに]も持[も]っていかなくていい", "Each person is asked to bring drinks."),
        ],
        ["飲み物だけ各自で持ってきてください"],
        "Mayumi buys the food; each person brings only their own drink (各自 = each person).",
      ),
    ],
    glossary: [gloss("各自", "かくじ", "each person; individually")],
  }),

  passage({
    slug: "n3-short-10-thank-you",
    level: "N3",
    format: "short",
    mock: 3,
    title: "Saying thank you",
    titleJa: "「ありがとう」という言葉[ことば]",
    purpose: "Read a short essay and identify the writer's main point about saying thank you.",
    genre: "essay",
    segments: [
      para(
        "「ありがとう」という言葉[ことば]は、言[い]う人[ひと]も言[い]われる人[ひと]も気持[きも]ちがよくなる不思議[ふしぎ]な言葉[ことば]だ。それなのに、家族[かぞく]や親[した]しい友人[ゆうじん]には、なかなか言[い]えないものである。毎日[まいにち]ご飯[はん]を作[つく]ってもらったり、話[はなし]を聞[き]いてもらったりするのが、当[あ]たり前[まえ]になってしまうからだろう。しかし、近[ちか]くにいる人[ひと]にこそ、感謝[かんしゃ]の気持[きも]ちを言葉[ことば]にして伝[つた]えるべきだと思[おも]う。",
        "\"Thank you\" is a strange word that makes both the speaker and the listener feel good. And yet it is hard to say to our family and close friends. Probably because having meals cooked for us every day, or having someone listen to us, comes to feel like something we can take for granted. But I think it is precisely the people close to us that we should tell, in words, how grateful we are.",
      ),
    ],
    questions: [
      q(
        "q1",
        "gist",
        "この文章[ぶんしょう]で筆者[ひっしゃ]が一番[いちばん]言[い]いたいことは何[なに]か。",
        [
          no("「ありがとう」は、知[し]らない人[ひと]に言[い]うほうが難[むずか]しい。", "The essay says the opposite: it is hard to say to people close to us."),
          no("家族[かぞく]にご飯[はん]を作[つく]ってもらうのは、当[あ]たり前[まえ]のことだ。", "The writer explains why it feels taken for granted — and argues against that."),
          yes("家族[かぞく]や友人[ゆうじん]のような身近[みぢか]な人[ひと]にこそ、感謝[かんしゃ]を伝[つた]えるべきだ。", "Right: the last sentence — tell the people close to you that you are grateful."),
          no("「ありがとう」と言[い]われると、だれでも不思議[ふしぎ]な気持[きも]ちになる。", "不思議 describes the word itself, and it is not the main point."),
        ],
        ["近くにいる人にこそ、感謝の気持ちを言葉にして伝えるべきだと思う"],
        "The essay builds to its final sentence with しかし…べきだと思う: thank the people closest to you.",
      ),
    ],
    glossary: [
      gloss("筆者", "ひっしゃ", "the writer (of this text)"),
      gloss("感謝", "かんしゃ", "gratitude; thanks"),
      gloss("身近", "みぢか", "close to you; familiar"),
    ],
  }),

  passage({
    slug: "n3-short-11-breakfast-room",
    level: "N3",
    format: "short",
    mock: 3,
    title: "Tomorrow's breakfast",
    titleJa: "ご朝食[ちょうしょく]について",
    purpose: "Read a hotel notice and find out how to get breakfast in your room.",
    genre: "notice",
    segments: [
      heading("ご朝食[ちょうしょく]について", "About breakfast"),
      para("お客様[きゃくさま]へ", "Dear guests"),
      para(
        "明日[あした]の朝[あさ]は、1階[かい]のレストランで団体[だんたい]のお客様[きゃくさま]がお食事[しょくじ]をなさるため、ほかのお客様[きゃくさま]の朝食[ちょうしょく]は2階[かい]の会議室[かいぎしつ]でご用意[ようい]いたします。時間[じかん]はいつもどおり6時半[じはん]から9時[じ]までです。お部屋[へや]で朝食[ちょうしょく]をとりたい方[かた]は、今夜[こんや]10時[じ]までにフロントにお電話[でんわ]ください。ご迷惑[めいわく]をおかけしますが、よろしくお願[ねが]いいたします。",
        "Tomorrow morning a group will be dining in the ground-floor restaurant, so breakfast for other guests will be served in the meeting room on the second floor. The time is the usual 6:30 to 9:00. Guests who would like breakfast in their room, please call the front desk by 10 tonight. We apologise for the inconvenience.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "明日[あした]、部屋[へや]で朝食[ちょうしょく]をとりたい人[ひと]は、どうすればいいか。",
        [
          no("明日[あした]の6時半[じはん]までに、2階[かい]の会議室[かいぎしつ]に行[い]く。", "The second-floor room is where breakfast is served, not how to order it to your room."),
          no("明日[あした]の朝[あさ]、1階[かい]のレストランで頼[たの]む。", "The restaurant is used by a group tomorrow morning."),
          no("明日[あした]の9時[じ]までに、フロントへ行[い]って頼[たの]む。", "Room breakfast must be requested tonight, by phone."),
          yes("今夜[こんや]10時[じ]までに、フロントに電話[でんわ]する。", "Right: call the front desk by 10 tonight."),
        ],
        ["今夜10時までにフロントにお電話ください"],
        "The notice gives one way to get breakfast in your room: phone the front desk by 10 tonight.",
      ),
    ],
    glossary: [
      gloss("団体", "だんたい", "group; party (of people)"),
      gloss("迷惑", "めいわく", "trouble; inconvenience"),
      gloss("おかけします", "おかけします", "(humble) to cause — ご迷惑をおかけします: we apologise for the trouble"),
    ],
  }),

  passage({
    slug: "n3-short-12-chores",
    level: "N3",
    format: "short",
    mock: 3,
    title: "Letting children help",
    titleJa: "子[こ]どもの手伝[てつだ]い",
    purpose: "Read a short essay and find out the writer's view on children doing housework.",
    genre: "essay",
    segments: [
      para(
        "子[こ]どもに家[いえ]の手伝[てつだ]いをさせると、かえって時間[じかん]がかかる。皿[さら]を洗[あら]わせれば水[みず]を出[だ]しっぱなしにするし、洗濯物[せんたくもの]をたたませれば形[かたち]がばらばらだ。自分[じぶん]でやったほうが早[はや]いと思[おも]う親[おや]は多[おお]いだろう。しかし、私[わたし]は時間[じかん]がかかっても子[こ]どもに任[まか]せるようにしている。失敗[しっぱい]しながら覚[おぼ]えたことは、大人[おとな]になってからきっと役[やく]に立[た]つと思[おも]うからだ。",
        "When you have children help with the housework, it actually takes longer. If you let them wash the dishes they leave the tap running; if you let them fold the laundry the shapes are all over the place. Many parents probably think it is faster to do it themselves. But I leave it to my children even when it takes time, because I believe what they learn through their mistakes will surely help them when they are grown up.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("時間[じかん]がかかるので、家[いえ]の仕事[しごと]は親[おや]がしたほうがいい。", "That is what many parents think; the writer disagrees (しかし)."),
          yes("失敗[しっぱい]しても、子[こ]どもに家[いえ]の仕事[しごと]をさせたほうがいい。", "Right: the writer lets children do it, because learning from mistakes helps later."),
          no("子[こ]どもは、皿洗[さらあら]いより洗濯物[せんたくもの]をたたむほうが上手[じょうず]だ。", "Both chores are examples of things done badly; neither is said to be done better."),
          no("子[こ]どもに手伝[てつだ]いをさせるのは、大人[おとな]になってからでいい。", "The writer has children help now; adulthood is when it will pay off."),
        ],
        ["私は時間がかかっても子どもに任せるようにしている"],
        "After しかし the writer states their own practice — let children do it — and the reason.",
      ),
    ],
    glossary: [
      gloss("筆者", "ひっしゃ", "the writer (of this text)"),
      gloss("洗濯物", "せんたくもの", "laundry"),
      gloss("任せる", "まかせる", "to leave (a task) to someone"),
      gloss("かえって", "かえって", "on the contrary; rather (the opposite of what you expect)"),
      gloss("たたむ", "たたむ", "to fold"),
    ],
  }),

  passage({
    slug: "n3-short-13-missed-delivery",
    level: "N3",
    format: "short",
    mock: 4,
    title: "A missed delivery",
    titleJa: "ご不在[ふざい]連絡票[れんらくひょう]",
    purpose: "Read a missed-delivery slip and decide how to get the parcel delivered today.",
    genre: "form",
    segments: [
      heading("ご不在[ふざい]連絡票[れんらくひょう]", "Sorry we missed you"),
      para("山本[やまもと]様[さま]", "To Yamamoto-sama"),
      para(
        "本日[ほんじつ]、お荷物[にもつ]を配達[はいたつ]しに来[き]ましたが、お留守[るす]でしたので持[も]ち帰[かえ]りました。もう一度[いちど]配達[はいたつ]をご希望[きぼう]の場合[ばあい]は、下[した]の番号[ばんごう]にお電話[でんわ]いただくか、ホームページからお申[もう]し込[こ]みください。午後[ごご]6時[じ]までにお申[もう]し込[こ]みいただければ、今日[きょう]のうちに配達[はいたつ]できます。また、営業所[えいぎょうしょ]で受[う]け取[と]る場合[ばあい]は、この紙[かみ]と身分[みぶん]証明書[しょうめいしょ]をお持[も]ちください。",
        "We came to deliver your parcel today, but nobody was home, so we took it back. If you would like it delivered again, please call the number below or apply on our website. If you apply by 6 p.m., we can deliver it today. If you collect it at our office, please bring this slip and proof of identity.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "今日[きょう]のうちに家[いえ]で荷物[にもつ]を受[う]け取[と]りたい場合[ばあい]、どうすればいいか。",
        [
          yes("午後[ごご]6時[じ]までに、電話[でんわ]かホームページで配達[はいたつ]を頼[たの]む。", "Right: apply by 6 p.m. by phone or online and it comes today."),
          no("身分[みぶん]証明書[しょうめいしょ]だけ持[も]って、営業所[えいぎょうしょ]へ取[と]りに行[い]く。", "Collecting needs this slip too — and the question asks about receiving it at home."),
          no("午後[ごご]6時[じ]を過[す]ぎてから、営業所[えいぎょうしょ]に電話[でんわ]する。", "After 6 p.m. it can no longer come today."),
          no("この紙[かみ]をポストに入[い]れて、もう一度[いちど]配達[はいたつ]を頼[たの]む。", "The slip lists phone and website; posting the slip is not mentioned."),
        ],
        ["午後6時までにお申し込みいただければ、今日のうちに配達できます"],
        "Same-day redelivery to your home needs a request by phone or website before 6 p.m.",
      ),
    ],
    glossary: [
      gloss("不在", "ふざい", "absence; not at home"),
      gloss("連絡票", "れんらくひょう", "notice slip"),
      gloss("配達", "はいたつ", "delivery"),
      gloss("営業所", "えいぎょうしょ", "branch office"),
      gloss("身分証明書", "みぶんしょうめいしょ", "proof of identity; ID"),
    ],
  }),

  passage({
    slug: "n3-short-14-new-year-cards",
    level: "N3",
    format: "short",
    mock: 4,
    title: "Handwritten New Year cards",
    titleJa: "手書[てが]きの年賀状[ねんがじょう]",
    purpose: "Read a short essay and find out why the writer thinks taking time over something can matter.",
    genre: "essay",
    segments: [
      para(
        "今年[ことし]、久[ひさ]しぶりに手書[てが]きで年賀状[ねんがじょう]を書[か]いた。パソコンで作[つく]ればきれいに早[はや]くできるが、一枚[いちまい]一枚[いちまい]、相手[あいて]の顔[かお]を思[おも]い浮[う]かべながら書[か]くと、短[みじか]い言葉[ことば]にも気持[きも]ちがこもる気[き]がした。返事[へんじ]をくれた友人[ゆうじん]の中[なか]には、「字[じ]を見[み]て、昔[むかし]のことを思[おも]い出[だ]した」と書[か]いてくれた人[ひと]もいた。便利[べんり]な方法[ほうほう]が増[ふ]えた今[いま]だからこそ、手間[てま]をかけることに意味[いみ]があるのだろう。",
        "This year, for the first time in ages, I wrote my New Year cards by hand. Making them on a computer is neat and quick, but writing them one by one while picturing each person's face, I felt that even short words carried feeling. Among the friends who replied, one wrote, \"Seeing your handwriting reminded me of the old days.\" Perhaps it is precisely now, when there are so many convenient ways, that taking trouble over something means more.",
      ),
    ],
    questions: [
      q(
        "q1",
        "gist",
        "筆者[ひっしゃ]がこの文章[ぶんしょう]で一番[いちばん]言[い]いたいことは何[なに]か。",
        [
          no("年賀状[ねんがじょう]は、パソコンで作[つく]ったほうがきれいでいい。", "The writer grants that computers are neater, but chose handwriting."),
          yes("便利[べんり]な時代[じだい]だからこそ、時間[じかん]をかけて手[て]で書[か]くことに価値[かち]がある。", "Right: the closing sentence — now that things are convenient, taking trouble means more."),
          no("年賀状[ねんがじょう]の返事[へんじ]は、必[かなら]ず手書[てが]きで出[だ]さなければならない。", "The friend's reply is an example; no rule about replies is given."),
          no("昔[むかし]の友人[ゆうじん]には、毎年[まいとし]年賀状[ねんがじょう]を出[だ]すべきだ。", "Old friends are mentioned only in one friend's reply."),
        ],
        ["便利な方法が増えた今だからこそ、手間をかけることに意味があるのだろう"],
        "The essay ends with its point: in a convenient age, effort itself has meaning (だからこそ).",
      ),
    ],
    glossary: [
      gloss("筆者", "ひっしゃ", "the writer (of this text)"),
      gloss("年賀状", "ねんがじょう", "New Year's card"),
      gloss("思い浮かべる", "おもいうかべる", "to picture (in your mind)"),
      gloss("こもる", "こもる", "to be filled with (feeling)"),
      gloss("手間", "てま", "time and trouble; effort"),
    ],
  }),

  passage({
    slug: "n3-short-15-tennis-club",
    level: "N3",
    format: "short",
    mock: 4,
    title: "Tennis club members wanted",
    titleJa: "テニスサークル　メンバー募集[ぼしゅう]",
    purpose: "Read a club notice and find out what a newcomer has to do to visit.",
    genre: "notice",
    segments: [
      heading("テニスサークル　メンバー募集[ぼしゅう]", "Tennis club: new members wanted"),
      para(
        "毎週[まいしゅう]土曜日[どようび]の朝[あさ]、市民[しみん]公園[こうえん]のコートでテニスをしています。初心者[しょしんしゃ]も大歓迎[だいかんげい]です。ラケットを持[も]っていない人[ひと]には貸[か]しますので、運動[うんどう]できる服[ふく]と靴[くつ]だけ用意[ようい]してください。参加費[さんかひ]は1回[かい]500円[えん]で、コートを借[か]りるのに使[つか]います。まずは見学[けんがく]だけでもかまいません。見学[けんがく]したい人[ひと]は、前[まえ]の日[ひ]までに代表[だいひょう]の佐藤[さとう]にメールをください。",
        "We play tennis every Saturday morning on the courts in the city park. Beginners are very welcome. We lend rackets to anyone without one, so just bring clothes and shoes you can move in. The fee is 500 yen per session, which pays for the court. You are welcome just to come and watch first. If you'd like to watch, email our leader, Sato, by the day before.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "このサークルについて、正[ただ]しいものはどれか。",
        [
          no("ラケットを持[も]っていない人[ひと]は参加[さんか]できない。", "Rackets are lent to anyone who doesn't have one."),
          no("テニスをしたことがある人[ひと]しか入[はい]ることができない。", "Beginners are very welcome (初心者も大歓迎)."),
          no("参加費[さんかひ]は、コートで使[つか]う飲[の]み物[もの]のために使[つか]われる。", "The 500 yen pays for renting the court."),
          yes("見学[けんがく]したい人[ひと]は、前[まえ]の日[ひ]までにメールで連絡[れんらく]する。", "Right: email Sato by the day before if you want to watch."),
        ],
        ["見学したい人は、前の日までに代表の佐藤にメールをください"],
        "The notice tells visitors exactly what to do: email Sato by the day before.",
      ),
    ],
    glossary: [
      gloss("募集", "ぼしゅう", "recruiting; wanted"),
      gloss("初心者", "しょしんしゃ", "beginner"),
      gloss("大歓迎", "だいかんげい", "very welcome"),
      gloss("見学", "けんがく", "watching (to see what it is like)"),
      gloss("代表", "だいひょう", "representative; leader"),
    ],
  }),

  passage({
    slug: "n3-short-16-phone-in-bed",
    level: "N3",
    format: "short",
    mock: 4,
    title: "No phone in bed",
    titleJa: "寝[ね]る前[まえ]のスマートフォン",
    purpose: "Read a short essay and find out why the writer used to go to sleep so late.",
    genre: "essay",
    segments: [
      para(
        "寝[ね]る前[まえ]にスマートフォンを見[み]るのをやめてから、1か月[げつ]がたった。以前[いぜん]は、布団[ふとん]に入[はい]ってからも動画[どうが]を見[み]たり、友達[ともだち]のメッセージに返事[へんじ]をしたりしていた。そのせいで、気[き]がつくと午前[ごぜん]2時[じ]になっていることも多[おお]かった。今[いま]は、スマートフォンを寝室[しんしつ]の外[そと]に置[お]いて寝[ね]ている。すると、すぐに眠[ねむ]れるようになり、朝[あさ]もすっきり起[お]きられるようになった。",
        "It has been a month since I stopped looking at my smartphone before bed. Before, even after getting into bed I would watch videos and reply to my friends' messages. Because of that, I often found it was suddenly two in the morning. Now I leave the phone outside the bedroom when I sleep. Since then I fall asleep straight away and wake up feeling refreshed.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]が以前[いぜん]、夜[よる]遅[おそ]くまで寝[ね]なかったのはなぜか。",
        [
          yes("布団[ふとん]に入[はい]ってからもスマートフォンを使[つか]っていたから", "Right: そのせいで points back to watching videos and replying in bed."),
          no("夜[よる]遅[おそ]くに友達[ともだち]から電話[でんわ]がかかってきたから", "The writer replied to messages; no phone calls are mentioned."),
          no("寝室[しんしつ]の外[そと]にスマートフォンを置[お]いていたから", "Leaving the phone outside is the new habit that fixed the problem."),
          no("朝[あさ]早[はや]く起[お]きなければならなかったから", "Getting up is not given as a reason for staying up."),
        ],
        ["布団に入ってからも動画を見たり、友達のメッセージに返事をしたりしていた", "そのせいで"],
        "そのせいで (because of that) links the late nights to using the phone in bed.",
      ),
    ],
    glossary: [
      gloss("筆者", "ひっしゃ", "the writer (of this text)"),
      gloss("動画", "どうが", "video (online)"),
      gloss("寝室", "しんしつ", "bedroom"),
    ],
  }),
];
