/**
 * N1 内容理解（長文） — about 1000字 (accepted 800–1200), four questions
 * each, ending with the writer's view or the gist. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N1_LONG = [
  passage({
    slug: "n1-long-01-grandfathers-watch",
    level: "N1",
    format: "long",
    mock: 1,
    title: "Grandfather's watch",
    titleJa: "祖父[そふ]の時計[とけい]",
    purpose: "Read a short story about repairing a watch and follow how the narrator's feelings change.",
    genre: "story",
    segments: [
      para(
        "祖父[そふ]の遺品[いひん]を整理[せいり]していたとき、机[つくえ]の引[ひ]き出[だ]しの奥[おく]から、古[ふる]びた腕時計[うでどけい]が出[で]てきた。文字[もじ]盤[ばん]のガラスには細[こま]かな傷[きず]が無数[むすう]に走[はし]り、針[はり]は3時[じ]10分[ぷん]を指[さ]したまま止[と]まっている。祖父[そふ]が毎朝[まいあさ]、出勤[しゅっきん]前[まえ]に必[かなら]ずねじを巻[ま]いていた時計[とけい]だと、母[はは]が教[おし]えてくれた。祖父[そふ]は口数[くちかず]の少[すく]ない人[ひと]で、私[わたし]はその時計[とけい]について何[なに]か聞[き]いたことは一[いち]度[ど]もなかった。手[て]のひらにのせると、思[おも]っていたよりずっと軽[かる]かった。",
        "When I was sorting through my grandfather's belongings, an old wristwatch turned up at the back of a desk drawer. Countless fine scratches ran across the glass of the dial, and the hands had stopped at ten past three. My mother told me it was the watch my grandfather had wound every morning without fail before leaving for work. My grandfather was a man of few words, and I had never once heard anything about the watch. When I placed it on my palm, it was much lighter than I had expected.",
      ),
      para(
        "直[なお]してもらおうと、駅[えき]の裏[うら]にある小[ちい]さな時計[とけい]店[てん]を訪[たず]ねた。白髪[はくはつ]の店主[てんしゅ]は、時計[とけい]を受[う]け取[と]ると、しばらく黙[だま]って裏[うら]蓋[ふた]の内側[うちがわ]を眺[なが]めていた。そして「これは、ずいぶん大事[だいじ]に使[つか]われてきた時計[とけい]ですね」と言[い]った。裏[うら]蓋[ふた]の内側[うちがわ]には、修理[しゅうり]のたびに職人[しょくにん]が刻[きざ]む小[ちい]さな印[しるし]が、いくつも並[なら]んでいたのだ。祖父[そふ]は、この一[ひと]つの時計[とけい]を、何[なん]十[じゅう]年[ねん]にもわたって直[なお]し続[つづ]けてきたのである。店主[てんしゅ]によれば、最[もっと]も古[ふる]い印[しるし]は、私[わたし]が生[う]まれるより前[まえ]のものだという。",
        "I took it to a small watch shop behind the station to have it repaired. The white-haired owner took the watch and silently studied the inside of the back cover for a while. Then he said, 'This watch has been used with great care.' Inside the back cover was a row of small marks, each scratched by a craftsman at every repair. My grandfather had kept this one watch repaired for decades. According to the owner, the oldest mark dated from before I was born.",
      ),
      para(
        "正直[しょうじき]に言[い]えば、私[わたし]はそれまで、祖父[そふ]の倹約[けんやく]ぶりを少[すこ]し煩[わずら]わしく思[おも]っていた。新[あたら]しいものを買[か]えばいいのに、と何[なん]度[ど]思[おも]ったか知[し]れない。破[やぶ]れた傘[かさ]を何[なん]度[ど]も縫[ぬ]い直[なお]して使[つか]う祖父[そふ]を、子[こ]どものころの私[わたし]は恥[は]ずかしいとさえ感[かん]じていた。けれども、並[なら]んだ印[しるし]を前[まえ]にして、私[わたし]は言葉[ことば]を失[うしな]った。そこにあったのは、物[もの]を惜[お]しむ気持[きも]ちというより、一度[いちど]手[て]にしたものと最後[さいご]まで付[つ]き合[あ]おうとする、祖父[そふ]なりの誠実[せいじつ]さだったように思[おも]えたのだ。",
        "To be honest, until then I had found my grandfather's frugality a little tiresome. I can't count how many times I had thought he should just buy something new. As a child I had even felt embarrassed by a grandfather who kept sewing up his torn umbrella to use again. But faced with the row of marks, I was lost for words. What I saw there seemed less a reluctance to spend than my grandfather's own kind of sincerity: staying with something he had taken up until the very end.",
      ),
      para(
        "2週間[しゅうかん]後[ご]、時計[とけい]は動[うご]くようになって戻[もど]ってきた。店主[てんしゅ]は、傷[きず]だらけのガラスも新[あたら]しいものに替[か]えられると言[い]ったが、私[わたし]はそれを断[ことわ]った。傷[きず]の一[ひと]つ一[ひと]つが、祖父[そふ]と過[す]ごした時間[じかん]の記録[きろく]のように思[おも]えたからだ。店主[てんしゅ]は小[ちい]さくうなずき、裏[うら]蓋[ふた]に新[あたら]しい印[しるし]を一[ひと]つ加[くわ]えた。「これで、あなたの代[だい]の最初[さいしょ]の印[しるし]です」と彼[かれ]は言[い]った。",
        "Two weeks later the watch came back working. The owner said he could also replace the scratched glass with new, but I declined. Each scratch seemed like a record of the time my grandfather had spent with it. The owner gave a small nod and added one new mark inside the back cover. 'There — that's the first mark of your generation,' he said.",
      ),
      para(
        "今[いま]、その時計[とけい]は私[わたし]の腕[うで]で時[とき]を刻[きざ]んでいる。毎朝[まいあさ]ねじを巻[ま]くたびに、私[わたし]は祖父[そふ]と同[おな]じ動作[どうさ]を繰[く]り返[かえ]していることに気[き]づく。時計[とけい]を受[う]け継[つ]ぐとは、単[たん]に物[もの]を譲[ゆず]り受[う]けることではなく、その物[もの]とともに生[い]きる姿勢[しせい]を受[う]け取[と]ることなのかもしれない。いつか私[わたし]も、この時計[とけい]を誰[だれ]かに手渡[てわた]す日[ひ]が来[く]るだろう。そのときまでに、裏[うら]蓋[ふた]の印[しるし]をもう少[すこ]し増[ふ]やしておきたいと思[おも]っている。",
        "Now the watch keeps time on my wrist. Every morning as I wind it, I notice I am repeating the same movement as my grandfather. Inheriting a watch may not simply mean receiving an object, but taking over a way of living with it. One day I too will hand this watch on to someone. By then, I would like to have added a few more marks inside its back cover.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "時計[とけい]店[てん]の店主[てんしゅ]が「ずいぶん大事[だいじ]に使[つか]われてきた時計[とけい]ですね」と言[い]ったのはなぜか。",
        [
          no("時計[とけい]に、傷[きず]がほとんどなかったから", "The glass was covered in scratches."),
          no("時計[とけい]が、とても高価[こうか]なものだったから", "Price is never mentioned."),
          no("時計[とけい]の針[はり]が、正[ただ]しい時刻[じこく]を指[さ]していたから", "The hands had stopped."),
          yes("裏[うら]蓋[ふた]の内側[うちがわ]に、何[なん]度[ど]も修理[しゅうり]された印[しるし]が残[のこ]っていたから", "Right: the marks scratched at each repair showed decades of care."),
        ],
        ["裏蓋の内側には、修理のたびに職人が刻む小さな印が、いくつも並んでいたのだ"],
        "The next sentence explains what the owner saw: a row of repair marks inside the back cover.",
      ),
      q(
        "q2",
        "underline",
        "「①私[わたし]は言葉[ことば]を失[うしな]った」とあるが、このときの「私[わたし]」の気持[きも]ちに最[もっと]も近[ちか]いものはどれか。",
        [
          yes("祖父[そふ]の倹約[けんやく]を煩[わずら]わしく思[おも]っていたが、そこに祖父[そふ]なりの誠実[せいじつ]さを感[かん]じて心[こころ]を動[うご]かされた。", "Right: the marks revealed sincerity where the narrator had seen only tiresome frugality."),
          no("祖父[そふ]が、時計[とけい]の修理[しゅうり]に多[おお]くのお金[かね]を使[つか]っていたことに腹[はら]を立[た]てた。", "There is no anger in the passage."),
          no("時計[とけい]がもう直[なお]らないと分[わ]かって、がっかりした。", "The watch is repaired two weeks later."),
          no("店主[てんしゅ]の言葉[ことば]の意味[いみ]が分[わ]からず、困[こま]ってしまった。", "The narrator understood what the marks meant."),
        ],
        ["それまで、祖父の倹約ぶりを少し煩わしく思っていた", "祖父なりの誠実さだったように思えたのだ"],
        "The paragraph contrasts the narrator's old irritation with the sincerity now seen in the marks.",
        { quote: "私は言葉を失った", label: "①" },
      ),
      q(
        "q3",
        "reason",
        "「私[わたし]」がガラスを新[あたら]しいものに替[か]えることを断[ことわ]ったのはなぜか。",
        [
          no("修理[しゅうり]の代金[だいきん]を、少[すこ]しでも安[やす]くしたかったから", "Cost is not mentioned."),
          no("新[あたら]しいガラスでは、時計[とけい]が動[うご]かなくなるから", "Nothing suggests this."),
          yes("ガラスの傷[きず]が、祖父[そふ]と時計[とけい]が過[す]ごした時間[じかん]の記録[きろく]のように思[おも]えたから", "Right: 傷の一つ一つが…記録のように思えたからだ."),
          no("店主[てんしゅ]に、古[ふる]いガラスのほうがよいと勧[すす]められたから", "It was the owner who offered to replace it."),
        ],
        ["傷の一つ一つが、祖父と過ごした時間の記録のように思えたからだ"],
        "The narrator kept the scratches as a record of the watch's years with the grandfather.",
      ),
      q(
        "q4",
        "gist",
        "この文章[ぶんしょう]で描[えが]かれているのは、どのようなことか。",
        [
          no("古[ふる]い時計[とけい]を修理[しゅうり]するのは、新[あたら]しく買[か]うより手間[てま]がかかるということ", "The story is not about cost or effort."),
          yes("祖父[そふ]の時計[とけい]を受[う]け継[つ]ぎ、物[もの]とともに生[い]きる祖父[そふ]の姿勢[しせい]を受[う]け取[と]っていく「私[わたし]」の姿[すがた]", "Right: inheriting the watch means taking over a way of living with things."),
          no("時計[とけい]店[てん]の店主[てんしゅ]が、「私[わたし]」に時計[とけい]の修理[しゅうり]の仕方[しかた]を教[おし]えたこと", "The owner repairs it; he doesn't teach."),
          no("祖父[そふ]の倹約[けんやく]に対[たい]する「私[わたし]」の不満[ふまん]が、ますます強[つよ]くなったこと", "The narrator's view changes in the opposite direction."),
        ],
        ["時計を受け継ぐとは、単に物を譲り受けることではなく、その物とともに生きる姿勢を受け取ることなのかもしれない"],
        "The last paragraph draws the theme: inheriting not just an object but a way of living with it.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-long-02-what-education-is-for",
    level: "N1",
    format: "long",
    mock: 2,
    title: "Knowledge that 'isn't useful'",
    titleJa: "役[やく]に立[た]たない知識[ちしき]",
    purpose: "Read an essay about general education and work out why the writer defends 'useless' knowledge.",
    genre: "editorial",
    segments: [
      para(
        "「その勉強[べんきょう]は、将来[しょうらい]何[なに]の役[やく]に立[た]つのか」。大学[だいがく]で教[おし]える私[わたし]は、学生[がくせい]からこう問[と]われることが少[すく]なくない。資格[しかく]や就職[しゅうしょく]に直結[ちょっけつ]する科目[かもく]には人[ひと]が集[あつ]まる一方[いっぽう]で、哲学[てつがく]や古典[こてん]文学[ぶんがく]のような分野[ぶんや]は、役[やく]に立[た]たないものの代表[だいひょう]のように扱[あつか]われがちだ。限[かぎ]られた時間[じかん]と学費[がくひ]を投[とう]じる以上[いじょう]、確実[かくじつ]な見返[みかえ]りを求[もと]める気持[きも]ちは理解[りかい]できる。",
        "'What use will that study be in the future?' As a university teacher, I am often asked this by students. While subjects linked directly to qualifications and jobs attract crowds, fields like philosophy and classical literature tend to be treated as the epitome of the useless. Since students invest limited time and fees, I understand their wanting a sure return.",
      ),
      para(
        "しかし、「役[やく]に立[た]つ」とはそもそもどういうことだろうか。ある知識[ちしき]が役[やく]に立[た]つかどうかは、それを使[つか]う場面[ばめん]があらかじめ分[わ]かっている場合[ばあい]にしか判断[はんだん]できない。言[い]い換[か]えれば、役[やく]に立[た]つ知識[ちしき]とは、すでに見[み]えている問題[もんだい]を解[と]くための知識[ちしき]である。ところが、社会[しゃかい]が直面[ちょくめん]する問題[もんだい]の多[おお]くは、事前[じぜん]には予想[よそう]もできなかった形[かたち]で現[あらわ]れる。そうした問題[もんだい]に向[む]き合[あ]うとき、私[わたし]たちを支[ささ]えるのは、特定[とくてい]の目的[もくてき]のために身[み]につけた技術[ぎじゅつ]よりも、物事[ものごと]を別[べつ]の角度[かくど]から眺[なが]める力[ちから]ではないだろうか。",
        "But what does 'useful' mean in the first place? Whether some knowledge is useful can only be judged when the situations in which it will be used are known in advance. In other words, useful knowledge is knowledge for solving problems already in view. Yet many of the problems society faces appear in forms that could not have been foreseen. When we confront such problems, what supports us may be less the skills acquired for particular purposes than the ability to look at things from a different angle.",
      ),
      para(
        "例[たと]えば、古典[こてん]を読[よ]むことは、自分[じぶん]とはまったく異[こと]なる時代[じだい]の人間[にんげん]が、何[なに]を当[あ]たり前[まえ]と考[かんが]え、何[なに]に悩[なや]んだかを知[し]ることである。それは、今[いま]の私[わたし]たちが当然[とうぜん]だと思[おも]っている価値[かち]観[かん]も、時代[じだい]や場所[ばしょ]が変[か]われば揺[ゆ]らぎうるものだと気[き]づかせてくれる。哲学[てつがく]の問[と]いもまた、普段[ふだん]は疑[うたが]わない前提[ぜんてい]を一[ひと]つずつ問[と]い直[なお]す訓練[くんれん]だと言[い]える。こうした経験[けいけん]は、直接[ちょくせつ]何[なに]かの答[こた]えを与[あた]えてはくれない。だが、前例[ぜんれい]のない事態[じたい]に出会[であ]ったとき、思[おも]い込[こ]みにとらわれずに考[かんが]える足場[あしば]となる。",
        "Reading the classics, for example, means learning what people of a completely different age took for granted and what troubled them. It makes us aware that values we now think obvious could waver if the age or place changed. Philosophical questions, too, can be called training in re-examining, one by one, premises we normally never doubt. Such experiences give us no direct answers. But when we meet an unprecedented situation, they become a foothold for thinking without being trapped by assumptions.",
      ),
      para(
        "もちろん、実用[じつよう]的[てき]な知識[ちしき]の価値[かち]を否定[ひてい]するつもりはない。社会[しゃかい]で働[はたら]くうえで、専門[せんもん]的[てき]な技能[ぎのう]が欠[か]かせないのは言[い]うまでもない。問題[もんだい]は、すぐに役[やく]に立[た]つかどうかという一[ひと]つの物差[ものさ]しだけで、学[まな]びの価値[かち]を測[はか]ろうとすることにある。役[やく]に立[た]たないと見[み]なされた知識[ちしき]が、何[なん]十[じゅう]年[ねん]も後[ご]に思[おも]いがけない形[かたち]で生[い]かされた例[れい]は、学問[がくもん]の歴史[れきし]に数多[かずおお]くある。",
        "Of course, I don't mean to deny the value of practical knowledge. It goes without saying that specialised skills are indispensable in working life. The problem lies in trying to measure the value of learning with the single yardstick of immediate usefulness. The history of scholarship has many examples of knowledge dismissed as useless being put to unexpected use decades later.",
      ),
      para(
        "学生[がくせい]の問[と]いに対[たい]して、私[わたし]は最近[さいきん]こう答[こた]えるようにしている。「役[やく]に立[た]つかどうかが分[わ]からないものにこそ、学[まな]ぶ意味[いみ]がある」と。すぐに答[こた]えの出[で]ない問[と]いに付[つ]き合[あ]う力[ちから]は、変化[へんか]の激[はげ]しい時代[じだい]を生[い]きる私[わたし]たちにとって、むしろ最[もっと]も実用[じつよう]的[てき]な力[ちから]なのかもしれない。",
        "To my students' question, I have lately been answering like this: 'It is precisely the things whose usefulness we can't tell that are worth learning.' The ability to stay with questions that have no quick answers may in fact be the most practical ability of all for us, living in an age of rapid change.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "筆者[ひっしゃ]によると、「役[やく]に立[た]つ知識[ちしき]」とはどのような知識[ちしき]か。",
        [
          yes("すでに分[わ]かっている問題[もんだい]を解決[かいけつ]するための知識[ちしき]", "Right: useful knowledge solves problems already in view."),
          no("予想[よそう]できなかった問題[もんだい]に向[む]き合[あ]うための知識[ちしき]", "That is what the writer attributes to 'useless' knowledge."),
          no("古典[こてん]や哲学[てつがく]を学[まな]ぶことで得[え]られる知識[ちしき]", "These are the fields called useless."),
          no("時代[じだい]や場所[ばしょ]が変[か]わっても揺[ゆ]らがない知識[ちしき]", "Not the writer's definition."),
        ],
        ["役に立つ知識とは、すでに見えている問題を解くための知識である"],
        "The writer redefines useful knowledge as knowledge for problems that can already be seen.",
      ),
      q(
        "q2",
        "underline",
        "「①思[おも]い込[こ]みにとらわれずに考[かんが]える足場[あしば]となる」とあるが、それはなぜか。",
        [
          no("古典[こてん]や哲学[てつがく]は、どんな問題[もんだい]にも直接[ちょくせつ]答[こた]えを与[あた]えてくれるから", "The writer says they give no direct answers."),
          no("古典[こてん]を読[よ]めば、昔[むかし]の人[ひと]と同[おな]じ考[かんが]え方[かた]ができるようになるから", "The point is noticing difference, not copying."),
          no("専門[せんもん]的[てき]な技能[ぎのう]を身[み]につけるための基礎[きそ]になるから", "Skills are discussed separately."),
          yes("当然[とうぜん]だと思[おも]っている価値[かち]観[かん]や前提[ぜんてい]を、問[と]い直[なお]す経験[けいけん]になるから", "Right: classics and philosophy make us question what we take for granted."),
        ],
        ["今の私たちが当然だと思っている価値観も、時代や場所が変われば揺らぎうるものだと気づかせてくれる", "普段は疑わない前提を一つずつ問い直す訓練だと言える"],
        "The paragraph explains: these studies train us to question values and premises we never doubt.",
        { quote: "思い込みにとらわれずに考える足場となる", label: "①" },
      ),
      q(
        "q3",
        "content",
        "筆者[ひっしゃ]は、実用[じつよう]的[てき]な知識[ちしき]についてどのように述[の]べているか。",
        [
          no("実用[じつよう]的[てき]な知識[ちしき]は、大学[だいがく]で学[まな]ぶ必要[ひつよう]はない。", "The writer never says practical knowledge doesn't belong at university."),
          no("実用[じつよう]的[てき]な知識[ちしき]は、すぐに古[ふる]くなるので価値[かち]がない。", "The writer explicitly doesn't deny its value."),
          yes("働[はたら]くうえで欠[か]かせないが、それだけで学[まな]びの価値[かち]を測[はか]るべきではない。", "Right: skills are indispensable, but immediate usefulness shouldn't be the only yardstick."),
          no("実用[じつよう]的[てき]な知識[ちしき]より、古典[こてん]の知識[ちしき]のほうが就職[しゅうしょく]に役立[やくだ]つ。", "Not claimed."),
        ],
        ["専門的な技能が欠かせないのは言うまでもない", "すぐに役に立つかどうかという一つの物差しだけで、学びの価値を測ろうとすることにある"],
        "The writer accepts practical skills while rejecting a single yardstick of usefulness.",
      ),
      q(
        "q4",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに最[もっと]も近[ちか]いものはどれか。",
        [
          no("学生[がくせい]は、資格[しかく]や就職[しゅうしょく]に直結[ちょっけつ]する科目[かもく]を優先[ゆうせん]して学[まな]ぶべきだ。", "The writer argues the other way."),
          no("役[やく]に立[た]たない知識[ちしき]は、何[なん]十[じゅう]年[ねん]たっても役[やく]に立[た]たない。", "The writer cites knowledge used decades later."),
          no("大学[だいがく]では、哲学[てつがく]や古典[こてん]文学[ぶんがく]だけを教[おし]えるべきだ。", "Practical skills are also called indispensable."),
          yes("すぐに答[こた]えの出[で]ない問[と]いに付[つ]き合[あ]う力[ちから]こそ、変化[へんか]の激[はげ]しい時代[じだい]に必要[ひつよう]な力[ちから]だ。", "Right: staying with open questions may be the most practical ability."),
        ],
        ["すぐに答えの出ない問いに付き合う力は、変化の激しい時代を生きる私たちにとって、むしろ最も実用的な力なのかもしれない"],
        "The closing paragraph states the writer's view.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-long-03-tourism-and-town",
    level: "N1",
    format: "long",
    mock: 3,
    title: "A town for visitors, a town for residents",
    titleJa: "観光[かんこう]地[ち]に暮[く]らす",
    purpose: "Read an essay about mass tourism in a historic town and work out what balance the writer argues for.",
    genre: "editorial",
    segments: [
      para(
        "私[わたし]が暮[く]らす古[ふる]い町並[まちな]みの地区[ちく]は、ここ10年[ねん]ほどで国内外[こくないがい]から多[おお]くの観光[かんこう]客[きゃく]が訪[おとず]れる人気[にんき]の観光[かんこう]地[ち]になった。石畳[いしだたみ]の通[とお]りには昼夜[ちゅうや]を問[と]わず人[ひと]があふれ、古[ふる]い民家[みんか]を改装[かいそう]した土産物[みやげもの]店[てん]や飲食[いんしょく]店[てん]が次々[つぎつぎ]に開店[かいてん]している。町[まち]に活気[かっき]が戻[もど]ったことを喜[よろこ]ぶ住民[じゅうみん]は少[すく]なくないし、観光[かんこう]による収入[しゅうにゅう]が、老朽[ろうきゅう]化[か]した建物[たてもの]の修復[しゅうふく]を支[ささ]えているのも事実[じじつ]だ。",
        "The district of old streets where I live has, over the past ten years or so, become a popular destination visited by many tourists from home and abroad. The cobbled streets overflow with people day and night, and souvenir shops and restaurants in renovated old houses open one after another. Not a few residents welcome the return of life to the town, and it is true that tourism income supports the restoration of ageing buildings.",
      ),
      para(
        "一方[いっぽう]で、暮[く]らしの場[ば]としての町[まち]は、静[しず]かに変[か]わりつつある。朝[あさ]、ごみを出[だ]そうとすれば、写真[しゃしん]を撮[と]る観光[かんこう]客[きゃく]の列[れつ]に行[い]く手[て]を阻[はば]まれる。路地[ろじ]の奥[おく]にある民家[みんか]の玄関[げんかん]先[さき]にまで人[ひと]が入[はい]り込[こ]み、生活[せいかつ]の様子[ようす]をのぞかれることもある。日用品[にちようひん]を扱[あつか]っていた八百屋[やおや]や雑貨[ざっか]店[てん]は、高[たか]くなった家賃[やちん]に耐[た]えられずに姿[すがた]を消[け]し、その跡[あと]には観光[かんこう]客[きゃく]向[む]けの店[みせ]が入[はい]った。住民[じゅうみん]が日々[ひび]の買[か]い物[もの]をするには、バスに乗[の]って郊外[こうがい]まで出[で]かけなければならなくなったのである。",
        "Meanwhile, the town as a place to live is quietly changing. In the morning, if you try to put out the rubbish, your way is blocked by queues of tourists taking photos. People wander right up to the doorways of houses deep in the alleys, and sometimes peer into residents' daily lives. The greengrocer and the general store that sold everyday goods have disappeared, unable to bear the higher rents, and shops for tourists have moved into their places. Residents now have to take a bus out to the suburbs to do their daily shopping.",
      ),
      para(
        "皮肉[ひにく]なことに、観光[かんこう]客[きゃく]を引[ひ]きつけてきたのは、人々[ひとびと]が実際[じっさい]に暮[く]らしているからこそ生[う]まれる町[まち]の雰囲気[ふんいき]だった。軒先[のきさき]に干[ほ]された洗濯物[せんたくもの]や、店先[みせさき]で交[か]わされる何気[なにげ]ない会話[かいわ]が、町並[まちな]みに温[あたた]かみを与[あた]えていたのだ。住民[じゅうみん]が去[さ]り、観光[かんこう]客[きゃく]のための店[みせ]だけが並[なら]ぶようになれば、町[まち]は精巧[せいこう]に作[つく]られた舞台[ぶたい]装置[そうち]と変[か]わらなくなってしまう。そうなれば、観光[かんこう]地[ち]としての魅力[みりょく]そのものも失[うしな]われるだろう。",
        "Ironically, what attracted tourists in the first place was the atmosphere that arises precisely because people actually live in the town. Washing hung out under the eaves and casual conversations at shop fronts gave the streets their warmth. If residents leave and only shops for tourists remain, the town will be no different from an elaborately built stage set. Then its very appeal as a tourist destination will also be lost.",
      ),
      para(
        "観光[かんこう]客[きゃく]を締[し]め出[だ]せばよいという話[はなし]ではない。訪[おとず]れる人々[ひとびと]の存在[そんざい]が、町[まち]の経済[けいざい]と文化[ぶんか]を支[ささ]えているのも確[たし]かだからだ。必要[ひつよう]なのは、観光[かんこう]と暮[く]らしが共存[きょうぞん]できる仕組[しく]みである。例[たと]えば、住宅[じゅうたく]地[ち]の路地[ろじ]への立[た]ち入[い]りを時間[じかん]帯[たい]によって制限[せいげん]する、日用品[にちようひん]を扱[あつか]う店[みせ]の家賃[やちん]を一部[いちぶ]補助[ほじょ]する、といった取[と]り組[く]みが考[かんが]えられる。観光[かんこう]客[きゃく]の側[がわ]にも、ここが誰[だれ]かの生活[せいかつ]の場[ば]であるという想像[そうぞう]力[りょく]が求[もと]められる。",
        "This is not a matter of shutting tourists out. The presence of visitors certainly also supports the town's economy and culture. What is needed is a system in which tourism and daily life can coexist. For example, restricting entry to residential alleys at certain times of day, or partly subsidising the rent of shops selling everyday goods. Visitors, too, need the imagination to see that this is the place where someone lives.",
      ),
      para(
        "町[まち]の価値[かち]は、建物[たてもの]の古[ふる]さだけにあるのではない。そこで営[いとな]まれる暮[く]らしと一体[いったい]になってこそ、町並[まちな]みは生[い]きたものであり続[つづ]けられる。観光[かんこう]客[きゃく]に見[み]せるための町[まち]ではなく、人[ひと]が暮[く]らし続[つづ]けられる町[まち]であることが、結局[けっきょく]はその町[まち]の魅力[みりょく]を守[まも]ることにつながるのだと私[わたし]は考[かんが]えている。",
        "A town's value does not lie only in the age of its buildings. Only when it is one with the life lived there can a townscape remain alive. I believe that being a town people can go on living in, rather than a town for showing to tourists, is in the end what protects the town's appeal.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "観光[かんこう]地[ち]になったことで、町[まち]にはどのような良[よ]い変化[へんか]があったか。",
        [
          no("家賃[やちん]が下[さ]がり、住民[じゅうみん]が暮[く]らしやすくなった。", "Rents rose, driving everyday shops out."),
          no("日用品[にちようひん]を扱[あつか]う店[みせ]が増[ふ]えた。", "Those shops disappeared."),
          yes("活気[かっき]が戻[もど]り、観光[かんこう]の収入[しゅうにゅう]で古[ふる]い建物[たてもの]の修復[しゅうふく]が進[すす]んでいる。", "Right: life has returned and tourism income supports restoration."),
          no("観光[かんこう]客[きゃく]が減[へ]り、通[とお]りが静[しず]かになった。", "The streets overflow with people."),
        ],
        ["町に活気が戻ったことを喜ぶ住民は少なくないし、観光による収入が、老朽化した建物の修復を支えているのも事実だ"],
        "The first paragraph notes the benefits: renewed life and money for restoring old buildings.",
      ),
      q(
        "q2",
        "reason",
        "住民[じゅうみん]が日々[ひび]の買[か]い物[もの]のために郊外[こうがい]まで出[で]かけなければならなくなったのはなぜか。",
        [
          yes("日用品[にちようひん]を売[う]る店[みせ]が、高[たか]い家賃[やちん]のために閉店[へいてん]したから", "Right: the greengrocer and general store couldn't bear the higher rents."),
          no("観光[かんこう]客[きゃく]が多[おお]くて、店[みせ]に入[い]れなくなったから", "Crowds block the way, but that isn't the reason for travelling to the suburbs."),
          no("郊外[こうがい]のほうが、品物[しなもの]が安[やす]いから", "Price comparison isn't mentioned."),
          no("町[まち]の店[みせ]が、観光[かんこう]客[きゃく]にしか物[もの]を売[う]らなくなったから", "The shops were replaced, not changed in policy."),
        ],
        ["高くなった家賃に耐えられずに姿を消し"],
        "Everyday shops closed under rising rents, so residents must shop elsewhere.",
      ),
      q(
        "q3",
        "underline",
        "「①皮肉[ひにく]なことに」とあるが、何[なに]が皮肉[ひにく]なのか。",
        [
          no("観光[かんこう]客[きゃく]が、町[まち]の古[ふる]い建物[たてもの]に関心[かんしん]を持[も]たないこと", "Tourists are drawn by the atmosphere."),
          no("住民[じゅうみん]が、観光[かんこう]客[きゃく]の増加[ぞうか]を喜[よろこ]んでいること", "That isn't presented as the irony."),
          no("観光[かんこう]の収入[しゅうにゅう]が、建物[たてもの]の修復[しゅうふく]に使[つか]われていること", "That is a benefit, not the irony."),
          yes("観光[かんこう]客[きゃく]を引[ひ]きつけた住民[じゅうみん]の暮[く]らしの雰囲気[ふんいき]が、観光[かんこう]によって失[うしな]われつつあること", "Right: tourism is driving out the very everyday life that attracted tourists."),
        ],
        ["観光客を引きつけてきたのは、人々が実際に暮らしているからこそ生まれる町の雰囲気だった"],
        "The irony: the lived-in atmosphere that drew visitors is what tourism is now destroying.",
        { quote: "皮肉なことに", label: "①" },
      ),
      q(
        "q4",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに最[もっと]も近[ちか]いものはどれか。",
        [
          no("町[まち]を守[まも]るためには、観光[かんこう]客[きゃく]の受[う]け入[い]れをやめるべきだ。", "The writer says it is not about shutting tourists out."),
          yes("人[ひと]が暮[く]らし続[つづ]けられる町[まち]であることが、町[まち]の魅力[みりょく]を守[まも]ることになる。", "Right: a town people can keep living in protects its appeal."),
          no("町[まち]の価値[かち]は、古[ふる]い建物[たてもの]を保存[ほぞん]することにある。", "The value is not only in the buildings' age."),
          no("観光[かんこう]客[きゃく]のための店[みせ]を増[ふ]やせば、町[まち]は活気[かっき]を取[と]り戻[もど]せる。", "That is turning the town into a stage set."),
        ],
        ["人が暮らし続けられる町であることが、結局はその町の魅力を守ることにつながるのだと私は考えている"],
        "The final sentence states the writer's view.",
      ),
    ],
    glossary: [],
  }),
];
