/**
 * N1 内容理解（短文） — about 200字 (accepted 160–240), one question each.
 * Four per mock section. Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N1_SHORT = [
  passage({
    slug: "n1-short-01-shared-quiet",
    level: "N1",
    format: "short",
    mock: 1,
    title: "Shared quiet",
    titleJa: "静[しず]けさを分[わ]け合[あ]う",
    purpose: "Read a short essay about quiet in public places and find out what the writer thinks quiet depends on.",
    genre: "essay",
    segments: [
      para(
        "電車[でんしゃ]の中[なか]で大声[おおごえ]で話[はな]す人[ひと]を見[み]かけると、つい眉[まゆ]をひそめてしまう。だが、考[かんが]えてみれば、静[しず]けさは誰[だれ]かが一人[ひとり]で作[つく]り出[だ]せるものではない。乗客[じょうきゃく]の一人一人[ひとりひとり]が少[すこ]しずつ声[こえ]を抑[おさ]え、音[おと]の漏[も]れに気[き]を配[くば]って、ようやく成[な]り立[た]っている。言[い]い換[か]えれば、公共[こうきょう]の場[ば]の静[しず]けさとは、見知[みし]らぬ者[もの]同士[どうし]が無言[むごん]のうちに交[か]わしている約束[やくそく]のようなものだ。規則[きそく]で縛[しば]るより、その約束[やくそく]を守[まも]る心地[ここち]よさを互[たが]いに感[かん]じられるかどうかが、静[しず]けさを保[たも]つ鍵[かぎ]なのではないか。",
        "When I see someone talking loudly on a train, I can't help frowning. But on reflection, quiet is not something any one person can create alone. It holds only because each passenger keeps their voice down a little and takes care that no sound leaks out. In other words, quiet in a public place is like a promise silently exchanged between strangers. Rather than binding people with rules, the key to keeping quiet may be whether we can each feel the pleasure of keeping that promise.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          yes("公共[こうきょう]の場[ば]の静[しず]けさは、人々[ひとびと]が互[たが]いに気[き]を配[くば]ることで保[たも]たれている。", "Right: quiet holds because each person restrains themselves — an unspoken promise among strangers."),
          no("公共[こうきょう]の場[ば]の静[しず]けさは、規則[きそく]によって厳[きび]しく守[まも]られるべきだ。", "The writer prefers shared pleasure in the promise to binding rules."),
          no("大声[おおごえ]で話[はな]す人[ひと]がいなくなれば、静[しず]けさは自然[しぜん]に生[う]まれる。", "Quiet needs everyone's effort, not just the absence of loud talkers."),
          no("電車[でんしゃ]の中[なか]では、他人[たにん]の声[こえ]を気[き]にしないことが大切[たいせつ]だ。", "The essay is about caring how one's own sound affects others."),
        ],
        ["乗客の一人一人が少しずつ声を抑え、音の漏れに気を配って、ようやく成り立っている"],
        "The writer calls quiet a silent promise among strangers, kept by each person's small efforts.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-02-meeting-minutes",
    level: "N1",
    format: "short",
    mock: 1,
    title: "New rules for minutes",
    titleJa: "議事[ぎじ]録[ろく]作成[さくせい]についてのお願[ねが]い",
    purpose: "Read an internal notice and find out what the new rules for meeting minutes require.",
    genre: "notice",
    segments: [
      para("各[かく]部署[ぶしょ]の皆様[みなさま]", "To all departments"),
      para(
        "会議[かいぎ]の効率[こうりつ]化[か]の一環[いっかん]として、来月[らいげつ]より議事[ぎじ]録[ろく]の作成[さくせい]方法[ほうほう]を改[あらた]めます。これまでのように発言[はつげん]を逐一[ちくいち]記録[きろく]する必要[ひつよう]はなく、決定[けってい]事項[じこう]、担当[たんとう]者[しゃ]、期限[きげん]の三[さん]点[てん]を中心[ちゅうしん]に簡潔[かんけつ]にまとめてください。作成[さくせい]した議事[ぎじ]録[ろく]は、会議[かいぎ]終了[しゅうりょう]後[ご]2営業[えいぎょう]日[び]以内[いない]に共有[きょうゆう]フォルダに保存[ほぞん]し、参加[さんか]者[しゃ]全員[ぜんいん]に通知[つうち]することとします。なお、取引[とりひき]先[さき]が同席[どうせき]した会議[かいぎ]については、社外秘[しゃがいひ]の情報[じょうほう]を含[ふく]む可能[かのう]性[せい]があるため、保存[ほぞん]前[まえ]に必[かなら]ず部長[ぶちょう]の確認[かくにん]を受[う]けてください。",
        "As part of making meetings more efficient, the way minutes are taken will change from next month. You no longer need to record every remark; instead, write a concise summary centred on three points: decisions, who is responsible, and deadlines. Minutes must be saved to the shared folder within two working days of the end of the meeting, and all participants notified. Note that for meetings attended by clients, the minutes may contain confidential information, so they must be checked by the department head before saving.",
      ),
      para("総務[そうむ]部[ぶ]", "General Affairs Department"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "取引[とりひき]先[さき]が同席[どうせき]した会議[かいぎ]の議事[ぎじ]録[ろく]について、正[ただ]しいものはどれか。",
        [
          no("発言[はつげん]を一[ひと]つ残[のこ]らず記録[きろく]し、部長[ぶちょう]に提出[ていしゅつ]する。", "Every remark no longer needs recording, for any meeting."),
          yes("要点[ようてん]をまとめ、部長[ぶちょう]の確認[かくにん]を受[う]けてから共有[きょうゆう]フォルダに保存[ほぞん]する。", "Right: the usual concise summary, plus the department head's check before saving."),
          no("社外秘[しゃがいひ]の情報[じょうほう]を含[ふく]むため、共有[きょうゆう]フォルダには保存[ほぞん]しない。", "They are saved — after the head's check."),
          no("2営業[えいぎょう]日[び]以内[いない]に、取引[とりひき]先[さき]にも通知[つうち]する。", "Only participants are notified, and clients are not mentioned as recipients."),
        ],
        ["決定事項、担当者、期限の三点を中心に簡潔にまとめてください", "保存前に必ず部長の確認を受けてください"],
        "Two rules apply: the new concise format for all minutes, and a check by the head before saving when clients attended.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-03-what-translation-adds",
    level: "N1",
    format: "short",
    mock: 1,
    title: "What translation adds",
    titleJa: "翻訳[ほんやく]が生[う]むもの",
    purpose: "Read a short essay about translation and find out what the writer means by its 'other side'.",
    genre: "essay",
    segments: [
      para(
        "翻訳[ほんやく]とは失[うしな]うことだ、とよく言[い]われる。原文[げんぶん]の響[ひび]きや言葉[ことば]遊[あそ]び、その言語[げんご]でしか成[な]り立[た]たない微妙[びみょう]なニュアンスは、どれほど巧[たく]みに訳[やく]しても完全[かんぜん]には移[うつ]せない。しかし、私[わたし]はこの見方[みかた]には裏[うら]の面[めん]もあると考[かんが]えている。訳者[やくしゃ]は、失[うしな]われるものを補[おぎな]おうとして、自分[じぶん]の言語[げんご]の中[なか]から新[あたら]しい表現[ひょうげん]を探[さが]し出[だ]す。その結果[けっか]、受[う]け手[て]の言語[げんご]に、それまで存在[そんざい]しなかった言[い]い回[まわ]しが生[う]まれることがある。翻訳[ほんやく]は、二[ふた]つの言語[げんご]のあいだで何[なに]かを失[うしな]いながら、同時[どうじ]に何[なに]かを付[つ]け加[くわ]えていく営[いとな]みなのである。",
        "Translation, it is often said, is loss. The sound of the original, its wordplay, the subtle nuances that only work in that language cannot be carried over completely, however skilfully translated. But I think this view has another side. To make up for what is lost, the translator searches their own language for new expressions. As a result, phrasings that did not exist before sometimes appear in the receiving language. Translation is an activity that, between two languages, adds something even as it loses something.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①裏[うら]の面[めん]」とあるが、どういうことか。",
        [
          no("翻訳[ほんやく]では、原文[げんぶん]の響[ひび]きは失[うしな]われないということ", "The writer accepts that the sound of the original is lost."),
          no("訳者[やくしゃ]は、原文[げんぶん]を自由[じゆう]に書[か]き換[か]えてよいということ", "The writer doesn't say translators may rewrite freely."),
          yes("翻訳[ほんやく]によって、訳[やく]す側[がわ]の言語[げんご]に新[あたら]しい表現[ひょうげん]が生[う]まれることもあるということ", "Right: compensating for losses, translators create new phrasings in their own language."),
          no("巧[たく]みな翻訳[ほんやく]なら、原文[げんぶん]のすべてを移[うつ]すことができるということ", "That contradicts the previous sentence."),
        ],
        ["受け手の言語に、それまで存在しなかった言い回しが生まれることがある"],
        "The other side of 'translation is loss' is that it also adds new expressions to the receiving language.",
        { quote: "裏の面", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-04-museum-photography",
    level: "N1",
    format: "short",
    mock: 1,
    title: "Photography in the museum",
    titleJa: "館内[かんない]での撮影[さつえい]について",
    purpose: "Read a museum notice and find out what visitors may and may not photograph.",
    genre: "notice",
    segments: [
      para("ご来館[らいかん]の皆様[みなさま]へ", "To all visitors"),
      para(
        "当館[とうかん]では、常設[じょうせつ]展示[てんじ]室[しつ]に限[かぎ]り、個人[こじん]で楽[たの]しむ目的[もくてき]での撮影[さつえい]を認[みと]めております。ただし、作品[さくひん]保護[ほご]の観点[かんてん]から、フラッシュや三脚[さんきゃく]の使用[しよう]はご遠慮[えんりょ]ください。また、特別[とくべつ]展[てん]の会場[かいじょう]では、著作[ちょさく]権[けん]の関係[かんけい]上[じょう]、撮影[さつえい]を一切[いっさい]禁止[きんし]しております。撮影[さつえい]した画像[がぞう]をインターネット上[じょう]に公開[こうかい]される際[さい]は、作品[さくひん]名[めい]と当館[とうかん]名[めい]を明記[めいき]していただくようお願[ねが]いいたします。なお、ほかのお客様[きゃくさま]が写[うつ]り込[こ]まないよう、十分[じゅうぶん]ご配慮[はいりょ]ください。",
        "In this museum, photography for personal enjoyment is permitted in the permanent galleries only. However, to protect the works, please refrain from using flash or tripods. In the special exhibition, photography is entirely prohibited for copyright reasons. If you post your photos online, please state the title of the work and the name of the museum. Also, please take care not to include other visitors in your pictures.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この案内[あんない]の内容[ないよう]と合[あ]うものはどれか。",
        [
          no("特別[とくべつ]展[てん]の会場[かいじょう]では、フラッシュを使[つか]わなければ撮影[さつえい]できる。", "Photography is entirely prohibited in the special exhibition."),
          no("常設[じょうせつ]展示[てんじ]室[しつ]では、三脚[さんきゃく]を使[つか]って撮影[さつえい]してもよい。", "Tripods are not allowed."),
          no("撮影[さつえい]した画像[がぞう]は、インターネットに公開[こうかい]してはいけない。", "Posting is allowed if the work and museum are named."),
          yes("常設[じょうせつ]展示[てんじ]室[しつ]の作品[さくひん]は、フラッシュを使[つか]わずに撮影[さつえい]できる。", "Right: personal photography in the permanent galleries, without flash or tripod."),
        ],
        ["常設展示室に限り、個人で楽しむ目的での撮影を認めております", "フラッシュや三脚の使用はご遠慮ください"],
        "Personal photos are allowed only in the permanent galleries, and flash and tripods are not.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-05-saying-i-dont-know",
    level: "N1",
    format: "short",
    mock: 2,
    title: "Experts who say 'I don't know'",
    titleJa: "「分[わ]からない」と言[い]える専門[せんもん]家[か]",
    purpose: "Read a short essay about experts and find out what the writer values in them.",
    genre: "essay",
    segments: [
      para(
        "専門[せんもん]家[か]に意見[いけん]を求[もと]めると、明快[めいかい]な答[こた]えが返[かえ]ってくることを私[わたし]たちは期待[きたい]しがちだ。だが、本当[ほんとう]に信頼[しんらい]できる専門[せんもん]家[か]ほど、「現時点[げんじてん]では分[わ]からない」と口[くち]にすることをためらわない。知識[ちしき]が深[ふか]まるほど、分[わ]かっていることと分[わ]かっていないことの境目[さかいめ]が、かえってはっきり見[み]えてくるからだろう。むしろ警戒[けいかい]すべきは、どんな問[と]いにも即座[そくざ]に断言[だんげん]してみせる人[ひと]のほうだ。確信[かくしん]に満[み]ちた語[かた]り口[くち]は聞[き]く者[もの]を安心[あんしん]させるが、それが必[かなら]ずしも知識[ちしき]の確[たし]かさを示[しめ]しているとは限[かぎ]らない。",
        "When we ask experts for their opinion, we tend to expect a clear answer. But the more trustworthy an expert is, the less they hesitate to say, 'At present, we don't know.' Probably because the deeper one's knowledge, the more clearly one sees the line between what is known and what is not. If anything, it is the person who confidently pronounces on every question at once whom we should be wary of. A self-assured way of speaking reassures listeners, but it does not necessarily show that the knowledge behind it is sound.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("専門[せんもん]家[か]は、どんな問[と]いにも明快[めいかい]に答[こた]えるべきだ。", "The writer is wary of experts who pronounce on everything."),
          yes("分[わ]からないことを分[わ]からないと認[みと]められる専門[せんもん]家[か]は、信頼[しんらい]できる。", "Right: the more trustworthy an expert, the readier they are to say 'we don't know'."),
          no("確信[かくしん]に満[み]ちた話[はな]し方[かた]をする専門[せんもん]家[か]は、知識[ちしき]が確[たし]かである。", "Confidence doesn't necessarily show sound knowledge."),
          no("知識[ちしき]が深[ふか]まると、分[わ]かっていないことは少[すく]なくなる。", "The writer says the boundary of the unknown becomes clearer, not smaller."),
        ],
        ["本当に信頼できる専門家ほど、「現時点では分からない」と口にすることをためらわない"],
        "The writer values experts who openly admit the limits of current knowledge.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-06-sharing-failures",
    level: "N1",
    format: "short",
    mock: 2,
    title: "A library of failures",
    titleJa: "失敗[しっぱい]の記録[きろく]",
    purpose: "Read a short essay about a company's failure records and find out why they rarely work.",
    genre: "essay",
    segments: [
      para(
        "失敗[しっぱい]の経験[けいけん]を組織[そしき]で共有[きょうゆう]しようと、事例[じれい]を集[あつ]めた資料[しりょう]を作[つく]る会社[かいしゃ]は少[すく]なくない。ところが、そうした資料[しりょう]が実際[じっさい]に活用[かつよう]されることはまれだという。理由[りゆう]の一[ひと]つは、まとめられた失敗[しっぱい]の多[おお]くが、責任[せきにん]の所在[しょざい]をあいまいにするために、肝心[かんじん]の判断[はんだん]の過程[かてい]が書[か]かれていない点[てん]にある。何[なに]が起[お]きたかは分[わ]かっても、なぜそう判断[はんだん]したのかが分[わ]からなければ、後[ご]の人[ひと]は同[おな]じ状況[じょうきょう]で同[おな]じ判断[はんだん]を繰[く]り返[かえ]すしかない。失敗[しっぱい]から学[まな]ぶには、誰[だれ]かを責[せ]めない雰囲気[ふんいき]がまず必要[ひつよう]なのだ。",
        "Many companies compile collections of cases in order to share experience of failure across the organisation. Yet such materials are said to be rarely put to use. One reason is that many of the recorded failures leave out the crucial decision-making process, in order to keep it vague who was responsible. Even if you can see what happened, if you can't see why the decisions were made, those who come later can only repeat the same judgements in the same situation. To learn from failure, an atmosphere in which no one is blamed is needed first.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]によると、失敗[しっぱい]の事例[じれい]を集[あつ]めた資料[しりょう]があまり活用[かつよう]されないのはなぜか。",
        [
          no("集[あつ]められた失敗[しっぱい]の数[かず]が、少[すく]なすぎるから", "The amount of material is not the problem described."),
          no("失敗[しっぱい]の内容[ないよう]が、細[こま]かく書[か]かれすぎているから", "The problem is the opposite: key details are left out."),
          yes("責任[せきにん]を問[と]われないよう、判断[はんだん]の過程[かてい]が書[か]かれていないから", "Right: the decision process is omitted to keep responsibility vague."),
          no("後[ご]の人[ひと]が、同[おな]じ状況[じょうきょう]に置[お]かれることがないから", "The writer says later people do face the same situation."),
        ],
        ["責任の所在をあいまいにするために、肝心の判断の過程が書かれていない点にある"],
        "The records omit why decisions were made, so they can't prevent the same mistakes.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-07-price-revision",
    level: "N1",
    format: "short",
    mock: 2,
    title: "A price revision",
    titleJa: "価格[かかく]改定[かいてい]のお知[し]らせ",
    purpose: "Read a supplier's email and find out which orders the new prices apply to.",
    genre: "email",
    segments: [
      para("お取引[とりひき]先[さき]各位[かくい]", "To our business partners"),
      para(
        "平素[へいそ]より格別[かくべつ]のお引[ひ]き立[た]てを賜[たまわ]り、厚[あつ]く御礼[おれい]申[もう]し上[あ]げます。さて、原材料[げんざいりょう]費[ひ]および物流[ぶつりゅう]費[ひ]の高騰[こうとう]が続[つづ]いておりますことから、誠[まこと]に不[ふ]本意[ほんい]ながら、弊社[へいしゃ]製品[せいひん]の価格[かかく]を改定[かいてい]させていただくこととなりました。新[しん]価格[かかく]は、11月[がつ]以降[いこう]にご注文[ちゅうもん]いただいた分[ぶん]から適用[てきよう]いたします。なお、10月[がつ]31日[にち]までにご注文[ちゅうもん]いただいたものにつきましては、納品[のうひん]日[び]にかかわらず、従来[じゅうらい]の価格[かかく]でお納[おさ]めいたします。何[なに]とぞご理解[りかい]を賜[たまわ]りますよう、お願[ねが]い申[もう]し上[あ]げます。",
        "We thank you sincerely for your continued patronage. As the costs of raw materials and logistics continue to soar, we have reluctantly decided to revise the prices of our products. The new prices apply to orders placed on or after 1 November. Orders placed by 31 October will be supplied at the existing prices, whatever the delivery date. We ask for your kind understanding.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "新[あたら]しい価格[かかく]が適用[てきよう]されるのは、どの場合[ばあい]か。",
        [
          no("10月[がつ]31日[にち]までに注文[ちゅうもん]し、11月[がつ]に納品[のうひん]される場合[ばあい]", "Orders placed by 31 October keep the old price, whatever the delivery date."),
          no("10月[がつ]中[ちゅう]に注文[ちゅうもん]し、10月[がつ]中[ちゅう]に納品[のうひん]される場合[ばあい]", "These are old-price orders."),
          no("11月[がつ]以降[いこう]に納品[のうひん]されるすべての場合[ばあい]", "What counts is the order date, not the delivery date."),
          yes("11月[がつ]以降[いこう]に注文[ちゅうもん]した場合[ばあい]", "Right: the new prices apply to orders placed from 1 November."),
        ],
        ["11月以降にご注文いただいた分から適用いたします", "納品日にかかわらず、従来の価格でお納めいたします"],
        "The order date decides: orders from 1 November pay the new price; earlier orders keep the old one regardless of delivery.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-08-forgetting-kanji",
    level: "N1",
    format: "short",
    mock: 2,
    title: "Kanji I can read but not write",
    titleJa: "書[か]けなくなった漢字[かんじ]",
    purpose: "Read a short essay about forgetting how to write kanji and find out what the writer realised.",
    genre: "essay",
    segments: [
      para(
        "先日[せんじつ]、手書[てが]きで礼状[れいじょう]を書[か]こうとして、「憂鬱[ゆううつ]」どころか「鬱[うつ]」の一字[いちじ]も出[で]てこないことに愕然[がくぜん]とした。読[よ]むことはできるのに、書[か]けないのだ。思[おも]えば、文字[もじ]を打[う]つたびに変換[へんかん]の候補[こうほ]が示[しめ]され、私[わたし]はその中[なか]から正[ただ]しいものを選[えら]ぶだけになっていた。漢字[かんじ]を思[おも]い出[だ]す作業[さぎょう]を、いつの間[ま]にか機械[きかい]に任[まか]せきりにしていたのである。選[えら]ぶ力[ちから]と書[か]く力[ちから]は似[に]ているようで別[べつ]のものだ。便利[べんり]な道具[どうぐ]は、私[わたし]たちが何[なに]を手放[てばな]したのかを気[き]づかせないまま、静[しず]かに能力[のうりょく]を置[お]き換[か]えていくのかもしれない。",
        "The other day, trying to write a thank-you letter by hand, I was stunned to find I couldn't produce the single character 鬱, let alone 憂鬱. I can read it, but I can't write it. When I think about it, every time I type, candidate conversions are shown, and I had come to do nothing but choose the right one. Without noticing, I had left the work of recalling kanji entirely to the machine. The ability to choose and the ability to write look alike but are different things. Convenient tools may quietly replace our abilities without letting us notice what we have given up.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①選[えら]ぶ力[ちから]と書[か]く力[ちから]は似[に]ているようで別[べつ]のものだ」とあるが、筆者[ひっしゃ]がそう考[かんが]えるのはなぜか。",
        [
          yes("候補[こうほ]から正[ただ]しい漢字[かんじ]を選[えら]べても、自分[じぶん]で書[か]けるとは限[かぎ]らなかったから", "Right: the writer could recognise and choose kanji but could no longer write them."),
          no("手書[てが]きの文字[もじ]は、機械[きかい]で打[う]った文字[もじ]より読[よ]みにくいから", "Legibility is not discussed."),
          no("漢字[かんじ]を選[えら]ぶほうが、書[か]くよりも難[むずか]しいから", "The writer doesn't compare difficulty this way."),
          no("礼状[れいじょう]は、機械[きかい]で打[う]つと失礼[しつれい]になるから", "Etiquette is not the point."),
        ],
        ["読むことはできるのに、書けないのだ", "私はその中から正しいものを選ぶだけになっていた"],
        "Being able to pick the right character from candidates did not keep the ability to write it.",
        { quote: "選ぶ力と書く力は似ているようで別のものだ", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-09-call-for-papers",
    level: "N1",
    format: "short",
    mock: 3,
    title: "Call for papers",
    titleJa: "研究[けんきゅう]発表[はっぴょう]の募集[ぼしゅう]",
    purpose: "Read a call for papers and find out who may apply and how.",
    genre: "notice",
    segments: [
      para("会員[かいいん]各位[かくい]", "To all members"),
      para(
        "本[ほん]学会[がっかい]では、来年度[らいねんど]の年次[ねんじ]大会[たいかい]における研究[けんきゅう]発表[はっぴょう]を募集[ぼしゅう]いたします。発表[はっぴょう]者[しゃ]は本[ほん]学会[がっかい]の会員[かいいん]に限[かぎ]りますが、共同[きょうどう]発表[はっぴょう]者[しゃ]には非[ひ]会員[かいいん]を含[ふく]めることができます。応募[おうぼ]の際[さい]は、所定[しょてい]の様式[ようしき]に従[したが]って2,000字[じ]以内[いない]の要旨[ようし]を作成[さくせい]し、12月[がつ]15日[にち]までに事務[じむ]局[きょく]宛[あ]てに電子[でんし]メールで提出[ていしゅつ]してください。なお、他[た]の学会[がっかい]等[とう]で既[すで]に発表[はっぴょう]した内容[ないよう]は対象[たいしょう]外[がい]とします。採否[さいひ]は、査読[さどく]委員[いいん]会[かい]による審査[しんさ]を経[へ]て、1月[がつ]下旬[げじゅん]までに通知[つうち]いたします。",
        "The society invites proposals for papers at next year's annual conference. Presenters must be members of the society, but co-presenters may include non-members. To apply, prepare an abstract of no more than 2,000 characters in the prescribed format and email it to the secretariat by 15 December. Work already presented at other societies or similar is not eligible. Acceptance will be notified by late January after review by the peer-review committee.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この募集[ぼしゅう]について、正[ただ]しいものはどれか。",
        [
          no("会員[かいいん]でなくても、一人[ひとり]で発表[はっぴょう]を申[もう]し込[こ]むことができる。", "The presenter must be a member."),
          no("ほかの学会[がっかい]で発表[はっぴょう]した研究[けんきゅう]も、応募[おうぼ]することができる。", "Previously presented work is not eligible."),
          yes("会員[かいいん]が発表[はっぴょう]者[しゃ]となれば、非[ひ]会員[かいいん]と共同[きょうどう]で発表[はっぴょう]することができる。", "Right: presenters must be members, but co-presenters may be non-members."),
          no("要旨[ようし]は、事務[じむ]局[きょく]に郵送[ゆうそう]で提出[ていしゅつ]しなければならない。", "It is submitted by email."),
        ],
        ["発表者は本学会の会員に限りますが、共同発表者には非会員を含めることができます"],
        "Membership is required only of the presenter; non-members can join as co-presenters.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-10-young-peoples-words",
    level: "N1",
    format: "short",
    mock: 3,
    title: "The words of the young",
    titleJa: "若者[わかもの]言葉[ことば]",
    purpose: "Read a short essay about young people's language and find out the writer's view of language change.",
    genre: "essay",
    segments: [
      para(
        "若者[わかもの]の言葉[ことば]遣[づか]いを嘆[なげ]く声[こえ]は、いつの時代[じだい]にもある。だが、平安[へいあん]時代[じだい]の書物[しょもつ]にさえ、近[ちか]ごろの若[わか]い者[もの]は言葉[ことば]が乱[みだ]れていると記[しる]されているという。かつて非難[ひなん]された言[い]い回[まわ]しの多[おお]くは、今[いま]では誰[だれ]も気[き]に留[と]めない標準[ひょうじゅん]的[てき]な表現[ひょうげん]になっている。言葉[ことば]は使[つか]う人々[ひとびと]とともに絶[た]えず姿[すがた]を変[か]えていくものであり、乱[みだ]れと呼[よ]ばれるものの中[なか]には、新[あたら]しい感覚[かんかく]を表[あらわ]そうとする工夫[くふう]も含[ふく]まれている。変化[へんか]を一概[いちがい]に退[しりぞ]けるのではなく、その背景[はいけい]にある必要[ひつよう]に目[め]を向[む]けてもよいのではないか。",
        "There have always been voices lamenting how young people speak. Yet even books from the Heian period are said to record that the young people of those days were using the language carelessly. Many phrasings once condemned are now standard expressions that nobody notices. Language constantly changes shape along with the people who use it, and what is called corruption also includes attempts to express new sensibilities. Rather than rejecting change wholesale, we might look at the needs behind it.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("若者[わかもの]の言葉[ことば]の乱[みだ]れは、昔[むかし]よりひどくなっている。", "The writer points out that the complaint is ancient."),
          no("言葉[ことば]の変化[へんか]は、できるだけ防[ふせ]ぐべきだ。", "The writer argues against rejecting change wholesale."),
          no("非難[ひなん]された表現[ひょうげん]は、標準[ひょうじゅん]的[てき]な表現[ひょうげん]にはならない。", "Many once-condemned phrasings are now standard."),
          yes("言葉[ことば]の変化[へんか]には、新[あたら]しい感覚[かんかく]を表[あらわ]すための工夫[くふう]も含[ふく]まれている。", "Right: what is called corruption includes attempts to express new sensibilities."),
        ],
        ["乱れと呼ばれるものの中には、新しい感覚を表そうとする工夫も含まれている"],
        "The writer sees language change as natural and partly creative, and suggests looking at the needs behind it.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-11-hobby-as-work",
    level: "N1",
    format: "short",
    mock: 3,
    title: "When a hobby becomes work",
    titleJa: "趣味[しゅみ]を仕事[しごと]にすること",
    purpose: "Read a short essay about turning a hobby into a job and find out what the writer lost.",
    genre: "essay",
    segments: [
      para(
        "好[す]きなことを仕事[しごと]にできて羨[うらや]ましい、とよく言[い]われる。確[たし]かに、写真[しゃしん]を撮[と]ることが職業[しょくぎょう]になったのは幸運[こううん]だった。だが、引[ひ]き換[か]えに失[うしな]ったものもある。以前[いぜん]は、仕事[しごと]で行[い]き詰[づ]まると、カメラを持[も]って当[あ]てもなく歩[ある]くことで気持[きも]ちを立[た]て直[なお]していた。ところが、撮[と]ることが仕事[しごと]になってからは、シャッターを切[き]るたびに出来栄[できば]えを評価[ひょうか]する自分[じぶん]がいる。かつての逃[に]げ場[ば]は、いつの間[ま]にか職場[しょくば]の一部[いちぶ]になってしまったのである。",
        "People often tell me they envy me for having made what I love into my job. It's true I was lucky that taking photographs became my profession. But I lost something in exchange. In the past, when I got stuck at work, I would recover by walking aimlessly with my camera. Since taking pictures became my job, though, part of me judges the result every time I press the shutter. My former refuge has, without my noticing, become part of the workplace.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①かつての逃[に]げ場[ば]」とは何[なに]か。",
        [
          no("写真[しゃしん]の仕事[しごと]を始[はじ]める前[まえ]に勤[つと]めていた職場[しょくば]", "The refuge was an activity, not a former workplace."),
          yes("仕事[しごと]に行[い]き詰[づ]まったときに、写真[しゃしん]を撮[と]りながら歩[ある]くこと", "Right: walking aimlessly with a camera used to restore the writer's spirits."),
          no("撮[と]った写真[しゃしん]の出来栄[できば]えを評価[ひょうか]してもらう場所[ばしょ]", "Judging photos is what spoiled the refuge."),
          no("カメラを持[も]たずに、一人[ひとり]で過[す]ごす時間[じかん]", "The camera was part of the refuge."),
        ],
        ["カメラを持って当てもなく歩くことで気持ちを立て直していた"],
        "The refuge was the aimless walks with a camera that once helped the writer recover from work.",
        { quote: "かつての逃げ場", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-short-12-silence-in-conversation",
    level: "N1",
    format: "short",
    mock: 3,
    title: "Silence in conversation",
    titleJa: "会話[かいわ]の中[なか]の沈黙[ちんもく]",
    purpose: "Read a short essay about silences in conversation and find out how the writer sees them.",
    genre: "essay",
    segments: [
      para(
        "会話[かいわ]が途切[とぎ]れると、私[わたし]たちは慌[あわ]てて何[なに]か話題[わだい]を探[さが]そうとする。沈黙[ちんもく]は気[き]まずいもの、埋[う]めるべき空白[くうはく]だと考[かんが]えているからだ。しかし、長年[ながねん]連[つ]れ添[そ]った夫婦[ふうふ]や古[ふる]くからの友人[ゆうじん]の間[あいだ]では、何[なに]も話[はな]さずに同[おな]じ時間[じかん]を過[す]ごすことが少[すこ]しも苦[く]にならない。それは、言葉[ことば]を交[か]わさなくても相手[あいて]が自分[じぶん]を受[う]け入[い]れていると信[しん]じられるからだろう。沈黙[ちんもく]を恐[おそ]れずにいられることは、むしろ関係[かんけい]の深[ふか]さを示[しめ]しているのである。",
        "When a conversation breaks off, we hurriedly look for something to talk about, because we think of silence as awkward, an empty space to be filled. Yet between long-married couples or old friends, spending time together without saying anything is no burden at all. Probably because they can trust that the other accepts them without exchanging words. Being able not to fear silence actually shows the depth of a relationship.",
      ),
    ],
    questions: [
      q(
        "q1",
        "author",
        "筆者[ひっしゃ]は、会話[かいわ]の中[なか]の沈黙[ちんもく]をどのようにとらえているか。",
        [
          yes("沈黙[ちんもく]を気[き]にせずにいられることは、深[ふか]い関係[かんけい]の表[あらわ]れだ。", "Right: not fearing silence shows the depth of a relationship."),
          no("沈黙[ちんもく]は気[き]まずいので、すぐに話題[わだい]を探[さが]して埋[う]めるべきだ。", "That is the common view the writer questions."),
          no("長[なが]く付[つ]き合[あ]った相手[あいて]とは、話[はな]すことがなくなってしまう。", "The writer sees shared silence positively, not as running out of things to say."),
          no("沈黙[ちんもく]が多[おお]い関係[かんけい]は、相手[あいて]を受[う]け入[い]れていない証拠[しょうこ]だ。", "The opposite: silence is comfortable because each accepts the other."),
        ],
        ["沈黙を恐れずにいられることは、むしろ関係の深さを示しているのである"],
        "The final sentence: comfort with silence reflects a deep relationship.",
      ),
    ],
    glossary: [],
  }),
];
