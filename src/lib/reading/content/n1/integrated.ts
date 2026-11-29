/**
 * N1 統合理解 — two texts that overlap but differ, about 600字 together
 * (accepted 480–720), three questions each. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N1_INTEGRATED = [
  passage({
    slug: "n1-integrated-01-homework",
    level: "N1",
    format: "integrated",
    mock: 1,
    title: "Is homework necessary?",
    titleJa: "宿題[しゅくだい]は必要[ひつよう]か",
    purpose: "Compare two views on homework for primary-school children.",
    genre: "opinion",
    segments: [
      para(
        "小学校[しょうがっこう]の宿題[しゅくだい]を廃止[はいし]する学校[がっこう]が出[で]てきている。私[わたし]はこの動[うご]きにおおむね賛成[さんせい]だ。決[き]まった量[りょう]のドリルを毎日[まいにち]こなすだけの宿題[しゅくだい]は、学[まな]ぶ意欲[いよく]をかえって奪[うば]いかねない。しかも、家庭[かてい]の状況[じょうきょう]によって、宿題[しゅくだい]を見[み]てもらえる子[こ]とそうでない子[こ]の差[さ]が開[ひら]きやすい。教員[きょういん]が毎日[まいにち]大量[たいりょう]の宿題[しゅくだい]を確認[かくにん]する負担[ふたん]も小[ちい]さくない。学習[がくしゅう]の機会[きかい]の公平[こうへい]さという点[てん]からも、基礎[きそ]的[てき]な練習[れんしゅう]は授業[じゅぎょう]の中[なか]で済[す]ませるべきだろう。ただし、家庭[かてい]での学[まな]びをすべて否定[ひてい]するわけではない。子[こ]どもが自分[じぶん]で興味[きょうみ]を持[も]ったことを調[しら]べるような、自由[じゆう]な課題[かだい]であれば、むしろ積極[せっきょく]的[てき]に取[と]り入[い]れてよいと思[おも]う。",
        "Some schools are abolishing homework in primary school. I broadly agree with this move. Homework that consists of nothing but getting through a set amount of drills every day may in fact rob children of the will to learn. Moreover, depending on the family's circumstances, the gap tends to widen between children who get help with homework and those who don't. The burden on teachers of checking large amounts of homework every day is not small either. From the point of view of fair learning opportunities, basic practice should be finished in class. That said, I don't reject learning at home altogether. Free assignments in which children look into things they have become interested in themselves could, if anything, be actively adopted.",
        "A",
      ),
      para(
        "宿題[しゅくだい]の廃止[はいし]には慎重[しんちょう]であるべきだと考[かんが]える。学[まな]んだことを定着[ていちゃく]させるには、時間[じかん]をおいて繰[く]り返[かえ]し練習[れんしゅう]することが欠[か]かせない。授業[じゅぎょう]時間[じかん]だけでそれを確保[かくほ]するのは、現実[げんじつ]には難[むずか]しい。家[いえ]で机[つくえ]に向[む]かう習慣[しゅうかん]を身[み]につけることにも、一定[いってい]の意味[いみ]があるだろう。とはいえ、現在[げんざい]の宿題[しゅくだい]に問題[もんだい]がないわけではない。量[りょう]ばかりが多[おお]く、一人一人[ひとりひとり]の理解[りかい]度[ど]に合[あ]っていない課題[かだい]は、確[たし]かに子[こ]どもを疲[つか]れさせるだけだ。家庭[かてい]の支援[しえん]に差[さ]があることも見過[みす]ごせない。必要[ひつよう]なのは、宿題[しゅくだい]をなくすことではなく、子[こ]どもの状況[じょうきょう]に応[おう]じて内容[ないよう]と量[りょう]を見直[みなお]すことではないだろうか。",
        "I think we should be cautious about abolishing homework. To make what has been learned stick, repeated practice spaced over time is essential. Securing that within lesson time alone is, in reality, difficult. Getting into the habit of sitting down to study at home also has a certain value. That said, it is not as though current homework has no problems. Assignments that are heavy on quantity and don't match each child's level of understanding certainly do nothing but tire children. The differences in support at home cannot be overlooked either. What is needed may not be getting rid of homework but reviewing its content and amount according to each child's situation.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "ＡとＢが共通[きょうつう]して問題[もんだい]だと考[かんが]えていることは何[なに]か。",
        [
          no("授業[じゅぎょう]の時間[じかん]が足[た]りないこと", "Only B mentions lesson time, and as a reason to keep homework."),
          yes("家庭[かてい]の支援[しえん]の違[ちが]いによって、子[こ]どもの間[あいだ]に差[さ]が生[しょう]じること", "Right: A says the gap widens; B says differences in support can't be overlooked."),
          no("自由[じゆう]な課題[かだい]が、子[こ]どもを疲[つか]れさせること", "A recommends free assignments."),
          no("宿題[しゅくだい]をなくすと、学[まな]んだことが定着[ていちゃく]しないこと", "Only B says this."),
        ],
        ["宿題を見てもらえる子とそうでない子の差が開きやすい", "家庭の支援に差があることも見過ごせない"],
        "Both texts point to unequal support at home as a problem.",
      ),
      q(
        "q2",
        "compare",
        "宿題[しゅくだい]について、ＡとＢはどのような立場[たちば]をとっているか。",
        [
          no("ＡもＢも、宿題[しゅくだい]をすべてなくすべきだと考[かんが]えている。", "B is cautious about abolition; A keeps free assignments."),
          no("Ａは宿題[しゅくだい]を増[ふ]やすべきだと考[かんが]え、Ｂは減[へ]らすべきだと考[かんが]えている。", "Neither argues for more homework."),
          no("ＡもＢも、今[いま]の宿題[しゅくだい]には問題[もんだい]がないと考[かんが]えている。", "Both see problems."),
          yes("Ａは基礎[きそ]練習[れんしゅう]の宿題[しゅくだい]をやめて自由[じゆう]な課題[かだい]を勧[すす]め、Ｂは宿題[しゅくだい]を残[のこ]して内容[ないよう]と量[りょう]を見直[みなお]すべきだと考[かんが]えている。", "Right: A moves practice into class and favours free tasks; B keeps homework but tailors it."),
        ],
        ["基礎的な練習は授業の中で済ませるべきだろう", "必要なのは、宿題をなくすことではなく、子どもの状況に応じて内容と量を見直すことではないだろうか"],
        "Their positions overlap (both criticise drill-heavy homework) but differ on whether to keep it.",
      ),
      q(
        "q3",
        "content",
        "Ｂの筆者[ひっしゃ]が、宿題[しゅくだい]の廃止[はいし]に慎重[しんちょう]であるべきだと考[かんが]える理由[りゆう]は何[なに]か。",
        [
          yes("学[まな]んだことを定着[ていちゃく]させる練習[れんしゅう]を、授業[じゅぎょう]だけで十分[じゅうぶん]に行[おこな]うのは難[むずか]しいから", "Right: spaced repeated practice is essential and hard to fit into lessons."),
          no("宿題[しゅくだい]がないと、家庭[かてい]での学[まな]びがなくなってしまうから", "B doesn't argue this."),
          no("自由[じゆう]な課題[かだい]では、基礎[きそ]が身[み]につかないから", "Free assignments are A's proposal; B doesn't discuss them."),
          no("子[こ]どもたちが、宿題[しゅくだい]を望[のぞ]んでいるから", "Children's wishes are not mentioned."),
        ],
        ["学んだことを定着させるには、時間をおいて繰り返し練習することが欠かせない", "授業時間だけでそれを確保するのは、現実には難しい"],
        "B's reason: consolidation needs spaced practice, which lesson time alone can't provide.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-integrated-02-cashless",
    level: "N1",
    format: "integrated",
    mock: 2,
    title: "Going cashless",
    titleJa: "キャッシュレス化[か]をめぐって",
    purpose: "Compare two views on the spread of cashless payment.",
    genre: "opinion",
    segments: [
      para(
        "キャッシュレス決済[けっさい]の普及[ふきゅう]は、社会[しゃかい]全体[ぜんたい]にとって利点[りてん]が大[おお]きい。店[みせ]にとっては現金[げんきん]を数[かぞ]えたり保管[ほかん]したりする手間[てま]が省[はぶ]け、利用[りよう]者[しゃ]にとっても支払[しはら]いが速[はや]く、記録[きろく]が自動的[じどうてき]に残[のこ]るので家計[かけい]の管理[かんり]がしやすい。現金[げんきん]を扱[あつか]わないことで、盗難[とうなん]の危険[きけん]も減[へ]る。紙幣[しへい]や硬貨[こうか]を作[つく]り、運[はこ]ぶための社会[しゃかい]全体[ぜんたい]の費用[ひよう]も抑[おさ]えられる。もっとも、高齢[こうれい]者[しゃ]などスマートフォンの操作[そうさ]に慣[な]れていない人[ひと]が取[と]り残[のこ]されないよう、当面[とうめん]は現金[げんきん]も使[つか]える環境[かんきょう]を維持[いじ]し、使[つか]い方[かた]を学[まな]べる場[ば]を設[もう]けることが前提[ぜんてい]となるだろう。",
        "The spread of cashless payment brings great advantages to society as a whole. For shops, it saves the trouble of counting and storing cash; for users, payment is quick and records are kept automatically, which makes managing household finances easier. Not handling cash also reduces the risk of theft. Society's overall costs of making and transporting notes and coins can also be kept down. However, the premise must be that, for the time being, an environment where cash can still be used is maintained and places are set up where people can learn how to use it, so that people unused to smartphones, such as the elderly, are not left behind.",
        "A",
      ),
      para(
        "キャッシュレス化[か]が便利[べんり]であることは否定[ひてい]しない。だが、手放[てばな]しで推[お]し進[すす]めることには危[あや]うさがある。まず、いつ、どこで、何[なに]を買[か]ったかという情報[じょうほう]が企業[きぎょう]に集[あつ]まり続[つづ]けることになる。その情報[じょうほう]がどのように使[つか]われているのか、利用[りよう]者[しゃ]が把握[はあく]するのは容易[ようい]ではない。さらに、大[だい]規模[きぼ]な災害[さいがい]で停電[ていでん]や通信[つうしん]障害[しょうがい]が起[お]きれば、決済[けっさい]そのものができなくなる。実際[じっさい]、地震[じしん]の際[さい]に現金[げんきん]しか使[つか]えなかったという例[れい]もある。また、子[こ]どもが現金[げんきん]を手[て]に取[と]って使[つか]う経験[けいけん]は、お金[かね]の価値[かち]を学[まな]ぶ機会[きかい]にもなる。利便[りべん]性[せい]を享受[きょうじゅ]しつつも、現金[げんきん]という選択肢[せんたくし]を社会[しゃかい]に残[のこ]しておくことが、いざというときの備[そな]えになるはずだ。",
        "I don't deny that going cashless is convenient. But pushing it forward unreservedly carries risks. First, information about when, where and what we buy keeps accumulating with companies. It is not easy for users to grasp how that information is used. Furthermore, if a large disaster causes power cuts or communication failures, payment itself becomes impossible. In fact, there have been cases where only cash could be used during an earthquake. Also, children's experience of handling and using cash is a chance to learn the value of money. Enjoying the convenience while keeping the option of cash in society should serve as preparation for emergencies.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "現金[げんきん]について、ＡとＢはどのように考[かんが]えているか。",
        [
          yes("ＡもＢも、現金[げんきん]を使[つか]える状態[じょうたい]を残[のこ]しておくべきだと考[かんが]えている。", "Right: A for people unused to smartphones; B for privacy and emergencies."),
          no("Ａは現金[げんきん]をすぐになくすべきだと考[かんが]え、Ｂは残[のこ]すべきだと考[かんが]えている。", "A wants cash kept for the time being."),
          no("ＡもＢも、現金[げんきん]は不便[ふべん]なのでなくすべきだと考[かんが]えている。", "Neither proposes abolishing cash."),
          no("Ａは現金[げんきん]を残[のこ]すべきだと考[かんが]え、Ｂは現金[げんきん]は必要[ひつよう]ないと考[かんが]えている。", "B is the stronger defender of cash."),
        ],
        ["当面は現金も使える環境を維持し", "現金という選択肢を社会に残しておくことが、いざというときの備えになるはずだ"],
        "Both want cash to remain available, for different reasons.",
      ),
      q(
        "q2",
        "compare",
        "ＡとＢが、キャッシュレス化[か]の問題[もんだい]点[てん]として挙[あ]げていることはそれぞれ何[なに]か。",
        [
          no("Ａは盗難[とうなん]の危険[きけん]、Ｂは店[みせ]の手間[てま]", "A presents both as benefits of going cashless."),
          no("Ａは家計[かけい]の管理[かんり]の難[むずか]しさ、Ｂは支払[しはら]いの遅[おそ]さ", "A says cashless makes budgeting easier and payment faster."),
          yes("Ａは機器[きき]に慣[な]れない人[ひと]が取[と]り残[のこ]されること、Ｂは個人[こじん]の情報[じょうほう]の扱[あつか]いや災害[さいがい]時[じ]の弱[よわ]さ", "Right: A worries about people left behind; B about data and disasters."),
          no("ＡもＢも、企業[きぎょう]に情報[じょうほう]が集[あつ]まること", "Only B raises this."),
        ],
        ["スマートフォンの操作に慣れていない人が取り残されないよう", "その情報がどのように使われているのか、利用者が把握するのは容易ではない", "大規模な災害で停電や通信障害が起きれば、決済そのものができなくなる"],
        "A's concern is exclusion of the less tech-savvy; B's are data use and fragility in disasters.",
      ),
      q(
        "q3",
        "content",
        "Ａの筆者[ひっしゃ]が述[の]べているキャッシュレス決済[けっさい]の利点[りてん]として、正[ただ]しいものはどれか。",
        [
          no("災害[さいがい]のときにも、確実[かくじつ]に支払[しはら]いができる。", "B says the opposite about disasters."),
          no("企業[きぎょう]が、利用[りよう]者[しゃ]の情報[じょうほう]を活用[かつよう]できる。", "A doesn't mention this."),
          no("高齢[こうれい]者[しゃ]が、スマートフォンに慣[な]れることができる。", "A sees this as a need, not a benefit."),
          yes("支払[しはら]いの記録[きろく]が自動[じどう]で残[のこ]り、家計[かけい]の管理[かんり]がしやすくなる。", "Right: records are kept automatically, making budgeting easier."),
        ],
        ["記録が自動的に残るので家計の管理がしやすい"],
        "Among A's listed advantages is automatic records that help household budgeting.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-integrated-03-machine-translation",
    level: "N1",
    format: "integrated",
    mock: 3,
    title: "Learning languages in the age of machine translation",
    titleJa: "機械[きかい]翻訳[ほんやく]の時代[じだい]の外国[がいこく]語[ご]学習[がくしゅう]",
    purpose: "Compare two views on whether foreign-language learning is still needed.",
    genre: "opinion",
    segments: [
      para(
        "機械[きかい]翻訳[ほんやく]の精度[せいど]は、ここ数[すう]年[ねん]で飛躍[ひやく]的[てき]に向上[こうじょう]した。旅行[りょこう]や日常[にちじょう]的[てき]なやり取[と]りであれば、もはや外国[がいこく]語[ご]を学[まな]ばなくても、それほど困[こま]ることはないだろう。限[かぎ]られた時間[じかん]を、すべての人[ひと]が長年[ながねん]の語学[ごがく]学習[がくしゅう]に費[つい]やす必要[ひつよう]があるのかは、改[あらた]めて問[と]われてよい。その時間[じかん]を、ほかの分野[ぶんや]の学[まな]びに充[あ]てるという選択[せんたく]もありうる。ただ、言語[げんご]にはその土地[とち]の文化[ぶんか]や考[かんが]え方[かた]が深[ふか]く刻[きざ]まれている。相手[あいて]の言葉[ことば]で直接[ちょくせつ]語[かた]り合[あ]う経験[けいけん]は、翻訳[ほんやく]を介[かい]したやり取[と]りとは質[しつ]の異[こと]なる理解[りかい]をもたらす。外国[がいこく]語[ご]学習[がくしゅう]は、全員[ぜんいん]に課[か]す義務[ぎむ]から、深[ふか]く関[かか]わりたい人[ひと]が選[えら]ぶ学[まな]びへと変[か]わっていくのではないか。",
        "The accuracy of machine translation has improved dramatically in the past few years. For travel and everyday exchanges, people will no longer have much trouble even without learning foreign languages. Whether everyone needs to spend limited time on years of language study may fairly be asked anew. One could choose to spend that time learning in other fields. Yet a language is deeply engraved with the culture and ways of thinking of its place. Talking directly in the other person's language brings understanding of a different quality from exchanges via translation. Foreign-language learning may change from a duty imposed on everyone into learning chosen by those who want to engage deeply.",
        "A",
      ),
      para(
        "機械[きかい]翻訳[ほんやく]が便利[べんり]になったからといって、外国[がいこく]語[ご]を学[まな]ぶ意義[いぎ]が薄[うす]れるわけではない。翻訳[ほんやく]は、文[ぶん]の意味[いみ]を別[べつ]の言語[げんご]に置[お]き換[か]えることはできても、言葉[ことば]の選[えら]び方[かた]に込[こ]められた微妙[びみょう]な感情[かんじょう]までは伝[つた]えきれない。また、翻訳[ほんやく]の結果[けっか]が正[ただ]しいかどうかを判断[はんだん]するには、結局[けっきょく]のところ、その言語[げんご]についての知識[ちしき]が必要[ひつよう]になる。さらに言[い]えば、外国[がいこく]語[ご]を学[まな]ぶことは、母語[ぼご]を客観[きゃっかん]的[てき]に見[み]つめ直[なお]す機会[きかい]にもなる。自分[じぶん]の言葉[ことば]では当[あ]たり前[まえ]だった区別[くべつ]が、別[べつ]の言語[げんご]にはないと知[し]るだけでも、物[もの]の見方[みかた]は広[ひろ]がる。すべての人[ひと]が通訳[つうやく]者[しゃ]のように話[はな]せる必要[ひつよう]はないが、基礎[きそ]的[てき]な学習[がくしゅう]は、今後[こんご]も多[おお]くの人[ひと]にとって意味[いみ]を持[も]ち続[つづ]けるだろう。",
        "Just because machine translation has become convenient doesn't mean learning foreign languages is less meaningful. Translation can replace the meaning of sentences with another language, but it cannot fully convey the subtle feelings contained in how words are chosen. Also, in the end, judging whether a translation is correct requires knowledge of that language. Furthermore, learning a foreign language is also a chance to look at one's mother tongue objectively. Just learning that a distinction taken for granted in one's own language does not exist in another broadens one's view of things. Not everyone needs to speak like an interpreter, but basic study will continue to mean something for many people.",
        "B",
      ),
    ],
    questions: [
      q(
        "q1",
        "compare",
        "ＡとＢのどちらにも述[の]べられていることは何[なに]か。",
        [
          no("機械[きかい]翻訳[ほんやく]は、日常[にちじょう]的[てき]なやり取[と]りには使[つか]えない。", "A says it is enough for everyday exchanges."),
          no("すべての人[ひと]が、長年[ながねん]外国[がいこく]語[ご]を学[まな]ぶべきだ。", "A questions this; B says not everyone must be fluent."),
          yes("翻訳[ほんやく]を通[とお]したやり取[と]りでは、伝[つた]わりきらないものがある。", "Right: A on direct understanding of culture; B on subtle feelings in word choice."),
          no("外国[がいこく]語[ご]を学[まな]ぶと、母語[ぼご]を見[み]つめ直[なお]すことができる。", "Only B says this."),
        ],
        ["相手の言葉で直接語り合う経験は、翻訳を介したやり取りとは質の異なる理解をもたらす", "言葉の選び方に込められた微妙な感情までは伝えきれない"],
        "Both texts see a limit to understanding via translation.",
      ),
      q(
        "q2",
        "compare",
        "外国[がいこく]語[ご]学習[がくしゅう]のこれからについて、ＡとＢはどのように考[かんが]えているか。",
        [
          no("ＡもＢも、外国[がいこく]語[ご]学習[がくしゅう]は不要[ふよう]になると考[かんが]えている。", "Both see continuing value."),
          no("Ａは全員[ぜんいん]が学[まな]ぶべきだと考[かんが]え、Ｂは希望[きぼう]者[しゃ]だけが学[まな]べばよいと考[かんが]えている。", "It is the other way round."),
          yes("Ａは学[まな]びたい人[ひと]が選[えら]ぶものになると考[かんが]え、Ｂは基礎[きそ]的[てき]な学習[がくしゅう]は多[おお]くの人[ひと]に意味[いみ]があると考[かんが]えている。", "Right: A sees it becoming an elective; B wants basic study for many."),
          no("ＡもＢも、通訳[つうやく]者[しゃ]のように話[はな]せることを目標[もくひょう]にすべきだと考[かんが]えている。", "B explicitly says that isn't necessary."),
        ],
        ["外国語学習は、全員に課す義務から、深く関わりたい人が選ぶ学びへと変わっていくのではないか", "基礎的な学習は、今後も多くの人にとって意味を持ち続けるだろう"],
        "A foresees language learning as a choice; B argues basic study still matters broadly.",
      ),
      q(
        "q3",
        "content",
        "Ｂの筆者[ひっしゃ]によると、翻訳[ほんやく]の結果[けっか]が正[ただ]しいかどうかを判断[はんだん]するために必要[ひつよう]なものは何[なに]か。",
        [
          no("より新[あたら]しい機械[きかい]翻訳[ほんやく]の技術[ぎじゅつ]", "B doesn't suggest better machines."),
          yes("その言語[げんご]についての知識[ちしき]", "Right: 結局のところ、その言語についての知識が必要になる."),
          no("通訳[つうやく]者[しゃ]に確認[かくにん]してもらうこと", "Not mentioned."),
          no("母語[ぼご]についての深[ふか]い理解[りかい]", "Mother tongue is a separate point in B."),
        ],
        ["翻訳の結果が正しいかどうかを判断するには、結局のところ、その言語についての知識が必要になる"],
        "B: to check a translation you need to know the language.",
      ),
    ],
    glossary: [],
  }),
];
