/**
 * N2 内容理解（中文） — about 500字 (accepted 400–600), three questions each.
 * Three per mock section. Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N2_MID = [
  passage({
    slug: "n2-mid-01-small-talk",
    level: "N2",
    format: "mid",
    mock: 1,
    title: "The use of small talk",
    titleJa: "雑談[ざつだん]の役割[やくわり]",
    purpose: "Read an essay about small talk at work and follow how the writer's experience supports the argument.",
    genre: "essay",
    segments: [
      para(
        "最近[さいきん]、職場[しょくば]での雑談[ざつだん]が減[へ]っているという。在宅[ざいたく]勤務[きんむ]が広[ひろ]がり、同僚[どうりょう]と顔[かお]を合[あ]わせる機会[きかい]そのものが少[すく]なくなったうえ、オフィスにいても、仕事[しごと]と関係[かんけい]のない話[はなし]をするのは時間[じかん]の無駄[むだ]だと考[かんが]える人[ひと]が増[ふ]えているからだそうだ。",
        "Small talk at work is said to be decreasing. Working from home has spread, so there are fewer chances to see colleagues at all, and on top of that, more people think that talking about things unrelated to work is a waste of time even when they are in the office.",
      ),
      para(
        "確[たし]かに、雑談[ざつだん]は直接[ちょくせつ]仕事[しごと]の成果[せいか]にはつながらない。しかし、私[わたし]は雑談[ざつだん]には目[め]に見[み]えない役割[やくわり]があると考[かんが]えている。以前[いぜん]、ある取引[とりひき]先[さき]とのトラブルで困[こま]っていたとき、休憩[きゅうけい]室[しつ]で何気[なにげ]なく話[はな]した別[べつ]の部署[ぶしょ]の先輩[せんぱい]が、似[に]た経験[けいけん]をしたことがあると言[い]って、解決[かいけつ]のヒントをくれた。会議[かいぎ]の場[ば]であれば、そもそもその先輩[せんぱい]に相談[そうだん]しようとは思[おも]わなかっただろう。雑談[ざつだん]の中[なか]で、相手[あいて]がどんな経験[けいけん]や知識[ちしき]を持[も]っているのかを知[し]っていたからこそ、助[たす]けを求[もと]めることができたのである。",
        "It's true that small talk doesn't lead directly to results at work. But I believe small talk has an invisible role. Once, when I was struggling with a problem with a client, a senior colleague from another department, whom I happened to chat with in the break room, said she had had a similar experience and gave me a hint for solving it. In a meeting, it would never have occurred to me to consult her in the first place. It was precisely because small talk had shown me what experience and knowledge she had that I could ask for help.",
      ),
      para(
        "また、普段[ふだん]から話[はなし]をしている相手[あいて]には、言[い]いにくいことも伝[つた]えやすい。仕事[しごと]上[じょう]の小[ちい]さな問題[もんだい]が大[おお]きくなる前[まえ]に共有[きょうゆう]できるのは、そうした関係[かんけい]があるからだ。雑談[ざつだん]を無駄[むだ]として切[き]り捨[す]てるのではなく、職場[しょくば]の人間[にんげん]関係[かんけい]を支[ささ]えるものとして見直[みなお]すべきではないだろうか。",
        "Also, it is easier to tell difficult things to people you talk with regularly. Small problems at work can be shared before they grow because such relationships exist. Rather than cutting small talk out as waste, shouldn't we look at it again as something that supports relationships at work?",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]によると、職場[しょくば]で雑談[ざつだん]が減[へ]っているのはなぜか。",
        [
          no("会議[かいぎ]の時間[じかん]が長[なが]くなり、休憩[きゅうけい]する時間[じかん]がないから", "Meetings getting longer is not mentioned."),
          yes("同僚[どうりょう]と会[あ]う機会[きかい]が減[へ]り、雑談[ざつだん]を無駄[むだ]だと考[かんが]える人[ひと]も増[ふ]えたから", "Right: fewer chances to meet because of remote work, plus more people who see chat as a waste of time."),
          no("仕事[しごと]と関係[かんけい]のない話[はなし]をすると、上司[じょうし]に注意[ちゅうい]されるから", "Nobody is said to be told off for chatting."),
          no("休憩[きゅうけい]室[しつ]が使[つか]えなくなったから", "The break room appears only in the writer's own story."),
        ],
        ["同僚と顔を合わせる機会そのものが少なくなったうえ", "仕事と関係のない話をするのは時間の無駄だと考える人が増えているから"],
        "The first paragraph gives two reasons: fewer chances to meet, and more people who think chatting wastes time.",
      ),
      q(
        "q2",
        "underline",
        "「①雑談[ざつだん]には目[め]に見[み]えない役割[やくわり]がある」とあるが、筆者[ひっしゃ]の経験[けいけん]では、雑談[ざつだん]はどのように役[やく]に立[た]ったか。",
        [
          no("休憩[きゅうけい]室[しつ]で話[はな]したことで、仕事[しごと]の疲[つか]れがとれた。", "Rest is not the point of the story."),
          no("取引[とりひき]先[さき]の人[ひと]と雑談[ざつだん]をして、トラブルが解決[かいけつ]した。", "The chat was with a senior colleague from another department, not with the client."),
          no("会議[かいぎ]で先輩[せんぱい]に相談[そうだん]するきっかけになった。", "The writer says the opposite: in a meeting, consulting her would never have occurred to them."),
          yes("先輩[せんぱい]の経験[けいけん]を知[し]っていたので、困[こま]ったときに助[たす]けを求[もと]められた。", "Right: knowing what the senior had experienced made it possible to ask for help."),
        ],
        ["雑談の中で、相手がどんな経験や知識を持っているのかを知っていたからこそ、助けを求めることができたのである"],
        "The story ends with its point: small talk had shown the writer who knew what, so the writer knew whom to ask.",
        { quote: "雑談には目に見えない役割がある", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          yes("雑談[ざつだん]は、職場[しょくば]の人間[にんげん]関係[かんけい]を支[ささ]えるものとして大切[たいせつ]にすべきだ。", "Right: the last sentence — look at small talk again as something that supports working relationships."),
          no("雑談[ざつだん]は仕事[しごと]の成果[せいか]に直接[ちょくせつ]つながるので、増[ふ]やすべきだ。", "The writer admits small talk does not lead directly to results."),
          no("言[い]いにくいことは、雑談[ざつだん]の時間[じかん]に伝[つた]えるべきだ。", "The writer says difficult things are easier to say to people you chat with — not that they should be said during chats."),
          no("在宅[ざいたく]勤務[きんむ]をやめて、オフィスで雑談[ざつだん]をするべきだ。", "Ending remote work is not proposed."),
        ],
        ["雑談を無駄として切り捨てるのではなく、職場の人間関係を支えるものとして見直すべきではないだろうか"],
        "The conclusion asks us to value small talk for the relationships it builds.",
      ),
    ],
    glossary: [gloss("雑談", "ざつだん", "small talk; chat"), gloss("取引先", "とりひきさき", "client; business partner"), gloss("何気ない", "なにげない", "casual; offhand"), gloss("上司", "じょうし", "boss; superior"), gloss("きっかけ", "きっかけ", "trigger; occasion")],
  }),

  passage({
    slug: "n2-mid-02-best-before",
    level: "N2",
    format: "mid",
    mock: 1,
    title: "Best before",
    titleJa: "期限[きげん]の意味[いみ]",
    purpose: "Read an essay about food date labels and find out what misunderstanding the writer describes.",
    genre: "essay",
    segments: [
      para(
        "冷蔵庫[れいぞうこ]の奥[おく]から、賞味[しょうみ]期限[きげん]が2日[か]過[す]ぎたヨーグルトが出[で]てきた。以前[いぜん]の私[わたし]なら、迷[まよ]わず捨[す]てていただろう。しかし、今[いま]は違[ちが]う。においや見[み]た目[め]を確[たし]かめ、問題[もんだい]がなければ食[た]べることにしている。",
        "A yogurt two days past its best-before date turned up at the back of the fridge. In the past I would have thrown it away without hesitation. But not any more. I check the smell and the look of it, and if there's nothing wrong, I eat it.",
      ),
      para(
        "きっかけは、食品[しょくひん]ロスについての記事[きじ]を読[よ]んだことだった。日本[にほん]では、まだ食[た]べられるのに捨[す]てられる食品[しょくひん]が、1年[ねん]に数[すう]百[ひゃく]万[まん]トンもあるという。その原因[げんいん]の一[ひと]つが、期限[きげん]についての誤解[ごかい]だそうだ。食品[しょくひん]には「賞味[しょうみ]期限[きげん]」と「消費[しょうひ]期限[きげん]」の二[ふた]つがある。消費[しょうひ]期限[きげん]は、弁当[べんとう]や生[なま]の肉[にく]など傷[いた]みやすい食品[しょくひん]につけられ、「この日[ひ]までに食[た]べないと安全[あんぜん]ではない」という意味[いみ]である。一方[いっぽう]、賞味[しょうみ]期限[きげん]は、比較的[ひかくてき]長[なが]く保存[ほぞん]できる食品[しょくひん]につけられ、「おいしく食[た]べられる期限[きげん]」を示[しめ]しているにすぎない。つまり、賞味[しょうみ]期限[きげん]を過[す]ぎても、すぐに食[た]べられなくなるわけではないのだ。",
        "What changed my mind was an article I read about food waste. In Japan, it said, several million tonnes of food that could still be eaten are thrown away every year. One cause is a misunderstanding about date labels. Food carries one of two dates: a best-before date or a use-by date. A use-by date is put on food that spoils easily, such as packed lunches and raw meat, and means 'not safe unless eaten by this day'. A best-before date, on the other hand, is put on food that keeps relatively long, and only shows the date until which it can be eaten at its best. In other words, food does not become inedible the moment its best-before date passes.",
      ),
      para(
        "もちろん、保存[ほぞん]の状態[じょうたい]が悪[わる]ければ、期限[きげん]の前[まえ]でも傷[いた]むことはある。大切[たいせつ]なのは、表示[ひょうじ]の日付[ひづけ]だけに頼[たよ]らず、自分[じぶん]の目[め]や鼻[はな]で確[たし]かめることだろう。そうした小[ちい]さな心[こころ]がけが、食品[しょくひん]ロスを減[へ]らす第一歩[だいいっぽ]になるはずだ。",
        "Of course, if food is stored badly it can go off even before its date. What matters, I think, is not relying on the printed date alone but checking with your own eyes and nose. Small habits like that should be the first step towards reducing food waste.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]が、期限[きげん]を過[す]ぎたヨーグルトを捨[す]てなかったのはなぜか。",
        [
          no("ヨーグルトの賞味[しょうみ]期限[きげん]は、まだ過[す]ぎていなかったから", "It was two days past its best-before date."),
          no("消費[しょうひ]期限[きげん]より前[まえ]なら、安全[あんぜん]だと分[わ]かっていたから", "Yogurt has a best-before date, not a use-by date, in the essay."),
          yes("確[たし]かめて問題[もんだい]がなければ、食[た]べられると考[かんが]えるようになったから", "Right: the writer now checks the smell and look, and eats it if nothing is wrong."),
          no("捨[す]てるのはもったいないと、家族[かぞく]に言[い]われたから", "No family member is mentioned."),
        ],
        ["においや見た目を確かめ、問題がなければ食べることにしている"],
        "The writer's habit has changed: check first, and eat it if it's fine.",
      ),
      q(
        "q2",
        "underline",
        "「①期限[きげん]についての誤解[ごかい]」とあるが、どのような誤解[ごかい]か。",
        [
          yes("賞味[しょうみ]期限[きげん]を過[す]ぎた食品[しょくひん]は、すぐに食[た]べられなくなるという誤解[ごかい]", "Right: the best-before date only marks the best taste — food doesn't become inedible right after it."),
          no("消費[しょうひ]期限[きげん]を過[す]ぎても、安全[あんぜん]に食[た]べられるという誤解[ごかい]", "The essay treats the use-by date as a real safety limit."),
          no("保存[ほぞん]の状態[じょうたい]がよければ、食品[しょくひん]は傷[いた]まないという誤解[ごかい]", "Storage is mentioned later, as a caution, not as the misunderstanding."),
          no("傷[いた]みやすい食品[しょくひん]には、賞味[しょうみ]期限[きげん]がつけられているという誤解[ごかい]", "This isn't the misunderstanding the essay describes."),
        ],
        ["賞味期限を過ぎても、すぐに食べられなくなるわけではないのだ"],
        "The paragraph ends by correcting the misunderstanding: passing the best-before date doesn't make food inedible.",
        { quote: "期限についての誤解", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("期限[きげん]の表示[ひょうじ]は役[やく]に立[た]たないので、気[き]にしなくてよい。", "The writer calls the use-by date a safety limit; the dates are not useless."),
          no("消費[しょうひ]期限[きげん]を過[す]ぎた食品[しょくひん]も、確[たし]かめれば食[た]べてよい。", "Only the best-before date is said to allow some leeway."),
          no("食品[しょくひん]ロスを減[へ]らすため、賞味[しょうみ]期限[きげん]を長[なが]くするべきだ。", "Changing the dates is not proposed."),
          yes("日付[ひづけ]だけで判断[はんだん]せず、自分[じぶん]で食品[しょくひん]の状態[じょうたい]を確[たし]かめることが大切[たいせつ]だ。", "Right: don't rely on the printed date alone — check with your own eyes and nose."),
        ],
        ["表示の日付だけに頼らず、自分の目や鼻で確かめることだろう"],
        "The last paragraph states the writer's view: check the food yourself rather than going by the date alone.",
      ),
    ],
    glossary: [gloss("きっかけ", "きっかけ", "trigger; occasion"), gloss("心がけ", "こころがけ", "habit of mind; attentiveness")],
  }),

  passage({
    slug: "n2-mid-03-fathers-tools",
    level: "N2",
    format: "mid",
    mock: 1,
    title: "My father's tools",
    titleJa: "父[ちち]の道具[どうぐ]",
    purpose: "Read an essay about a craftsman father and find out what the writer came to understand.",
    genre: "essay",
    segments: [
      para(
        "私[わたし]の父[ちち]は、40年[ねん]以上[いじょう]家具[かぐ]を作[つく]ってきた職人[しょくにん]である。子[こ]どものころ、父[ちち]の仕事場[しごとば]に入[はい]ると、いつも決[き]まった場所[ばしょ]に、決[き]まった道具[どうぐ]がきちんと並[なら]んでいた。仕事[しごと]が終[お]わると、父[ちち]はどんなに疲[つか]れていても、使[つか]った道具[どうぐ]を一[ひと]つ一[ひと]つ手入[てい]れしてから片付[かたづ]けた。道具[どうぐ]の数[かず]は100を超[こ]えていたが、父[ちち]はどれがどこにあるかをすべて覚[おぼ]えていた。",
        "My father is a craftsman who has made furniture for more than forty years. When I went into his workshop as a child, the same tools were always lined up neatly in the same places. When work was over, however tired he was, my father looked after each tool he had used before putting it away. He had well over a hundred tools, yet he remembered where every one of them was.",
      ),
      para(
        "ある時[とき]、私[わたし]は「そんなに大事[だいじ]にしなくても、壊[こわ]れたら買[か]えばいいのに」と言[い]った。すると父[ちち]は、「道具[どうぐ]を大事[だいじ]にしない者[もの]は、いい仕事[しごと]ができない」と答[こた]えた。父[ちち]はそれ以上[いじょう]何[なに]も言[い]わず、黙[だま]って刃物[はもの]を研[と]ぎ続[つづ]けていた。当時[とうじ]の私[わたし]には、その意味[いみ]がよく分[わ]からなかった。",
        "Once I said, \"You don't need to take such care of them. If they break, you can just buy new ones.\" My father replied, \"Someone who doesn't take care of his tools can't do good work.\" He said nothing more and went on quietly sharpening his blades. At the time I didn't really understand what he meant.",
      ),
      para(
        "意味[いみ]が分[わ]かったのは、自分[じぶん]が料理人[りょうりにん]として働[はたら]き始[はじ]めてからだ。包丁[ほうちょう]の手入[てい]れを怠[おこた]ると、切[き]れ味[あじ]が落[お]ち、材料[ざいりょう]の切[き]り口[くち]がきれいにならない。すると、料理[りょうり]の味[あじ]まで変[か]わってしまう。客[きゃく]には気[き]づかれなくても、自分[じぶん]には分[わ]かる。道具[どうぐ]の状態[じょうたい]は、そのまま仕事[しごと]の質[しつ]に表[あらわ]れるのである。今[いま]では私[わたし]も、店[みせ]を閉[し]めた後[あと]、必[かなら]ず包丁[ほうちょう]を研[と]いでから帰[かえ]る。父[ちち]のように、道具[どうぐ]と向[む]き合[あ]う時間[じかん]は、自分[じぶん]の仕事[しごと]に向[む]き合[あ]う時間[じかん]でもあると感[かん]じている。",
        "I understood only after I began working as a cook myself. If you neglect your knives, they lose their edge and the cut surfaces of the ingredients aren't clean. Then even the taste of the dish changes. The customers may not notice, but I can tell. The condition of your tools shows directly in the quality of your work. Now I too always sharpen my knives after closing the restaurant before going home. Like my father, I feel that time spent facing my tools is also time spent facing my work.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "子[こ]どものころの筆者[ひっしゃ]は、父[ちち]のどんな様子[ようす]を見[み]ていたか。",
        [
          no("疲[つか]れた日[ひ]は、道具[どうぐ]を片付[かたづ]けずに休[やす]んでいた。", "However tired he was, he looked after his tools."),
          no("壊[こわ]れた道具[どうぐ]を、すぐに新[あたら]しいものに買[か]い替[か]えていた。", "Buying new tools was the child's suggestion, not the father's habit."),
          no("仕事場[しごとば]の道具[どうぐ]を、毎日[まいにち]違[ちが]う場所[ばしょ]に並[なら]べていた。", "The tools were always in the same places."),
          yes("疲[つか]れていても、使[つか]った道具[どうぐ]の手入[てい]れをしてから片付[かたづ]けていた。", "Right: どんなに疲れていても、使った道具を一つ一つ手入れしてから片付けた."),
        ],
        ["父はどんなに疲れていても、使った道具を一つ一つ手入れしてから片付けた"],
        "The first paragraph describes the father caring for every tool, however tired he was.",
      ),
      q(
        "q2",
        "reference",
        "「①その意味[いみ]」とは、何[なに]の意味[いみ]か。",
        [
          no("壊[こわ]れたら道具[どうぐ]を買[か]えばいいという筆者[ひっしゃ]の言葉[ことば]の意味[いみ]", "The writer understood their own words; it was the father's reply that puzzled them."),
          yes("道具[どうぐ]を大事[だいじ]にしない者[もの]はいい仕事[しごと]ができないという父[ちち]の言葉[ことば]の意味[いみ]", "Right: その意味 refers to the father's answer just before."),
          no("父[ちち]が40年[ねん]以上[いじょう]家具[かぐ]を作[つく]ってきたことの意味[いみ]", "That is background, not something the writer failed to understand."),
          no("道具[どうぐ]を決[き]まった場所[ばしょ]に並[なら]べることの意味[いみ]", "The question refers to what the father said, quoted just before."),
        ],
        ["道具を大事にしない者は、いい仕事ができない"],
        "その意味 points back to the father's reply in the previous sentence.",
        { quote: "その意味", label: "①" },
      ),
      q(
        "q3",
        "content",
        "筆者[ひっしゃ]が料理人[りょうりにん]として働[はたら]いて気[き]づいたことは何[なに]か。",
        [
          no("料理[りょうり]の味[あじ]は、材料[ざいりょう]の切[き]り方[かた]とは関係[かんけい]がない。", "The opposite: badly cut ingredients change the taste."),
          no("包丁[ほうちょう]は、高[たか]いものを使[つか]うほど切[き]れ味[あじ]がよい。", "Price is not mentioned; care is."),
          yes("道具[どうぐ]の状態[じょうたい]が、仕事[しごと]の出来[でき]に直接[ちょくせつ]影響[えいきょう]する。", "Right: 道具の状態は、そのまま仕事の質に表れるのである."),
          no("店[みせ]を閉[し]めた後[あと]は、道具[どうぐ]の手入[てい]れより片付[かたづ]けが大切[たいせつ]だ。", "The writer sharpens the knives after closing — care comes first."),
        ],
        ["道具の状態は、そのまま仕事の質に表れるのである"],
        "Working as a cook showed the writer that the state of the tools shows directly in the quality of the work.",
      ),
    ],
    glossary: [gloss("片付ける", "かたづける", "to put away; to tidy"), gloss("刃物", "はもの", "blade; edged tool")],
  }),

  passage({
    slug: "n2-mid-04-reading-slowly",
    level: "N2",
    format: "mid",
    mock: 2,
    title: "In praise of slow reading",
    titleJa: "ゆっくり読[よ]む",
    purpose: "Read an essay about speed-reading and find out when the writer thinks slow reading matters.",
    genre: "essay",
    segments: [
      para(
        "1冊[さつ]の本[ほん]を短[みじか]い時間[じかん]で読[よ]む「速読[そくどく]」の方法[ほうほう]を紹介[しょうかい]する本[ほん]が、よく売[う]れているという。読[よ]みたい本[ほん]は多[おお]いのに、読[よ]む時間[じかん]は限[かぎ]られている。少[すこ]しでも多[おお]くの本[ほん]を読[よ]みたいと思[おも]うのは自然[しぜん]なことだ。",
        "Books that teach 'speed-reading', a way of reading a book in a short time, are said to be selling well. There are many books we want to read but only limited time to read them. It is natural to want to read as many books as possible.",
      ),
      para(
        "しかし、私[わたし]はあえてゆっくり読[よ]むことを勧[すす]めたい。速[はや]く読[よ]むと、確[たし]かに筋[すじ]や要点[ようてん]はつかめる。だが、小説[しょうせつ]の登場[とうじょう]人物[じんぶつ]の心[こころ]の動[うご]きや、文章[ぶんしょう]のリズムの心地[ここち]よさといったものは、急[いそ]いで読[よ]むと読[よ]み飛[と]ばしてしまう。それらこそが、読書[どくしょ]の楽[たの]しみではないだろうか。",
        "But I would deliberately recommend reading slowly. If you read fast, you can certainly grasp the plot and the main points. But things like the inner lives of a novel's characters and the pleasant rhythm of the prose are skipped over when you hurry. Aren't those the very pleasures of reading?",
      ),
      para(
        "もちろん、仕事[しごと]で必要[ひつよう]な資料[しりょう]を読[よ]む場合[ばあい]などは、速[はや]く読[よ]む技術[ぎじゅつ]も役[やく]に立[た]つ。要点[ようてん]さえ分[わ]かればいい文章[ぶんしょう]もあるからだ。問題[もんだい]は、どんな本[ほん]も同[おな]じように速[はや]く読[よ]もうとすることにある。読[よ]む目的[もくてき]によって、速[はや]さを変[か]えればいいのだ。",
        "Of course, when reading documents needed for work, for example, the skill of reading fast is useful too, since some texts only need their main points understood. The problem lies in trying to read every book equally fast. You simply need to change your speed according to why you are reading.",
      ),
      para(
        "私[わたし]は気[き]に入[い]った小説[しょうせつ]を読[よ]むとき、心[こころ]に残[のこ]った一文[いちぶん]があれば、その場[ば]で本[ほん]を閉[と]じて、しばらくその言葉[ことば]について考[かんが]える。1冊[さつ]読[よ]み終[お]えるのに何[なん]週間[しゅうかん]もかかることがあるが、そうして読[よ]んだ本[ほん]ほど、長[なが]く記憶[きおく]に残[のこ]っている。",
        "When I read a novel I like and a sentence stays with me, I close the book there and think about those words for a while. It sometimes takes me weeks to finish one book, but the books I have read that way are the ones that stay longest in my memory.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "速読[そくどく]の本[ほん]がよく売[う]れているのはなぜだと筆者[ひっしゃ]は考[かんが]えているか。",
        [
          yes("読[よ]みたい本[ほん]が多[おお]いのに、読[よ]む時間[じかん]が限[かぎ]られているから", "Right: 読みたい本は多いのに、読む時間は限られている."),
          no("速[はや]く読[よ]めば、本[ほん]の内容[ないよう]がよく分[わ]かるから", "The writer says fast reading misses a lot."),
          no("仕事[しごと]で必要[ひつよう]な資料[しりょう]が増[ふ]えているから", "Work documents come up later, as a case where fast reading helps."),
          no("ゆっくり読[よ]むと、本[ほん]の内容[ないよう]を忘[わす]れてしまうから", "The writer finds the opposite: slowly read books stay longest in memory."),
        ],
        ["読みたい本は多いのに、読む時間は限られている"],
        "The first paragraph explains the demand: many books to read, little time.",
      ),
      q(
        "q2",
        "reference",
        "「①それら」とは何[なに]か。",
        [
          no("小説[しょうせつ]の筋[すじ]や要点[ようてん]", "Plot and main points are what fast reading does capture."),
          no("速読[そくどく]の方法[ほうほう]を紹介[しょうかい]する本[ほん]", "それら refers to what is lost by hurrying, mentioned just before."),
          yes("登場[とうじょう]人物[じんぶつ]の心[こころ]の動[うご]きや文章[ぶんしょう]のリズムの心地[ここち]よさ", "Right: these are the things skipped over when you hurry."),
          no("仕事[しごと]で必要[ひつよう]な資料[しりょう]の内容[ないよう]", "Work documents come in the next paragraph."),
        ],
        ["小説の登場人物の心の動きや、文章のリズムの心地よさといったもの"],
        "それら points back to the characters' inner lives and the rhythm of the prose.",
        { quote: "それら", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("どんな本[ほん]も、ゆっくり読[よ]むべきだ。", "The writer accepts fast reading for work documents."),
          yes("読[よ]む目的[もくてき]に合[あ]わせて、読[よ]む速[はや]さを変[か]えるのがよい。", "Right: 読む目的によって、速さを変えればいいのだ."),
          no("速[はや]く読[よ]む技術[ぎじゅつ]は、役[やく]に立[た]たない。", "It is useful for some texts."),
          no("小説[しょうせつ]は、何[なん]週間[しゅうかん]もかけて読[よ]まなければならない。", "That is the writer's own habit, not a rule."),
        ],
        ["読む目的によって、速さを変えればいいのだ"],
        "The problem is reading everything at the same speed; the speed should suit the purpose.",
      ),
    ],
    glossary: [gloss("速読", "そくどく", "speed-reading"), gloss("あえて", "あえて", "deliberately; dare to")],
  }),

  passage({
    slug: "n2-mid-05-chance-conversations",
    level: "N2",
    format: "mid",
    mock: 2,
    title: "Chance conversations",
    titleJa: "偶然[ぐうぜん]の出会[であ]い",
    purpose: "Read an essay about working from home and find out what the writer's department did about a problem.",
    genre: "essay",
    segments: [
      para(
        "感染[かんせん]症[しょう]の流行[りゅうこう]をきっかけに、多[おお]くの会社[かいしゃ]で在宅[ざいたく]勤務[きんむ]が導入[どうにゅう]された。通勤[つうきん]の時間[じかん]がなくなり、自分[じぶん]のペースで仕事[しごと]ができるようになったと喜[よろこ]ぶ人[ひと]は多[おお]い。私[わたし]の会社[かいしゃ]でも、今[いま]では週[しゅう]の半分[はんぶん]以上[いじょう]を自宅[じたく]で働[はたら]く社員[しゃいん]が珍[めずら]しくない。",
        "Prompted by the spread of an infectious disease, many companies introduced working from home. Many people are pleased that commuting time has gone and they can work at their own pace. In my company too, it is now common for staff to work from home more than half the week.",
      ),
      para(
        "ただ、在宅[ざいたく]勤務[きんむ]が続[つづ]くうちに、気[き]になることも出[で]てきた。新[あたら]しいアイデアが生[う]まれにくくなったように感[かん]じるのだ。考[かんが]えてみると、以前[いぜん]は廊下[ろうか]ですれ違[ちが]った同僚[どうりょう]と立[た]ち話[ばなし]をしたり、隣[となり]の席[せき]の会話[かいわ]が耳[みみ]に入[はい]ったりして、そこから思[おも]いがけない発想[はっそう]が生[う]まれることがよくあった。オンラインの会議[かいぎ]は、決[き]められた議題[ぎだい]について話[はな]し合[あ]うには便利[べんり]だが、こうした偶然[ぐうぜん]の出会[であ]いは起[お]こりにくい。画面[がめん]越[ご]しの会議[かいぎ]では、話[はなし]が終[お]わるとすぐに接続[せつぞく]が切[き]れ、会議[かいぎ]の前後[ぜんご]に雑談[ざつだん]をする時間[じかん]もない。",
        "As working from home continued, though, something began to bother me. New ideas seem to come less easily. Thinking about it, in the past we often got unexpected ideas from chatting with a colleague we passed in the corridor or overhearing a conversation at the next desk. Online meetings are convenient for discussing a set agenda, but such chance encounters rarely happen in them. In meetings held on screen, the connection is cut as soon as the talk ends, and there is no time to chat before or after.",
      ),
      para(
        "そのため、私[わたし]たちの部署[ぶしょ]では、週[しゅう]に1度[ど]、全員[ぜんいん]が出社[しゅっしゃ]する日[ひ]を決[き]めた。その日[ひ]は会議[かいぎ]をなるべく入[い]れず、自由[じゆう]に話[はな]せる時間[じかん]を大切[たいせつ]にしている。実際[じっさい]、その日[ひ]に生[う]まれたアイデアから、新[あたら]しい商品[しょうひん]の企画[きかく]が一[ひと]つ始[はじ]まった。在宅[ざいたく]勤務[きんむ]の良[よ]さを生[い]かしながら、人[ひと]と人[ひと]が偶然[ぐうぜん]出会[であ]う場[ば]をどう作[つく]るか。これからの働[はたら]き方[かた]を考[かんが]えるうえで、欠[か]かせない問題[もんだい]だろう。",
        "So my department set one day a week when everyone comes to the office. On that day we avoid scheduling meetings as far as possible and value time when people can talk freely. In fact, one new product plan has already started from an idea born on that day. How to create places where people meet by chance, while keeping the advantages of working from home, is surely an essential question in thinking about how we will work from now on.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "在宅[ざいたく]勤務[きんむ]が続[つづ]いて、筆者[ひっしゃ]が気[き]になったことは何[なに]か。",
        [
          no("通勤[つうきん]の時間[じかん]が長[なが]くなったこと", "Commuting time disappeared."),
          yes("新[あたら]しいアイデアが生[う]まれにくくなったこと", "Right: 新しいアイデアが生まれにくくなったように感じるのだ."),
          no("自分[じぶん]のペースで仕事[しごと]ができなくなったこと", "Working at your own pace is an advantage of working from home."),
          no("オンラインの会議[かいぎ]が増[ふ]えすぎたこと", "The number of meetings is not the concern."),
        ],
        ["新しいアイデアが生まれにくくなったように感じるのだ"],
        "The second paragraph names the concern: fewer new ideas.",
      ),
      q(
        "q2",
        "reference",
        "「①こうした偶然[ぐうぜん]の出会[であ]い」とは、どのようなことか。",
        [
          yes("同僚[どうりょう]との立[た]ち話[ばなし]や、聞[き]こえてきた会話[かいわ]から、思[おも]いがけない発想[はっそう]が生[う]まれること", "Right: こうした refers back to corridor chats and overheard conversations that sparked ideas."),
          no("オンラインの会議[かいぎ]で、決[き]められた議題[ぎだい]について話[はな]し合[あ]うこと", "That is what online meetings are good for — the opposite of chance."),
          no("在宅[ざいたく]勤務[きんむ]の社員[しゃいん]が、週[しゅう]に1度[ど]会社[かいしゃ]に集[あつ]まること", "That is the department's later response."),
          no("通勤[つうきん]の途中[とちゅう]で、知[し]らない人[ひと]と知[し]り合[あ]うこと", "Commuting is not part of the example."),
        ],
        ["廊下ですれ違った同僚と立ち話をしたり、隣の席の会話が耳に入ったりして"],
        "こうした points back to the corridor chats and overheard conversations in the same paragraph.",
        { quote: "こうした偶然の出会い", label: "①" },
      ),
      q(
        "q3",
        "content",
        "筆者[ひっしゃ]の部署[ぶしょ]では、どのような取[と]り組[く]みを始[はじ]めたか。",
        [
          no("在宅[ざいたく]勤務[きんむ]をやめて、毎日[まいにち]出社[しゅっしゃ]することにした。", "Only one day a week is set aside."),
          no("オンラインの会議[かいぎ]を週[しゅう]に1度[ど]に減[へ]らした。", "Online meetings are not reduced."),
          no("出社[しゅっしゃ]した日[ひ]は、会議[かいぎ]を中心[ちゅうしん]に仕事[しごと]をすることにした。", "On that day meetings are avoided."),
          yes("全員[ぜんいん]が出社[しゅっしゃ]する日[ひ]を作[つく]り、自由[じゆう]に話[はな]せる時間[じかん]を大切[たいせつ]にしている。", "Right: one office day a week, with few meetings and time to talk freely."),
        ],
        ["週に1度、全員が出社する日を決めた", "自由に話せる時間を大切にしている"],
        "The department set one office day a week for everyone and keeps it free for conversation.",
      ),
    ],
    glossary: [gloss("感染症", "かんせんしょう", "infectious disease"), gloss("きっかけ", "きっかけ", "trigger; occasion"), gloss("出社", "しゅっしゃ", "coming in to the office"), gloss("企画", "きかく", "plan; project"), gloss("雑談", "ざつだん", "small talk; chat")],
  }),

  passage({
    slug: "n2-mid-06-piano-at-forty",
    level: "N2",
    format: "mid",
    mock: 2,
    title: "Learning the piano at forty",
    titleJa: "40歳[さい]からのピアノ",
    purpose: "Read an essay about learning the piano as an adult and find out what the writer learned from it.",
    genre: "essay",
    segments: [
      para(
        "40歳[さい]を過[す]ぎてから、ピアノを習[なら]い始[はじ]めた。子[こ]どものころ少[すこ]しだけ習[なら]ったことがあったが、すぐにやめてしまった。もう一度[いちど]挑戦[ちょうせん]してみたいと、ずっと思[おも]っていたのだ。仕事[しごと]が忙[いそが]しく、練習[れんしゅう]できるのは夜[よる]の30分[ぷん]ほどだ。",
        "After I turned forty I started piano lessons. I had learned a little as a child, but gave it up quickly. I had always wanted to try again. Work keeps me busy, so I can practise only about thirty minutes in the evening.",
      ),
      para(
        "始[はじ]めてみると、思[おも]っていた以上[いじょう]に指[ゆび]が動[うご]かない。それでも、最初[さいしょ]の半年[はんとし]は、弾[ひ]ける曲[きょく]が少[すこ]しずつ増[ふ]えていくのが楽[たの]しかった。ところが、1年[ねん]ほどたったころから、いくら練習[れんしゅう]しても上達[じょうたつ]しない時期[じき]が続[つづ]いた。同[おな]じところで何[なん]度[ど]もつまずき、もうやめようかと思[おも]ったこともある。",
        "Once I started, my fingers moved even less than I'd expected. Still, for the first six months it was fun to see the number of pieces I could play grow little by little. But from about a year in, I went through a period when I didn't improve however much I practised. I stumbled at the same places again and again, and sometimes thought of giving up.",
      ),
      para(
        "そんなとき、先生[せんせい]に言[い]われた言葉[ことば]がある。「上達[じょうたつ]は階段[かいだん]のようなものです。平[たい]らなところが続[つづ]いても、それは次[つぎ]の段[だん]に上[あ]がる準備[じゅんび]をしている時間[じかん]なんですよ。」その言葉[ことば]を信[しん]じて練習[れんしゅう]を続[つづ]けていると、ある日[ひ]突然[とつぜん]、弾[ひ]けなかったところが弾[ひ]けるようになった。",
        "At that time my teacher said something to me: \"Progress is like a staircase. Even when it stays flat for a while, that is time spent getting ready to go up to the next step.\" I believed her and kept practising, and one day, suddenly, I could play the part I hadn't been able to.",
      ),
      para(
        "今[いま]振[ふ]り返[かえ]ると、伸[の]びないと感[かん]じていた時期[じき]も、無駄[むだ]ではなかったのだと思[おも]う。結果[けっか]がすぐに見[み]えなくても、続[つづ]けていれば力[ちから]はついている。ピアノは、そのことを私[わたし]に教[おし]えてくれた。今[いま]では、上達[じょうたつ]を感[かん]じられない時期[じき]が来[き]ても、階段[かいだん]の平[たい]らなところにいるのだと思[おも]えるようになった。",
        "Looking back now, I think even the period when I felt I wasn't improving was not wasted. Even if results don't show at once, if you keep going you are getting stronger. The piano taught me that. Now, even when a period without progress comes, I can think of it as being on a flat part of the staircase.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]が40歳[さい]を過[す]ぎてピアノを習[なら]い始[はじ]めたのはなぜか。",
        [
          no("子[こ]どものころ、ピアノが得意[とくい]だったから", "The writer learned only briefly as a child and quit."),
          no("先生[せんせい]に勧[すす]められたから", "The teacher appears only later."),
          yes("子[こ]どものころにやめたピアノに、もう一度[いちど]挑戦[ちょうせん]したかったから", "Right: もう一度挑戦してみたいと、ずっと思っていたのだ."),
          no("指[ゆび]を動[うご]かす練習[れんしゅう]をしたかったから", "Finger exercise is not the reason."),
        ],
        ["もう一度挑戦してみたいと、ずっと思っていたのだ"],
        "The writer had always wanted to try again after giving up as a child.",
      ),
      q(
        "q2",
        "underline",
        "「①平[たい]らなところが続[つづ]いても」とあるが、どのような時期[じき]のことか。",
        [
          no("弾[ひ]ける曲[きょく]が、少[すこ]しずつ増[ふ]えていく時期[じき]", "That was the enjoyable first six months."),
          no("ピアノを始[はじ]めたばかりの時期[じき]", "The teacher is talking about the plateau after a year."),
          no("ピアノをやめようと決[き]めた時期[じき]", "The writer only thought of quitting and didn't."),
          yes("練習[れんしゅう]しても、上達[じょうたつ]を感[かん]じられない時期[じき]", "Right: the flat part of the staircase is the period of no visible progress."),
        ],
        ["いくら練習しても上達しない時期が続いた"],
        "The teacher's 'flat part' is the period the writer has just described: practising without improving.",
        { quote: "平らなところが続いても", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]がピアノから学[まな]んだことは何[なに]か。",
        [
          yes("結果[けっか]がすぐに出[で]なくても、続[つづ]けていれば力[ちから]がついている。", "Right: 結果がすぐに見えなくても、続けていれば力はついている."),
          no("上達[じょうたつ]するためには、毎日[まいにち]長[なが]い時間[じかん]練習[れんしゅう]しなければならない。", "Practice length is not the lesson."),
          no("大人[おとな]になってから楽器[がっき]を始[はじ]めるのは難[むずか]しい。", "It was hard, but that is not what the piano taught the writer."),
          no("上達[じょうたつ]しない時期[じき]には、練習[れんしゅう]を休[やす]んだほうがいい。", "The writer kept practising through that period."),
        ],
        ["結果がすぐに見えなくても、続けていれば力はついている"],
        "The last paragraph states the lesson: keep going, and the ability is growing even if you can't see it.",
      ),
    ],
    glossary: [gloss("上達", "じょうたつ", "improvement (in a skill)"), gloss("挑戦", "ちょうせん", "challenge; attempt"), gloss("それでも", "それでも", "even so"), gloss("曲", "きょく", "piece (of music)")],
  }),

  passage({
    slug: "n2-mid-07-ratings",
    level: "N2",
    format: "mid",
    mock: 3,
    title: "Behind the ratings",
    titleJa: "評価[ひょうか]の点数[てんすう]",
    purpose: "Read an essay about online restaurant ratings and find out how the writer now uses them.",
    genre: "essay",
    segments: [
      para(
        "店[みせ]を選[えら]ぶとき、インターネットの評価[ひょうか]を参考[さんこう]にする人[ひと]は多[おお]い。私[わたし]もその一人[ひとり]で、旅行[りょこう]先[さき]で食事[しょくじ]をする店[みせ]は、たいてい評価[ひょうか]の高[たか]い順[じゅん]に探[さが]していた。",
        "Many people refer to online ratings when choosing a restaurant. I am one of them: when travelling, I usually looked for places to eat in order of rating, highest first.",
      ),
      para(
        "ところが、先日[せんじつ]、地方[ちほう]の町[まち]で、予約[よやく]していた店[みせ]が急[きゅう]に休[やす]みになってしまった。仕方[しかた]なく、駅前[えきまえ]の小[ちい]さな食堂[しょくどう]に入[はい]った。インターネットで調[しら]べると、評価[ひょうか]はあまり高[たか]くない。期待[きたい]せずに注文[ちゅうもん]したのだが、出[で]てきた魚[さかな]の煮物[にもの]は驚[おどろ]くほどおいしかった。店[みせ]の主人[しゅじん]に聞[き]くと、その朝[あさ]、近[ちか]くの港[みなと]でとれた魚[さかな]だという。",
        "The other day, though, in a country town, the restaurant I had booked was suddenly closed. Having no choice, I went into a small diner in front of the station. When I checked online, its rating wasn't very high. I ordered without expecting much, but the simmered fish that came out was astonishingly good. When I asked the owner, he said the fish had been caught that morning at the nearby harbour.",
      ),
      para(
        "後[あと]で評価[ひょうか]を書[か]いた人[ひと]のコメントを読[よ]んでみると、「店[みせ]が古[ふる]い」「メニューが少[すく]ない」といったものが多[おお]かった。料理[りょうり]の味[あじ]ではなく、店[みせ]の雰囲気[ふんいき]や便利[べんり]さが点数[てんすう]を下[さ]げていたのだ。評価[ひょうか]の点数[てんすう]は、多[おお]くの人[ひと]の好[この]みを平均[へいきん]したものにすぎない。自分[じぶん]が何[なに]を大切[たいせつ]にしたいのかによって、その数字[すうじ]の意味[いみ]は変[か]わってくる。",
        "Later, when I read the reviewers' comments, many said things like 'the place is old' or 'the menu is small'. It was not the taste of the food but the atmosphere and convenience that had pulled the score down. A rating is no more than an average of many people's tastes. What the number means changes depending on what you yourself care about.",
      ),
      para(
        "それ以来[いらい]、私[わたし]は点数[てんすう]だけでなく、コメントの中身[なかみ]を読[よ]むようにしている。そして、ときには評価[ひょうか]を見[み]ずに、気[き]になった店[みせ]に入[はい]ってみることにしている。",
        "Since then I have made a point of reading what the comments actually say, not just the score. And sometimes I walk into a place that catches my eye without looking at its rating at all.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "筆者[ひっしゃ]が駅前[えきまえ]の食堂[しょくどう]に入[はい]ったのはなぜか。",
        [
          no("インターネットで評価[ひょうか]が高[たか]かったから", "Its rating was not very high."),
          no("店[みせ]の主人[しゅじん]に誘[さそ]われたから", "The owner is mentioned only after the meal."),
          no("魚[さかな]料理[りょうり]が食[た]べたかったから", "The fish dish was a surprise, not the reason for going in."),
          yes("予約[よやく]していた店[みせ]が休[やす]みになったから", "Right: the booked restaurant was suddenly closed, so there was no choice."),
        ],
        ["予約していた店が急に休みになってしまった"],
        "仕方なく shows it: the booked restaurant was closed, so the writer went in for lack of options.",
      ),
      q(
        "q2",
        "underline",
        "「①評価[ひょうか]の点数[てんすう]は、多[おお]くの人[ひと]の好[この]みを平均[へいきん]したものにすぎない」とあるが、筆者[ひっしゃ]がそう考[かんが]えたのはなぜか。",
        [
          no("評価[ひょうか]の高[たか]い店[みせ]の料理[りょうり]が、おいしくなかったから", "The surprise was a low-rated place serving excellent food."),
          no("コメントを書[か]く人[ひと]が少[すく]なかったから", "Many comments are mentioned."),
          yes("料理[りょうり]の味[あじ]ではなく、店[みせ]の古[ふる]さなどで点数[てんすう]が低[ひく]くなっていたから", "Right: the score was pulled down by atmosphere and convenience, not taste."),
          no("点数[てんすう]の計算[けいさん]方法[ほうほう]が、正[ただ]しくなかったから", "The calculation is never questioned."),
        ],
        ["料理の味ではなく、店の雰囲気や便利さが点数を下げていたのだ"],
        "The sentence before explains the thought: the low score reflected other people's priorities, not the food.",
        { quote: "評価の点数は、多くの人の好みを平均したものにすぎない", label: "①" },
      ),
      q(
        "q3",
        "content",
        "この経験[けいけん]の後[あと]、筆者[ひっしゃ]はどうしているか。",
        [
          no("インターネットの評価[ひょうか]を、まったく見[み]なくなった。", "The writer still reads ratings — and the comments."),
          yes("点数[てんすう]だけでなく、コメントの内容[ないよう]も読[よ]むようにしている。", "Right: 点数だけでなく、コメントの中身を読むようにしている."),
          no("評価[ひょうか]の低[ひく]い店[みせ]だけを選[えら]ぶようにしている。", "The writer doesn't seek out low ratings."),
          no("旅行[りょこう]先[さき]では、駅前[えきまえ]の店[みせ]で食事[しょくじ]をすることにしている。", "No such rule is mentioned."),
        ],
        ["点数だけでなく、コメントの中身を読むようにしている"],
        "The last paragraph: the writer now reads the comments, not just the score.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n2-mid-08-reading-the-air",
    level: "N2",
    format: "mid",
    mock: 3,
    title: "Reading the air",
    titleJa: "空気[くうき]を読[よ]む",
    purpose: "Read an essay about speaking up in meetings and find out what the writer thinks is important.",
    genre: "essay",
    segments: [
      para(
        "日本[にほん]では「空気[くうき]を読[よ]む」ことが大切[たいせつ]だと言[い]われる。はっきり言[い]わなくても、相手[あいて]の気持[きも]ちや場[ば]の雰囲気[ふんいき]を察[さっ]して行動[こうどう]する力[ちから]のことだ。会議[かいぎ]で反対[はんたい]意見[いけん]があっても、周[まわ]りの様子[ようす]を見[み]て黙[だま]っている人[ひと]は少[すく]なくない。",
        "In Japan, being able to 'read the air' is said to be important. It is the ability to sense other people's feelings and the mood of the room and act accordingly, without things being said outright. Quite a few people stay silent in meetings, even when they disagree, after looking at those around them.",
      ),
      para(
        "だが、私[わたし]の職場[しょくば]に、外国[がいこく]から来[き]た同僚[どうりょう]が加[くわ]わってから、このやり方[かた]が見直[みなお]されることになった。彼女[かのじょ]は会議[かいぎ]でいつも自分[じぶん]の意見[いけん]をはっきり言[い]う。最初[さいしょ]は、場[ば]の空気[くうき]を乱[みだ]すのではないかと心配[しんぱい]する人[ひと]もいた。しかし、彼女[かのじょ]が率直[そっちょく]に疑問[ぎもん]を口[くち]にすると、実[じつ]は同[おな]じことを感[かん]じていた人[ひと]が次々[つぎつぎ]に発言[はつげん]し始[はじ]めた。議論[ぎろん]が深[ふか]まり、計画[けいかく]の問題[もんだい]点[てん]が早[はや]い段階[だんかい]で見[み]つかったのである。会議[かいぎ]の後[のち]、ある先輩[せんぱい]は「実[じつ]は前[まえ]から気[き]になっていたが、言[い]い出[だ]せなかった」と話[はな]していた。",
        "But after a colleague from abroad joined my workplace, this way of doing things came to be reconsidered. She always states her own opinion clearly in meetings. At first, some people worried she would disturb the atmosphere. But when she frankly raised her doubts, others who had in fact felt the same began to speak one after another. The discussion went deeper, and the problems with the plan were found at an early stage. After the meeting, one senior colleague said, \"Actually, it had been bothering me for a while, but I couldn't bring myself to say it.\"",
      ),
      para(
        "空気[くうき]を読[よ]むことは、無用[むよう]な対立[たいりつ]を避[さ]けるのに役立[やくだ]つ。しかし、皆[みな]が空気[くうき]を読[よ]みすぎると、誰[だれ]も本当[ほんとう]の意見[いけん]を言[い]わなくなってしまう。大切[たいせつ]なのは、相手[あいて]への配慮[はいりょ]を忘[わす]れずに、言[い]うべきことは言[い]うことだろう。空気[くうき]を読[よ]む力[ちから]と、自分[じぶん]の考[かんが]えを伝[つた]える力[ちから]は、本来[ほんらい]対立[たいりつ]するものではない。それができる場[ば]であれば、空気[くうき]を読[よ]む力[ちから]も、より生[い]きてくるはずだ。",
        "Reading the air helps to avoid needless conflict. But if everyone reads the air too much, nobody says what they really think. What matters, I think, is saying what needs to be said without forgetting consideration for others. The ability to read the air and the ability to put your own views across are not really opposed. In a place where that is possible, the ability to read the air should be all the more valuable.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "「空気[くうき]を読[よ]む」とは、どのようなことか。",
        [
          yes("言葉[ことば]にされなくても、相手[あいて]の気持[きも]ちや場[ば]の様子[ようす]を察[さっ]して行動[こうどう]すること", "Right: the first paragraph defines it this way."),
          no("会議[かいぎ]で反対[はんたい]意見[いけん]があれば、はっきり言[い]うこと", "That is what the new colleague does — the opposite."),
          no("相手[あいて]の意見[いけん]に、いつも賛成[さんせい]すること", "Agreement is not the definition; sensing the mood is."),
          no("周[まわ]りの人[ひと]と同[おな]じ服装[ふくそう]をすること", "Clothing is not mentioned."),
        ],
        ["はっきり言わなくても、相手の気持ちや場の雰囲気を察して行動する力のことだ"],
        "The essay defines the phrase in its second sentence.",
      ),
      q(
        "q2",
        "underline",
        "「①議論[ぎろん]が深[ふか]まり」とあるが、それはなぜか。",
        [
          no("外国[がいこく]から来[き]た同僚[どうりょう]が、会議[かいぎ]の進[すす]め方[かた]を変[か]えたから", "She didn't change how meetings were run; she spoke up."),
          yes("同僚[どうりょう]が疑問[ぎもん]を口[くち]にしたことで、ほかの人[ひと]も意見[いけん]を言[い]い始[はじ]めたから", "Right: once she raised her doubts, others who felt the same began to speak."),
          no("反対[はんたい]意見[いけん]のある人[ひと]が、会議[かいぎ]に出[で]なくなったから", "Nobody stopped attending."),
          no("計画[けいかく]の問題[もんだい]点[てん]を、上司[じょうし]が説明[せつめい]したから", "No boss explains anything."),
        ],
        ["彼女が率直に疑問を口にすると、実は同じことを感じていた人が次々に発言し始めた"],
        "The sentence before explains it: her frank question let others voice the same concerns.",
        { quote: "議論が深まり", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("空気[くうき]を読[よ]むことは、仕事[しごと]の邪魔[じゃま]になるのでやめるべきだ。", "The writer says it helps avoid needless conflict."),
          no("会議[かいぎ]では、できるだけ対立[たいりつ]を避[さ]けるべきだ。", "Avoiding all conflict leads to nobody saying what they think."),
          yes("相手[あいて]に配慮[はいりょ]しながらも、言[い]うべきことは言[い]うことが大切[たいせつ]だ。", "Right: say what needs saying, with consideration for others."),
          no("外国[がいこく]から来[き]た人[ひと]のように、空気[くうき]を読[よ]まずに話[はな]すべきだ。", "The writer wants both: consideration and honesty."),
        ],
        ["相手への配慮を忘れずに、言うべきことは言うことだろう"],
        "The last paragraph balances the two: keep consideration for others, but say what must be said.",
      ),
    ],
    glossary: [gloss("率直", "そっちょく", "frank; candid"), gloss("配慮", "はいりょ", "consideration; thoughtfulness"), gloss("上司", "じょうし", "boss; superior")],
  }),

  passage({
    slug: "n2-mid-09-helping-after-disasters",
    level: "N2",
    format: "mid",
    mock: 3,
    title: "Help that helps",
    titleJa: "支援[しえん]の第一歩[だいいっぽ]",
    purpose: "Read an essay about disaster volunteers and find out what the writer thinks helpers should do first.",
    genre: "essay",
    segments: [
      para(
        "大[おお]きな災害[さいがい]が起[お]きると、多[おお]くのボランティアが被災[ひさい]地[ち]に駆[か]けつける。困[こま]っている人[ひと]の力[ちから]になりたいという気持[きも]ちは、何[なに]より尊[とうと]いものだ。しかし、その気持[きも]ちだけで行動[こうどう]すると、かえって迷惑[めいわく]をかけてしまうことがある。",
        "When a major disaster strikes, many volunteers rush to the affected area. Wanting to help people in trouble is a precious thing above all. But acting on that feeling alone can end up causing trouble instead.",
      ),
      para(
        "数[すう]年[ねん]前[まえ]、私[わたし]は大雨[おおあめ]の被害[ひがい]を受[う]けた町[まち]で、片付[かたづ]けの手伝[てつだ]いをした。現地[げんち]では、食[た]べ物[もの]も泊[と]まる場所[ばしょ]も不足[ふそく]していた。それなのに、自分[じぶん]の食事[しょくじ]や寝[ね]る場所[ばしょ]を用意[ようい]せずに来[き]たボランティアがいて、地元[じもと]の人[ひと]たちがその世話[せわ]までしなければならなかったという。また、必要[ひつよう]とされていない物資[ぶっし]が大量[たいりょう]に送[おく]られ、置[お]き場所[ばしょ]に困[こま]ったという話[はなし]も聞[き]いた。",
        "A few years ago I helped clear up in a town hit by heavy rain. Food and places to stay were short there. Even so, I heard that some volunteers came without arranging their own meals or somewhere to sleep, and local people had to look after them as well. I also heard that large amounts of supplies nobody needed were sent, and people didn't know where to put them.",
      ),
      para(
        "支援[しえん]をする側[がわ]に求[もと]められるのは、まず現地[げんち]の状況[じょうきょう]を知[し]ることだ。今[いま]、何[なに]が足[た]りないのか、自分[じぶん]には何[なに]ができるのかを確[たし]かめてから行動[こうどう]すれば、支援[しえん]は本当[ほんとう]に役立[やくだ]つものになる。被災[ひさい]地[ち]に行[い]くことだけが支援[しえん]ではない。必要[ひつよう]とされているのがお金[かね]なら、寄付[きふ]という形[かたち]で力[ちから]になることもできる。相手[あいて]の立場[たちば]に立[た]って考[かんが]えることこそ、支援[しえん]の第一歩[だいいっぽ]なのだと思[おも]う。",
        "What is asked of those who help is, first of all, to learn the situation on the ground. If you act after checking what is lacking now and what you can do, your help becomes truly useful. Going to the disaster area is not the only way to help. If money is what is needed, you can help in the form of a donation. I think putting yourself in the other person's position is the very first step in helping.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①かえって迷惑[めいわく]をかけてしまう」とあるが、その例[れい]として挙[あ]げられているのはどれか。",
        [
          no("ボランティアが、片付[かたづ]けの方法[ほうほう]を知[し]らなかったこと", "Skill at clearing up is not mentioned."),
          no("ボランティアの数[かず]が、足[た]りなかったこと", "Numbers are not the problem described."),
          yes("食事[しょくじ]や寝[ね]る場所[ばしょ]を用意[ようい]せずに来[き]て、地元[じもと]の人[ひと]に世話[せわ]をさせたこと", "Right: local people had to look after volunteers who came unprepared."),
          no("地元[じもと]の人[ひと]が、ボランティアの手伝[てつだ]いを断[ことわ]ったこと", "Nobody refused help."),
        ],
        ["自分の食事や寝る場所を用意せずに来たボランティアがいて、地元の人たちがその世話までしなければならなかった"],
        "The next paragraph gives the example: unprepared volunteers became a burden on local people.",
        { quote: "かえって迷惑をかけてしまう", label: "①" },
      ),
      q(
        "q2",
        "content",
        "筆者[ひっしゃ]によると、支援[しえん]をする人[ひと]がまずすべきことは何[なに]か。",
        [
          no("できるだけ早[はや]く被災[ひさい]地[ち]に行[い]くこと", "Going there is not the only form of help, and it isn't the first step."),
          no("必要[ひつよう]な物資[ぶっし]を、できるだけたくさん送[おく]ること", "Unneeded supplies in large amounts caused problems."),
          no("自分[じぶん]の得意[とくい]なことを、地元[じもと]の人[ひと]に伝[つた]えること", "The writer asks helpers to learn the situation first."),
          yes("現地[げんち]の状況[じょうきょう]を知[し]り、何[なに]が必要[ひつよう]かを確[たし]かめること", "Right: まず現地の状況を知ることだ."),
        ],
        ["支援をする側に求められるのは、まず現地の状況を知ることだ"],
        "The last paragraph names the first step: learn what the situation on the ground is.",
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("被災[ひさい]地[ち]に行[い]かない支援[しえん]には、あまり意味[いみ]がない。", "The writer says donations can help too."),
          yes("相手[あいて]の立場[たちば]に立[た]って、何[なに]が本当[ほんとう]に役立[やくだ]つかを考[かんが]えて支援[しえん]するべきだ。", "Right: putting yourself in their position is the first step."),
          no("ボランティアは、迷惑[めいわく]になるので被災[ひさい]地[ち]に行[い]くべきではない。", "The writer values volunteers; only unprepared ones cause trouble."),
          no("災害[さいがい]のときは、物資[ぶっし]よりお金[かね]を送[おく]るほうがよい。", "Money is mentioned only as an option if it is what's needed."),
        ],
        ["相手の立場に立って考えることこそ、支援の第一歩なのだと思う"],
        "The essay ends on its view: help starts from thinking about what the people affected actually need.",
      ),
    ],
    glossary: [gloss("被災地", "ひさいち", "disaster-stricken area"), gloss("物資", "ぶっし", "supplies; goods"), gloss("災害", "さいがい", "disaster"), gloss("片付け", "かたづけ", "clearing up"), gloss("地元", "じもと", "local (area)"), gloss("側", "がわ", "side")],
  }),
];
