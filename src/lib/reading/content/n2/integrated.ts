/**
 * N2 統合理解 — two texts on one topic, about 600字 together (accepted
 * 480–720), two comparison questions each. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N2_INTEGRATED = [
  passage({
    slug: "n2-integrated-01-phones-for-children",
    level: "N2",
    format: "integrated",
    mock: 1,
    title: "Smartphones for primary-school children?",
    titleJa: "小学生[しょうがくせい]にスマートフォンは必要[ひつよう]か",
    purpose: "Compare two opinions on giving smartphones to primary-school children.",
    genre: "opinion",
    segments: [
      para(
        "小学生[しょうがくせい]にスマートフォンを持[も]たせることに、私[わたし]は賛成[さんせい]だ。共働[ともばたら]きの家庭[かてい]が増[ふ]え、子[こ]どもが一人[ひとり]で過[す]ごす時間[じかん]は長[なが]くなっている。何[なに]かあったときにすぐ連絡[れんらく]が取[と]れるのは、親[おや]にとって大[おお]きな安心[あんしん]である。位置[いち]情報[じょうほう]を確認[かくにん]できる機能[きのう]を使[つか]えば、子[こ]どもがどこにいるかも分[わ]かる。また、地図[ちず]アプリを使[つか]えば、初[はじ]めての場所[ばしょ]にも一人[ひとり]で行[い]けるようになる。もちろん、使[つか]いすぎやインターネット上[じょう]のトラブルは心配[しんぱい]だ。しかし、使[つか]える時間[じかん]やアプリを親[おや]が制限[せいげん]すれば、ある程度[ていど]は防[ふせ]げる。危[あぶ]ないからと取[と]り上[あ]げるより、正[ただ]しい使[つか]い方[かた]を早[はや]いうちから教[おし]えるほうが大切[たいせつ]ではないか。",
        "I am in favour of letting primary-school children have smartphones. With more families where both parents work, children spend longer on their own. Being able to get in touch at once if anything happens is a great reassurance for parents. With a location feature you can also see where your child is. And with a map app, children can go to new places on their own. Of course, overuse and trouble online are worries. But if parents limit the time and the apps that can be used, those can be prevented to some extent. Isn't teaching the right way to use one from an early age more important than taking it away because it's dangerous?",
        "A",
      ),
      para(
        "小学生[しょうがくせい]のうちは、スマートフォンを持[も]たせる必要[ひつよう]はないと思[おも]う。確[たし]かに、緊急[きんきゅう]時[じ]の連絡[れんらく]手段[しゅだん]としては便利[べんり]だ。だが、それなら通話[つうわ]や位置[いち]の確認[かくにん]だけができる子[こ]ども向[む]けの携帯[けいたい]電話[でんわ]で十分[じゅうぶん]だ。スマートフォンを持[も]つと、子[こ]どもはゲームや動画[どうが]に夢中[むちゅう]になり、勉強[べんきょう]や睡眠[すいみん]の時間[じかん]が削[けず]られてしまう。また、友達[ともだち]とのやり取[と]りが原因[げんいん]で、トラブルに巻[ま]き込[こ]まれることもある。スマートフォンに頼[たよ]りすぎると、自分[じぶん]で考[かんが]える力[ちから]が育[そだ]たないという指摘[してき]もある。親[おや]が使[つか]い方[かた]を制限[せいげん]するといっても、子[こ]どもは大人[おとな]の知[し]らない方法[ほうほう]を簡単[かんたん]に見[み]つけてしまうものだ。持[も]たせるのは、自分[じぶん]で使[つか]い方[かた]を判断[はんだん]できる年齢[ねんれい]になってからでも遅[おそ]くない。",
        "I don't think primary-school children need smartphones. It's true they are convenient for contacting someone in an emergency. But for that, a children's mobile phone that can only make calls and show location is enough. With a smartphone, children become absorbed in games and videos, and time for study and sleep gets cut. They can also get caught up in trouble arising from exchanges with friends. Some also point out that relying too much on smartphones keeps children from learning to think for themselves. Even if parents limit how it's used, children easily find ways adults don't know about. It isn't too late to give them one once they are old enough to judge for themselves how to use it.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "スマートフォンの便利[べんり]さについて、ＡとＢはどのように述[の]べているか。",
        [
          no("ＡもＢも、勉強[べんきょう]に役立[やくだ]つと述[の]べている。", "Study is mentioned only in B, as something smartphones cut into."),
          no("Ａは連絡[れんらく]に便利[べんり]だと述[の]べ、Ｂは便利[べんり]な点[てん]はないと述[の]べている。", "B also admits they are convenient in an emergency."),
          no("Ａは位置[いち]情報[じょうほう]の機能[きのう]が便利[べんり]だと述[の]べ、Ｂはゲームが楽[たの]しめる点[てん]が便利[べんり]だと述[の]べている。", "B treats games as a problem, not a benefit."),
          yes("ＡもＢも、急[きゅう]な連絡[れんらく]のときに便利[べんり]だと認[みと]めている。", "Right: A values getting in touch at once; B admits they are convenient in emergencies."),
        ],
        ["何かあったときにすぐ連絡が取れるのは、親にとって大きな安心である", "緊急時の連絡手段としては便利だ"],
        "Both texts agree on one benefit — contact in an emergency — though B thinks a simpler phone would do.",
      ),
      q(
        "q2",
        "compare",
        "親[おや]が使[つか]い方[かた]を制限[せいげん]することについて、ＡとＢはどのように考[かんが]えているか。",
        [
          yes("Ａは制限[せいげん]すればある程度[ていど]問題[もんだい]を防[ふせ]げると考[かんが]え、Ｂは制限[せいげん]しても十分[じゅうぶん]ではないと考[かんが]えている。", "Right: A says limits prevent problems to some extent; B says children find ways round them."),
          no("ＡもＢも、制限[せいげん]すれば問題[もんだい]は起[お]きないと考[かんが]えている。", "B doubts that limits work."),
          no("Ａは制限[せいげん]するべきではないと考[かんが]え、Ｂは制限[せいげん]するべきだと考[かんが]えている。", "It is A who proposes limits."),
          no("ＡもＢも、制限[せいげん]は子[こ]どもにとって不公平[ふこうへい]だと考[かんが]えている。", "Fairness is not discussed."),
        ],
        ["使える時間やアプリを親が制限すれば、ある程度は防げる", "親が使い方を制限するといっても、子どもは大人の知らない方法を簡単に見つけてしまうものだ"],
        "A trusts parental limits to help; B thinks children will get round them.",
      ),
    ],
    glossary: [gloss("共働き", "ともばたらき", "both parents working"), gloss("制限", "せいげん", "limit; restriction"), gloss("指摘", "してき", "pointing out")],
  }),

  passage({
    slug: "n2-integrated-02-four-day-week",
    level: "N2",
    format: "integrated",
    mock: 2,
    title: "A four-day working week",
    titleJa: "週休[しゅうきゅう]3日[か]制[せい]",
    purpose: "Compare two opinions on the four-day working week.",
    genre: "opinion",
    segments: [
      para(
        "週休[しゅうきゅう]3日[か]制[せい]を導入[どうにゅう]する企業[きぎょう]が少[すこ]しずつ増[ふ]えている。私[わたし]はこの流[なが]れを歓迎[かんげい]したい。休[やす]みが一日[いちにち]増[ふ]えれば、家族[かぞく]と過[す]ごしたり、趣味[しゅみ]や勉強[べんきょう]に時間[じかん]を使[つか]ったりすることができる。心[こころ]と体[からだ]を十分[じゅうぶん]に休[やす]めることで、働[はたら]く日[ひ]の集中[しゅうちゅう]力[りょく]も高[たか]まるだろう。社員[しゃいん]が仕事[しごと]以外[いがい]の経験[けいけん]を積[つ]むことは、新[あたら]しい発想[はっそう]にもつながる。実際[じっさい]、導入[どうにゅう]した企業[きぎょう]の中[なか]には、労働[ろうどう]時間[じかん]が減[へ]ったにもかかわらず、生産[せいさん]性[せい]が上[あ]がったという例[れい]もあるそうだ。人手[ひとで]不足[ふそく]が続[つづ]く中[なか]、働[はたら]きやすい環境[かんきょう]を整[ととの]えることは、優秀[ゆうしゅう]な人材[じんざい]を集[あつ]めることにもつながるはずだ。子育[こそだ]てや介護[かいご]をしながら働[はたら]く人[ひと]にとっても、続[つづ]けやすい働[はたら]き方[かた]になるだろう。",
        "Companies introducing a four-day week are gradually increasing. I welcome this trend. With one more day off, you can spend time with your family or on hobbies and study. Resting body and mind properly should also improve concentration on working days. Staff gaining experience outside work also leads to new ideas. In fact, among companies that have introduced it, there are said to be cases where productivity rose even though working hours fell. With labour shortages continuing, creating a good working environment should also help attract talented people. It should also be an easier way of working to keep up for people raising children or caring for relatives.",
        "A",
      ),
      para(
        "週休[しゅうきゅう]3日[か]制[せい]には魅力[みりょく]もあるが、すべての職場[しょくば]に向[む]いているとは言[い]えない。例[たと]えば、医療[いりょう]や介護[かいご]、小売[こう]りなど、毎日[まいにち]人[じん]がいなければならない仕事[しごと]では、休[やす]みを増[ふ]やせば、その分[ぶん]人[じん]を増[ふ]やす必要[ひつよう]がある。人手[ひとで]が足[た]りない中[なか]で、それは簡単[かんたん]ではない。また、休[やす]みが増[ふ]えても仕事[しごと]の量[りょう]が変[か]わらなければ、残[のこ]りの4日間[かかん]の負担[ふたん]が重[おも]くなるだけだ。実際[じっさい]、制度[せいど]を取[と]り入[い]れたものの、仕事[しごと]が終[お]わらず、休[やす]みの日[ひ]に家[いえ]で働[はたら]く人[ひと]が増[ふ]えた職場[しょくば]もあると聞[き]く。さらに、給料[きゅうりょう]が減[へ]る制度[せいど]であれば、生活[せいかつ]が苦[くる]しくなる人[ひと]もいるだろう。導入[どうにゅう]するなら、仕事[しごと]の内容[ないよう]に合[あ]わせて、無理[むり]のない形[かたち]を考[かんが]える必要[ひつよう]がある。",
        "The four-day week has its attractions, but it can't be said to suit every workplace. In jobs where people must be there every day, such as medicine, care work and retail, more days off means more staff are needed. With people already in short supply, that isn't easy. Also, if days off increase but the amount of work stays the same, the burden of the remaining four days just gets heavier. In fact, I hear of workplaces that adopted the system only to find more people working at home on their days off because the work wasn't finished. What's more, if the system cuts pay, some people's lives will become harder. If it is introduced, a workable form suited to the nature of the job needs to be considered.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "ＡとＢは、人手[ひとで]不足[ふそく]とのかかわりについてどのように述[の]べているか。",
        [
          no("ＡもＢも、週休[しゅうきゅう]3日[か]制[せい]にすれば人手[ひとで]不足[ふそく]が解消[かいしょう]されると述[の]べている。", "B sees the labour shortage as an obstacle, not something the system solves."),
          yes("Ａは人材[じんざい]を集[あつ]めるのに役立[やくだ]つと述[の]べ、Ｂは人手[ひとで]不足[ふそく]の職場[しょくば]では導入[どうにゅう]が難[むずか]しいと述[の]べている。", "Right: A links it to attracting talent; B says hiring the extra staff needed is hard."),
          no("Ａは人手[ひとで]不足[ふそく]に触[ふ]れていないが、Ｂは人手[ひとで]不足[ふそく]が原因[げんいん]で給料[きゅうりょう]が減[へ]ると述[の]べている。", "A does mention the labour shortage, and B doesn't link it to pay."),
          no("ＡもＢも、人手[ひとで]不足[ふそく]の職場[しょくば]から導入[どうにゅう]すべきだと述[の]べている。", "B says the opposite for such workplaces."),
        ],
        ["人手不足が続く中、働きやすい環境を整えることは、優秀な人材を集めることにもつながるはずだ", "人手が足りない中で、それは簡単ではない"],
        "Both mention the labour shortage but draw opposite conclusions from it.",
      ),
      q(
        "q2",
        "compare",
        "週休[しゅうきゅう]3日[か]制[せい]について、ＡとＢの考[かんが]えに合[あ]うものはどれか。",
        [
          no("ＡもＢも、すぐにすべての企業[きぎょう]で導入[どうにゅう]するべきだと考[かんが]えている。", "B says it doesn't suit every workplace."),
          no("Ａは生産[せいさん]性[せい]が下[さ]がると考[かんが]え、Ｂは生産[せいさん]性[せい]が上[あ]がると考[かんが]えている。", "A cites cases where productivity rose; B doesn't discuss productivity."),
          yes("Ａは導入[どうにゅう]に賛成[さんせい]しているが、Ｂは職場[しょくば]に合[あ]った形[かたち]で慎重[しんちょう]に導入[どうにゅう]すべきだと考[かんが]えている。", "Right: A welcomes it; B wants a workable form suited to each job."),
          no("ＡもＢも、給料[きゅうりょう]が減[へ]るので反対[はんたい]している。", "A is in favour; B mentions pay cuts only as one risk."),
        ],
        ["私はこの流れを歓迎したい", "導入するなら、仕事の内容に合わせて、無理のない形を考える必要がある"],
        "A welcomes the trend outright; B is cautious and wants it adapted to the job.",
      ),
    ],
    glossary: [gloss("週休3日制", "しゅうきゅうみっかせい", "four-day working week"), gloss("生産性", "せいさんせい", "productivity"), gloss("介護", "かいご", "(nursing) care"), gloss("人材", "じんざい", "talented people; personnel"), gloss("小売り", "こうり", "retail"), gloss("負担", "ふたん", "burden")],
  }),

  passage({
    slug: "n2-integrated-03-buy-or-rent",
    level: "N2",
    format: "integrated",
    mock: 3,
    title: "Buy or rent?",
    titleJa: "家[いえ]は買[か]うべきか",
    purpose: "Compare two opinions on buying or renting a home.",
    genre: "opinion",
    segments: [
      para(
        "仕事[しごと]や家族[かぞく]の状況[じょうきょう]が変[か]わりやすい若[わか]いうちは、賃貸[ちんたい]でもいいだろう。しかし、住[す]む町[まち]が決[き]まったら、家[いえ]は買[か]うべきだと私[わたし]は考[かんが]える。家賃[やちん]を払[はら]い続[つづ]けても、自分[じぶん]のものにはならない。一方[いっぽう]、ローンを返[かえ]し終[お]えれば、家[いえ]は自分[じぶん]の財産[ざいさん]として残[のこ]る。年[とし]を取[と]って収入[しゅうにゅう]が減[へ]ったとき、住[す]む場所[ばしょ]の心配[しんぱい]がないのは大[おお]きな安心[あんしん]だ。また、持[も]ち家[いえ]なら、壁[かべ]の色[いろ]を変[か]えたり、部屋[へや]の形[かたち]を変[か]えたりと、自分[じぶん]の好[す]きなように手[て]を入[い]れることができる。賃貸[ちんたい]住宅[じゅうたく]では、こうした自由[じゆう]はなかなか認[みと]められない。長[なが]く住[す]む予定[よてい]があるのなら、買[か]ったほうが結局[けっきょく]は得[とく]ではないだろうか。",
        "While you are young and your job or family situation may change, renting is fine. But once you have settled on a town, I think you should buy a home. However long you pay rent, the place never becomes yours. But once the loan is paid off, the house remains as your property. When you get older and your income falls, not having to worry about somewhere to live is a great reassurance. Also, in your own home you can change the colour of the walls or the layout of the rooms — alter it however you like. In rented housing such freedom is seldom allowed. If you plan to live somewhere a long time, isn't buying cheaper in the end?",
        "A",
      ),
      para(
        "私[わたし]は賃貸[ちんたい]住宅[じゅうたく]に住[す]み続[つづ]けるつもりだ。家[いえ]を買[か]えば、何[なん]十[じゅう]年[ねん]もローンを返[かえ]し続[つづ]けなければならない。その間[かん]に転勤[てんきん]や家族[かぞく]の事情[じじょう]で引[ひ]っ越[こ]すことになっても、簡単[かんたん]には動[うご]けない。賃貸[ちんたい]なら、その時々[ときどき]の生活[せいかつ]に合[あ]わせて住[す]む場所[ばしょ]を選[えら]べる。また、持[も]ち家[いえ]には、修理[しゅうり]の費用[ひよう]や税金[ぜいきん]もかかる。買[か]えば得[とく]だと言[い]われるが、こうした費用[ひよう]まで含[ふく]めて計算[けいさん]すると、必[かなら]ずしもそうとは言[い]えない。もちろん、同[おな]じ土地[とち]に一生[いっしょう]住[す]むと決[き]めている人[ひと]なら、買[か]うことにも意味[いみ]があるだろう。だが私[わたし]にとっては、一[ひと]つの場所[ばしょ]に縛[しば]られない身軽[みがる]さが、お金[かね]には代[か]えられない価値[かち]を持[も]っている。",
        "I intend to keep living in rented housing. If you buy a house, you have to keep paying off a loan for decades. Even if you have to move during that time because of a transfer or family circumstances, you can't move easily. When renting, you can choose where to live to suit your life at each stage. Also, owning a home brings repair costs and taxes. People say buying is cheaper, but if you include such costs in the calculation, that isn't necessarily so. Of course, for someone who has decided to live in the same place for life, buying may make sense. But for me, the lightness of not being tied to one place has a value money can't replace.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "ＡとＢは、家[いえ]を買[か]うことにかかるお金[かね]について、どのように述[の]べているか。",
        [
          yes("Ａは最終[さいしゅう]的[てき]には得[とく]だと述[の]べ、Ｂは修理[しゅうり]費[ひ]や税金[ぜいきん]を含[ふく]めると得[とく]とは限[かぎ]らないと述[の]べている。", "Right: A thinks buying pays in the end; B counts repairs and taxes and disagrees."),
          no("ＡもＢも、ローンを返[かえ]せば得[とく]になると述[の]べている。", "B doubts that buying is cheaper."),
          no("Ａは修理[しゅうり]費[ひ]がかかると述[の]べ、Ｂは家賃[やちん]のほうが高[たか]いと述[の]べている。", "It is B who mentions repair costs, and B doesn't call rent more expensive."),
          no("ＡもＢも、お金[かね]のことより住[す]みやすさが大切[たいせつ]だと述[の]べている。", "Both discuss money; A in particular argues buying is cheaper."),
        ],
        ["長く住む予定があるのなら、買ったほうが結局は得ではないだろうか", "こうした費用まで含めて計算すると、必ずしもそうとは言えない"],
        "A ends by calling buying cheaper in the end; B says that isn't necessarily true once all costs are counted.",
      ),
      q(
        "q2",
        "compare",
        "ＡとＢが、それぞれ大切[たいせつ]だと考[かんが]えていることは何[なに]か。",
        [
          no("Ａは自由[じゆう]に引[ひ]っ越[こ]せること、Ｂは家[いえ]に手[て]を入[い]れられること", "These are swapped: A values altering the home, B values being able to move."),
          no("ＡもＢも、将来[しょうらい]の収入[しゅうにゅう]を増[ふ]やすこと", "Neither text is about raising income."),
          no("Ａは家族[かぞく]の意見[いけん]、Ｂは仕事[しごと]の都合[つごう]", "Neither is presented as the main value."),
          yes("Ａは年[とし]を取[と]ってからの住[す]まいの安心[あんしん]、Ｂは一[ひと]つの場所[ばしょ]に縛[しば]られない身軽[みがる]さ", "Right: A stresses security in old age; B the freedom of not being tied down."),
        ],
        ["年を取って収入が減ったとき、住む場所の心配がないのは大きな安心だ", "一つの場所に縛られない身軽さが、お金には代えられない価値を持っている"],
        "A values security later in life; B values the freedom of being able to move.",
      ),
    ],
    glossary: [gloss("賃貸住宅", "ちんたいじゅうたく", "rented housing"), gloss("財産", "ざいさん", "property; assets"), gloss("身軽さ", "みがるさ", "lightness; freedom from ties"), gloss("転勤", "てんきん", "job transfer")],
  }),
];
