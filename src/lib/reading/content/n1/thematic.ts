/**
 * N1 主張理解 — an argued essay of about 1000字 (accepted 800–1200), four
 * questions each; the claim is inferred from the argument, never stated in
 * the first sentence. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N1_THEMATIC = [
  passage({
    slug: "n1-thematic-01-useful-research",
    level: "N1",
    format: "thematic",
    mock: 1,
    title: "Research that pays off",
    titleJa: "役[やく]に立[た]つ研究[けんきゅう]とは",
    purpose: "Read an essay about research funding and work out the writer's argument about 'useful' research.",
    genre: "editorial",
    segments: [
      para(
        "研究[けんきゅう]にどれだけの予算[よさん]を配分[はいぶん]するかを決[き]める際[さい]、近年[きんねん]ますます重視[じゅうし]されるようになっているのが、成果[せいか]がどれほど社会[しゃかい]の役[やく]に立[た]つかという観点[かんてん]である。限[かぎ]られた公的[こうてき]資金[しきん]を使[つか]う以上[いじょう]、その使[つか]い道[みち]について説明[せつめい]を求[もと]められるのは当然[とうぜん]だ。具体[ぐたい]的[てき]な製品[せいひん]や技術[ぎじゅつ]に結[むす]びつく研究[けんきゅう]が優先[ゆうせん]されるのも、ある意味[いみ]では自然[しぜん]な流[なが]れと言[い]えるだろう。研究[けんきゅう]者[しゃ]の側[がわ]も、申請[しんせい]書[しょ]に「社会[しゃかい]への貢献[こうけん]」を書[か]き込[こ]むことが半[なか]ば当然[とうぜん]のように求[もと]められている。",
        "When deciding how much budget to allocate to research, a perspective that has become ever more important in recent years is how useful the results will be to society. Since limited public funds are being used, it is natural to be asked to account for how they are spent. It could be called, in a sense, a natural trend that research leading to concrete products and technologies is given priority. Researchers, for their part, are expected almost as a matter of course to write 'contribution to society' into their applications.",
      ),
      para(
        "しかし、科学[かがく]の歴史[れきし]を振[ふ]り返[かえ]ると、社会[しゃかい]を大[おお]きく変[か]えた発見[はっけん]の多[おお]くは、最初[さいしょ]から実用[じつよう]を目指[めざ]していたわけではなかった。電磁気[でんじき]の性質[せいしつ]を調[しら]べた研究[けんきゅう]は、当初[とうしょ]は純粋[じゅんすい]な好奇[こうき]心[しん]から行[おこな]われたものだったが、それがなければ現代[げんだい]の電気[でんき]を使[つか]った生活[せいかつ]は存在[そんざい]しない。ある細菌[さいきん]の性質[せいしつ]を調[しら]べていた研究[けんきゅう]者[しゃ]が、偶然[ぐうぜん]に新[あたら]しい薬[くすり]の手[て]がかりを見[み]つけた例[れい]もある。今日[きょう]広[ひろ]く使[つか]われている技術[ぎじゅつ]の中[なか]には、数[すう]十[じゅう]年[ねん]前[まえ]の、目的[もくてき]のはっきりしない研究[けんきゅう]にさかのぼるものが少[すく]なくない。こうした発見[はっけん]は、何[なに]の役[やく]に立[た]つのかを事前[じぜん]に説明[せつめい]できなかったからこそ、生[う]まれたのだと言[い]える。",
        "Looking back at the history of science, however, many of the discoveries that greatly changed society did not aim at practical use from the start. Research into the nature of electromagnetism was at first carried out from pure curiosity, yet without it our modern life using electricity would not exist. There is also the example of a researcher studying the properties of a certain bacterium who stumbled on the clue to a new medicine. Not a few of the technologies widely used today trace back to research decades ago with no clear purpose. It can be said that such discoveries came about precisely because nobody could explain in advance what use they would be.",
      ),
      para(
        "役[やく]に立[た]つかどうかを予算[よさん]配分[はいぶん]の基準[きじゅん]にすれば、研究[けんきゅう]者[しゃ]は、成果[せいか]が見込[みこ]めそうな、確実[かくじつ]なテーマばかりを選[えら]ぶようになる。その結果[けっか]、誰[だれ]も予想[よそう]しなかった方向[ほうこう]へ知識[ちしき]を広[ひろ]げる研究[けんきゅう]は、資金[しきん]を得[え]られずに細[ほそ]っていく。若[わか]い研究[けんきゅう]者[しゃ]ほど、次[つぎ]の職[しょく]を得[え]るために短期間[たんきかん]で成果[せいか]を出[だ]す必要[ひつよう]に迫[せま]られ、挑戦[ちょうせん]的[てき]なテーマを避[さ]けるようになる。目先[めさき]の成果[せいか]を求[もと]めることが、かえって将来[しょうらい]の大[おお]きな成果[せいか]の芽[め]を摘[つ]んでしまうのである。短期[たんき]的[てき]な効率[こうりつ]を追求[ついきゅう]するほど、長期[ちょうき]的[てき]には社会[しゃかい]が得[え]るものが小[ちい]さくなるという逆説[ぎゃくせつ]がここにある。",
        "If usefulness becomes the criterion for allocating budgets, researchers will choose only safe topics that look likely to produce results. As a consequence, research that expands knowledge in directions nobody expected will fail to get funding and wither away. Young researchers in particular, pressed to produce results quickly to secure their next post, come to avoid ambitious topics. Seeking immediate results ends up nipping in the bud the great results of the future. Here lies a paradox: the more we pursue short-term efficiency, the less society gains in the long term.",
      ),
      para(
        "もちろん、すべての研究[けんきゅう]に無条件[むじょうけん]で資金[しきん]を出[だ]すことはできない。だが、評価[ひょうか]の物差[ものさ]しを一[ひと]つに限[かぎ]る必要[ひつよう]はないはずだ。応用[おうよう]を目指[めざ]す研究[けんきゅう]と並[なら]んで、成果[せいか]の見通[みとお]しが立[た]たない基礎[きそ]的[てき]な研究[けんきゅう]にも、一定[いってい]の割合[わりあい]で予算[よさん]を振[ふ]り向[む]ける。研究[けんきゅう]の価値[かち]を、すぐに数字[すうじ]で示[しめ]せるものだけで測[はか]らない。そうした余白[よはく]を制度[せいど]の中[なか]に意識[いしき]して確保[かくほ]しておくことが、知[ち]の営[いとな]みを豊[ゆた]かにし、結果[けっか]として社会[しゃかい]に最大[さいだい]の利益[りえき]をもたらすのではないだろうか。",
        "Of course, not all research can be funded unconditionally. But there should be no need to limit the yardstick of evaluation to one. Alongside research aiming at applications, a certain share of the budget could be directed to basic research whose results cannot yet be foreseen. The value of research should not be measured only by what can immediately be shown in numbers. Deliberately securing such leeway within the system may enrich the pursuit of knowledge and, as a result, bring the greatest benefit to society.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "近年[きんねん]、研究[けんきゅう]の予算[よさん]配分[はいぶん]で重視[じゅうし]されるようになっていることは何[なに]か。",
        [
          no("研究[けんきゅう]者[しゃ]が、純粋[じゅんすい]な好奇[こうき]心[しん]を持[も]っているかどうか", "Curiosity is what the writer defends, not the current criterion."),
          no("研究[けんきゅう]のテーマが、誰[だれ]も予想[よそう]しなかったものかどうか", "Such research is losing out."),
          no("研究[けんきゅう]が、どれだけ長[なが]い期間[きかん]続[つづ]けられるか", "Duration is not the criterion mentioned."),
          yes("研究[けんきゅう]の成果[せいか]が、社会[しゃかい]にどれほど役立[やくだ]つか", "Right: usefulness to society is increasingly emphasised."),
        ],
        ["成果がどれほど社会の役に立つかという観点である"],
        "The first paragraph names the criterion: usefulness to society.",
      ),
      q(
        "q2",
        "underline",
        "「①何[なに]の役[やく]に立[た]つのかを事前[じぜん]に説明[せつめい]できなかったからこそ、生[う]まれた」とあるが、どういうことか。",
        [
          no("役[やく]に立[た]つと分[わ]かっている研究[けんきゅう]ほど、大[おお]きな発見[はっけん]につながりやすいということ", "The opposite of the writer's point."),
          yes("実用[じつよう]を目的[もくてき]にしない研究[けんきゅう]だったから、思[おも]いがけない発見[はっけん]が生[う]まれたということ", "Right: curiosity-driven research produced discoveries no one could have planned."),
          no("研究[けんきゅう]者[しゃ]が成果[せいか]を説明[せつめい]しなかったので、予算[よさん]が多[おお]く集[あつ]まったということ", "Funding is not the point here."),
          no("発見[はっけん]の内容[ないよう]が難[むずか]しく、誰[だれ]にも説明[せつめい]できなかったということ", "It is about foreseeing use, not difficulty."),
        ],
        ["社会を大きく変えた発見の多くは、最初から実用を目指していたわけではなかった"],
        "The paragraph's examples show discoveries arising from research that didn't aim at practical use.",
        { quote: "何の役に立つのかを事前に説明できなかったからこそ、生まれた", label: "①" },
      ),
      q(
        "q3",
        "underline",
        "「②逆説[ぎゃくせつ]」とは、どのようなことか。",
        [
          yes("短期[たんき]的[てき]な効率[こうりつ]を追[お]うほど、長期[ちょうき]的[てき]に社会[しゃかい]が得[え]るものが小[ちい]さくなること", "Right: the paradox is stated in the same sentence."),
          no("確実[かくじつ]なテーマを選[えら]ぶほど、研究[けんきゅう]の成果[せいか]が大[おお]きくなること", "The writer argues safe choices shrink long-term gains."),
          no("予算[よさん]を増[ふ]やすほど、研究[けんきゅう]の質[しつ]が下[さ]がること", "Not claimed."),
          no("基礎[きそ]研究[けんきゅう]を減[へ]らすほど、応用[おうよう]研究[けんきゅう]も増[ふ]えること", "Not claimed."),
        ],
        ["短期的な効率を追求するほど、長期的には社会が得るものが小さくなる"],
        "The sentence containing 逆説 spells it out.",
        { quote: "逆説", label: "②" },
      ),
      q(
        "q4",
        "author",
        "筆者[ひっしゃ]の主張[しゅちょう]として最[もっと]も適当[てきとう]なものはどれか。",
        [
          no("研究[けんきゅう]には、すべて無条件[むじょうけん]で資金[しきん]を出[だ]すべきだ。", "The writer says this is impossible."),
          no("役[やく]に立[た]つ研究[けんきゅう]だけに、予算[よさん]を集中[しゅうちゅう]させるべきだ。", "That is the trend the writer criticises."),
          yes("成果[せいか]の見通[みとお]しが立[た]たない基礎[きそ]研究[けんきゅう]にも、一定[いってい]の予算[よさん]を確保[かくほ]すべきだ。", "Right: keep room in the system for basic research."),
          no("研究[けんきゅう]の価値[かち]は、数字[すうじ]で示[しめ]せる成果[せいか]で測[はか]るべきだ。", "The writer rejects measuring only by numbers."),
        ],
        ["成果の見通しが立たない基礎的な研究にも、一定の割合で予算を振り向ける", "そうした余白を制度の中に意識して確保しておくことが、知の営みを豊かにし、結果として社会に最大の利益をもたらすのではないだろうか"],
        "The last paragraph argues for deliberately funding basic research alongside applied work.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-thematic-02-in-praise-of-boredom",
    level: "N1",
    format: "thematic",
    mock: 2,
    title: "In praise of boredom",
    titleJa: "退屈[たいくつ]の効用[こうよう]",
    purpose: "Read an essay about boredom and work out what the writer argues we lose by avoiding it.",
    genre: "editorial",
    segments: [
      para(
        "退屈[たいくつ]ほど、現代[げんだい]人[じん]が恐[おそ]れているものはないのかもしれない。電車[でんしゃ]を待[ま]つ数[すう]分間[ふんかん]、レジに並[なら]ぶわずかな時間[じかん]でさえ、私[わたし]たちは手元[てもと]の画面[がめん]に目[め]を落[お]とし、何[なに]かしらの刺激[しげき]で空白[くうはく]を埋[う]めようとする。娯楽[ごらく]は手[て]のひらの中[なか]にいくらでも用意[ようい]されており、退屈[たいくつ]を感[かん]じる暇[ひま]などないほどだ。何[なに]もしていない状態[じょうたい]に置[お]かれると、私[わたし]たちはどこか落[お]ち着[つ]かず、時間[じかん]を無駄[むだ]にしているような後[うし]ろめたささえ覚[おぼ]える。",
        "There may be nothing modern people fear more than boredom. Even in the few minutes spent waiting for a train or the brief time queuing at a till, we drop our eyes to the screen in our hands and try to fill the gap with some stimulus or other. Entertainment is available in limitless quantities in the palm of our hand, so much so that we hardly have time to feel bored. When left doing nothing, we feel somehow restless, even guilty, as if we were wasting time.",
      ),
      para(
        "しかし、退屈[たいくつ]とは本当[ほんとう]に避[さ]けるべきものなのだろうか。外[そと]からの刺激[しげき]が途絶[とだ]えたとき、人[ひと]の意識[いしき]は自然[しぜん]と内側[うちがわ]へ向[む]かう。とりとめのない連想[れんそう]が浮[う]かび、普段[ふだん]は意識[いしき]の底[そこ]に沈[しず]んでいる記憶[きおく]や疑問[ぎもん]が顔[かお]を出[だ]す。心理[しんり]学[がく]の研究[けんきゅう]でも、単調[たんちょう]な作業[さぎょう]の後[あと]のほうが、自由[じゆう]な発想[はっそう]を求[もと]める課題[かだい]で独創[どくそう]的[てき]な答[こた]えが出[で]やすいという結果[けっか]が報告[ほうこく]されている。退屈[たいくつ]は、心[こころ]が自分[じぶん]自身[じしん]と対話[たいわ]を始[はじ]めるための入[い]り口[くち]なのである。",
        "But is boredom really something to be avoided? When stimuli from outside are cut off, people's minds naturally turn inward. Rambling associations come to mind, and memories and questions normally sunk at the bottom of consciousness show their faces. Psychological research has also reported that after monotonous tasks, people are more likely to give original answers to tasks requiring free thinking. Boredom is the entrance through which the mind begins a dialogue with itself.",
      ),
      para(
        "子[こ]どもの遊[あそ]びを思[おも]い出[だ]してみるとよい。何[なに]もすることがない夏休[なつやす]みの午後[ごご]、子[こ]どもたちは、ありあわせの材料[ざいりょう]で新[あたら]しい遊[あそ]びを発明[はつめい]した。決[き]められた遊[あそ]び方[かた]のある玩具[おもちゃ]を与[あた]えられていたら、生[う]まれなかった工夫[くふう]である。段[だん]ボール箱[ばこ]は秘密[ひみつ]の基地[きち]になり、庭[にわ]の石[いし]は宝物[たからもの]になった。退屈[たいくつ]という不快[ふかい]な状態[じょうたい]があったからこそ、それを抜[ぬ]け出[だ]そうとする創造[そうぞう]力[りょく]が働[はたら]いたのだ。",
        "Think back to children's play. On summer-holiday afternoons with nothing to do, children invented new games from whatever materials were at hand. These were inventions that would not have been born had they been given toys with set ways of playing. A cardboard box became a secret base; stones in the garden became treasure. It was precisely because there was the unpleasant state of boredom that the creativity to escape it came into play.",
      ),
      para(
        "ところが今[いま]、私[わたし]たちは退屈[たいくつ]の入[い]り口[くち]に立[た]つ前[まえ]に、次々[つぎつぎ]と与[あた]えられる刺激[しげき]によって外[そと]へ連[つ]れ出[だ]されてしまう。その刺激[しげき]の多[おお]くは、他人[たにん]が作[つく]り、他人[たにん]が選[えら]んだものだ。それを受[う]け取[と]り続[つづ]けることは楽[らく]だが、自分[じぶん]の内側[うちがわ]から何[なに]かが生[う]まれる機会[きかい]を、知[し]らず知[し]らずのうちに手放[てばな]していることにもなる。刺激[しげき]に反応[はんのう]することに慣[な]れきった心[こころ]は、自[みずか]ら問[と]いを立[た]てる力[ちから]を少[すこ]しずつ失[うしな]っていくのではないか。",
        "Now, however, before we even reach the entrance of boredom, we are led outside by stimuli supplied one after another. Most of those stimuli are made and chosen by others. Continuing to receive them is easy, but it also means unknowingly giving up the chances for something to be born from within ourselves. Might not a mind wholly used to reacting to stimuli gradually lose the ability to pose questions of its own?",
      ),
      para(
        "退屈[たいくつ]を無理[むり]に好[す]きになる必要[ひつよう]はない。だが、ときには画面[がめん]を閉[と]じ、何[なに]もしない時間[じかん]にあえてとどまってみてはどうだろうか。最初[さいしょ]は落[お]ち着[つ]かないかもしれない。それでも、その居心地[いごこち]の悪[わる]さの先[さき]にこそ、自分[じぶん]自身[じしん]の考[かんが]えと出会[であ]う場所[ばしょ]がある。退屈[たいくつ]を恐[おそ]れて逃[に]げ続[つづ]けるより、それを自分[じぶん]の内側[うちがわ]への扉[とびら]として受[う]け入[い]れることが、刺激[しげき]にあふれた時代[じだい]を生[い]きる私[わたし]たちに必要[ひつよう]なのだと思[おも]う。",
        "There is no need to force ourselves to love boredom. But how about sometimes closing the screen and deliberately staying in a time of doing nothing? At first it may feel unsettling. Even so, it is beyond that discomfort that we find the place where we meet our own thoughts. Rather than continually fleeing boredom out of fear, accepting it as a door to our inner selves is, I think, what we need, living in an age overflowing with stimuli.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "筆者[ひっしゃ]によると、外[そと]からの刺激[しげき]が途絶[とだ]えると、人[ひと]の心[こころ]にはどのようなことが起[お]こるか。",
        [
          yes("意識[いしき]が内側[うちがわ]に向[む]かい、普段[ふだん]は意識[いしき]しない記憶[きおく]や疑問[ぎもん]が浮[う]かんでくる。", "Right: the mind turns inward and buried memories and questions surface."),
          no("不快[ふかい]な気持[きも]ちが強[つよ]くなり、何[なに]も考[かんが]えられなくなる。", "The writer describes thinking becoming active."),
          no("すぐに新[あたら]しい刺激[しげき]を求[もと]めて、画面[がめん]を見[み]るようになる。", "That is our habit, not what happens when stimuli stop."),
          no("単調[たんちょう]な作業[さぎょう]を、正確[せいかく]にこなせるようになる。", "Not claimed."),
        ],
        ["外からの刺激が途絶えたとき、人の意識は自然と内側へ向かう", "普段は意識の底に沈んでいる記憶や疑問が顔を出す"],
        "When external stimulation stops, the mind turns inward.",
      ),
      q(
        "q2",
        "reason",
        "筆者[ひっしゃ]が子[こ]どもの遊[あそ]びの例[れい]を挙[あ]げたのはなぜか。",
        [
          no("子[こ]どもには、決[き]められた遊[あそ]び方[かた]の玩具[おもちゃ]を与[あた]えるべきだと言[い]うため", "The writer suggests the opposite."),
          no("夏休[なつやす]みには、子[こ]どもに多[おお]くの予定[よてい]を入[い]れるべきだと言[い]うため", "Not the point."),
          yes("退屈[たいくつ]な状態[じょうたい]があったからこそ、創造[そうぞう]力[りょく]が働[はたら]いたことを示[しめ]すため", "Right: boredom pushed children to invent."),
          no("子[こ]どもは、大人[おとな]より退屈[たいくつ]を感[かん]じにくいことを示[しめ]すため", "Not claimed."),
        ],
        ["退屈という不快な状態があったからこそ、それを抜け出そうとする創造力が働いたのだ"],
        "The example illustrates boredom as a spur to creativity.",
      ),
      q(
        "q3",
        "underline",
        "「①外[そと]へ連[つ]れ出[だ]されてしまう」とあるが、どういうことか。",
        [
          no("家[いえ]の中[なか]にいられず、外[そと]で遊[あそ]ぶようになること", "It's a metaphor about attention."),
          no("他人[たにん]と話[はな]す時間[じかん]が増[ふ]え、一人[ひとり]になれないこと", "Not what is meant."),
          no("退屈[たいくつ]を感[かん]じて、自分[じぶん]の内側[うちがわ]を見[み]つめるようになること", "That is what is prevented."),
          yes("次々[つぎつぎ]に与[あた]えられる刺激[しげき]によって、自分[じぶん]の内側[うちがわ]に向[む]かう前[まえ]に注意[ちゅうい]をそらされること", "Right: supplied stimuli draw attention outward before boredom can turn it inward."),
        ],
        ["私たちは退屈の入り口に立つ前に、次々と与えられる刺激によって外へ連れ出されてしまう"],
        "Stimuli pull our attention away before the inward turn that boredom allows.",
        { quote: "外へ連れ出されてしまう", label: "①" },
      ),
      q(
        "q4",
        "author",
        "筆者[ひっしゃ]の主張[しゅちょう]として最[もっと]も適当[てきとう]なものはどれか。",
        [
          no("退屈[たいくつ]は不快[ふかい]なので、できるだけ娯楽[ごらく]で埋[う]めるべきだ。", "The writer argues the opposite."),
          yes("退屈[たいくつ]から逃[に]げず、自分[じぶん]の内側[うちがわ]と向[む]き合[あ]う機会[きかい]として受[う]け入[い]れるべきだ。", "Right: accept boredom as a door to one's inner self."),
          no("退屈[たいくつ]を好[す]きになるために、毎日[まいにち]練習[れんしゅう]するべきだ。", "No need to force a liking for it."),
          no("刺激[しげき]の多[おお]い娯楽[ごらく]は、すべて避[さ]けるべきだ。", "The writer suggests sometimes closing the screen, not avoiding everything."),
        ],
        ["それを自分の内側への扉として受け入れることが、刺激にあふれた時代を生きる私たちに必要なのだと思う"],
        "The last paragraph states the claim.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-thematic-03-not-understanding",
    level: "N1",
    format: "thematic",
    mock: 3,
    title: "Starting from not understanding",
    titleJa: "分[わ]かり合[あ]えなさから始[はじ]める",
    purpose: "Read an essay about dialogue and work out what the writer thinks real dialogue starts from.",
    genre: "editorial",
    segments: [
      para(
        "「話[はな]せば分[わ]かる」という言葉[ことば]がある。誠意[せいい]をもって言葉[ことば]を尽[つ]くせば、どんな相手[あいて]とも理解[りかい]し合[あ]えるという考[かんが]え方[かた]だ。対話[たいわ]を重[おも]んじるこの姿勢[しせい]は、多[おお]くの場面[ばめん]で尊重[そんちょう]されてきたし、私[わたし]自身[じしん]もかつてはそれを疑[うたが]わなかった。",
        "There is a saying: 'If we talk, we'll understand each other.' It is the idea that if we use our words sincerely and fully, we can come to understand anyone. This attitude of valuing dialogue has been respected in many situations, and I too once never doubted it.",
      ),
      para(
        "考[かんが]えが変[か]わったのは、地域[ちいき]の話[はな]し合[あ]いの場[ば]で調整[ちょうせい]役[やく]を務[つと]めたときのことだ。新[あたら]しい施設[しせつ]の建設[けんせつ]をめぐって、賛成[さんせい]と反対[はんたい]の住民[じゅうみん]が何[なん]度[ど]も集[あつ]まった。双方[そうほう]とも真剣[しんけん]に、時間[じかん]をかけて意見[いけん]を述[の]べた。資料[しりょう]を用意[ようい]し、専門[せんもん]家[か]の意見[いけん]を引用[いんよう]し、相手[あいて]の主張[しゅちょう]の弱[よわ]い点[てん]を丁寧[ていねい]に指摘[してき]する人[ひと]もいた。それでも、議論[ぎろん]を重[かさ]ねるほど、互[たが]いの溝[みぞ]はむしろ深[ふか]まっていった。話[はな]せば分[わ]かるはずだという期待[きたい]があったからこそ、分[わ]かってもらえないことへの失望[しつぼう]や苛立[いらだ]ちが、相手[あいて]への不信[ふしん]に変[か]わっていったのである。",
        "My view changed when I served as coordinator at a local meeting. Residents for and against the construction of a new facility gathered many times. Both sides stated their views earnestly and at length. Some prepared documents, cited experts and carefully pointed out the weak points in the other side's arguments. Even so, the more the discussion went on, the deeper the gulf between them became. It was precisely because there was an expectation that talking should bring understanding that the disappointment and frustration at not being understood turned into distrust of the other side.",
      ),
      para(
        "転機[てんき]になったのは、ある住民[じゅうみん]の一言[ひとこと]だった。「私[わたし]たちは、たぶん最後[さいご]まで同[おな]じ考[かんが]えにはならない。それを前提[ぜんてい]に、どこまでなら一緒[いっしょ]にやれるかを考[かんが]えませんか」。その言葉[ことば]をきっかけに、場[ば]の空気[くうき]は変[か]わった。相手[あいて]を説得[せっとく]しようとするのをやめ、互[たが]いに譲[ゆず]れない点[てん]と譲[ゆず]れる点[てん]を書[か]き出[だ]していくと、意外[いがい]なほど多[おお]くの共通[きょうつう]点[てん]が見[み]つかったのだ。最終[さいしゅう]的[てき]に、施設[しせつ]の規模[きぼ]と使[つか]い方[かた]を見直[みなお]す形[かたち]で、合意[ごうい]にたどり着[つ]いた。賛成[さんせい]していた人[ひと]も反対[はんたい]していた人[ひと]も、全員[ぜんいん]が満足[まんぞく]したわけではない。それでも、互[たが]いに納得[なっとく]できる線[せん]を一緒[いっしょ]に引[ひ]けたことに、多[おお]くの住民[じゅうみん]が安堵[あんど]していた。",
        "The turning point was something one resident said: 'We probably won't end up thinking the same way. Taking that as given, shall we think about how far we can work together?' From that remark, the atmosphere in the room changed. When we stopped trying to persuade each other and wrote out the points each side could and could not give way on, a surprisingly large amount of common ground was found. In the end, an agreement was reached in the form of revising the facility's scale and use. Not everyone, for or against, was satisfied. Even so, many residents were relieved to have drawn together a line both sides could accept.",
      ),
      para(
        "この経験[けいけん]から私[わたし]が学[まな]んだのは、完全[かんぜん]な相互[そうご]理解[りかい]を対話[たいわ]の目標[もくひょう]に置[お]くことの危[あや]うさである。人[ひと]はそれぞれ異[こと]なる経験[けいけん]や価値[かち]観[かん]を持[も]っており、すべてを分[わ]かり合[あ]えると考[かんが]えるほうが、むしろ不自然[ふしぜん]なのかもしれない。分[わ]かり合[あ]えないことを失敗[しっぱい]とみなせば、対話[たいわ]は相手[あいて]を変[か]えるための争[あらそ]いになってしまう。",
        "What I learned from this experience is the danger of making complete mutual understanding the goal of dialogue. People each have different experiences and values, and thinking we can understand each other completely may in fact be the less natural assumption. If we regard failing to understand each other as failure, dialogue becomes a fight to change the other person.",
      ),
      para(
        "対話[たいわ]とは、分[わ]かり合[あ]えなさを認[みと]めたうえで、それでもともに生[い]きる道[みち]を探[さぐ]る営[いとな]みなのではないか。相手[あいて]を完全[かんぜん]には理解[りかい]できないという前提[ぜんてい]に立[た]つとき、私[わたし]たちは初[はじ]めて、相手[あいて]の違[ちが]いを違[ちが]いのまま受[う]け止[と]め、その中[なか]で共有[きょうゆう]できるものを丁寧[ていねい]に探[さが]し始[はじ]めることができる。「話[はな]せば分[わ]かる」ではなく「分[わ]からなくても話[はな]す」。そこにこそ、対話[たいわ]の本当[ほんとう]の出発[しゅっぱつ]点[てん]があるのだと思[おも]う。",
        "Isn't dialogue an activity of searching for a way to live together even while acknowledging that we cannot fully understand each other? Only when we stand on the premise that we cannot completely understand the other person can we begin to accept their differences as differences, and carefully look for what can be shared within them. Not 'if we talk, we'll understand' but 'we talk even if we don't understand'. That, I think, is where the true starting point of dialogue lies.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "話[はな]し合[あ]いを重[かさ]ねるほど、住民[じゅうみん]の間[あいだ]の溝[みぞ]が深[ふか]まったのはなぜか。",
        [
          no("話[はな]し合[あ]いの時間[じかん]が、短[みじか]すぎたから", "They spoke at length, many times."),
          no("調整[ちょうせい]役[やく]が、どちらかの意見[いけん]に味方[みかた]したから", "Nothing like this is said."),
          yes("分[わ]かり合[あ]えるはずだという期待[きたい]が、分[わ]かってもらえない失望[しつぼう]を不信[ふしん]に変[か]えたから", "Right: the expectation of understanding turned frustration into distrust."),
          no("住民[じゅうみん]が、真剣[しんけん]に意見[いけん]を述[の]べなかったから", "Both sides were earnest."),
        ],
        ["話せば分かるはずだという期待があったからこそ、分かってもらえないことへの失望や苛立ちが、相手への不信に変わっていったのである"],
        "The paragraph ends by explaining it: the expectation itself turned disappointment into distrust.",
      ),
      q(
        "q2",
        "underline",
        "「①場[ば]の空気[くうき]は変[か]わった」とあるが、その後[ご]どのようなことが起[お]きたか。",
        [
          yes("説得[せっとく]をやめて譲[ゆず]れる点[てん]と譲[ゆず]れない点[てん]を書[か]き出[だ]すと、多[おお]くの共通[きょうつう]点[てん]が見[み]つかった。", "Right: listing what each side could concede revealed common ground."),
          no("反対[はんたい]していた住民[じゅうみん]が、全員[ぜんいん]賛成[さんせい]に考[かんが]えを改[あらた]めた。", "They agreed on a revised plan, not that one side converted."),
          no("話[はな]し合[あ]いが打[う]ち切[き]られ、施設[しせつ]の建設[けんせつ]が中止[ちゅうし]された。", "An agreement was reached."),
          no("調整[ちょうせい]役[やく]が、新[あたら]しい施設[しせつ]の案[あん]を一人[ひとり]で作[つく]った。", "The agreement came from the residents' joint work."),
        ],
        ["互いに譲れない点と譲れる点を書き出していくと、意外なほど多くの共通点が見つかったのだ"],
        "After the remark, the residents stopped persuading and found common ground.",
        { quote: "場の空気は変わった", label: "①" },
      ),
      q(
        "q3",
        "content",
        "筆者[ひっしゃ]によると、分[わ]かり合[あ]えないことを失敗[しっぱい]とみなすと、対話[たいわ]はどうなるか。",
        [
          no("お互[たが]いを完全[かんぜん]に理解[りかい]できるようになる。", "The opposite."),
          yes("相手[あいて]を自分[じぶん]の考[かんが]えに合[あ]わせようとする争[あらそ]いになる。", "Right: dialogue turns into a fight to change the other person."),
          no("話[はな]し合[あ]いの時間[じかん]が短[みじか]くなる。", "The length of discussion is not what the writer talks about."),
          no("共通[きょうつう]点[てん]が見[み]つかりやすくなる。", "Common ground came from abandoning that goal."),
        ],
        ["分かり合えないことを失敗とみなせば、対話は相手を変えるための争いになってしまう"],
        "Treating non-understanding as failure turns dialogue into a fight.",
      ),
      q(
        "q4",
        "gist",
        "この文章[ぶんしょう]で筆者[ひっしゃ]が最[もっと]も言[い]いたいことは何[なに]か。",
        [
          no("誠意[せいい]をもって話[はな]せば、どんな相手[あいて]とも分[わ]かり合[あ]える。", "That is the view the writer abandoned."),
          no("意見[いけん]の違[ちが]う相手[あいて]とは、話[はな]し合[あ]いをしないほうがよい。", "The writer argues for talking even without understanding."),
          no("話[はな]し合[あ]いでは、相手[あいて]を説得[せっとく]する技術[ぎじゅつ]が最[もっと]も大切[たいせつ]だ。", "The breakthrough came from stopping persuasion."),
          yes("分[わ]かり合[あ]えないことを前提[ぜんてい]に、ともに生[い]きる道[みち]を探[さぐ]ることが対話[たいわ]の出発[しゅっぱつ]点[てん]だ。", "Right: 「分からなくても話す」 is the true starting point."),
        ],
        ["対話とは、分かり合えなさを認めたうえで、それでもともに生きる道を探る営みなのではないか"],
        "The final paragraph states the claim.",
      ),
    ],
    glossary: [],
  }),
];
