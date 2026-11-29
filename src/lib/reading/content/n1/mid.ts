/**
 * N1 内容理解（中文） — about 500字 (accepted 400–600), three questions each.
 * Three per mock section. Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N1_MID = [
  passage({
    slug: "n1-mid-01-nostalgia",
    level: "N1",
    format: "mid",
    mock: 1,
    title: "What nostalgia is made of",
    titleJa: "懐[なつ]かしさの正体[しょうたい]",
    purpose: "Read an essay about nostalgia and follow how the writer explains where the feeling comes from.",
    genre: "essay",
    segments: [
      para(
        "古[ふる]い商店[しょうてん]街[がい]を歩[ある]いていて、ふと懐[なつ]かしさに胸[むね]を締[し]めつけられることがある。不思議[ふしぎ]なのは、それが一[いち]度[ど]も訪[おとず]れたことのない町[まち]であっても起[お]こるという点[てん]だ。初[はじ]めて見[み]る景色[けしき]に、なぜ懐[なつ]かしさを覚[おぼ]えるのだろうか。",
        "Walking through an old shopping street, I sometimes feel a sudden pang of nostalgia. The strange thing is that it happens even in towns I have never visited. Why should a scene I am seeing for the first time feel nostalgic?",
      ),
      para(
        "記憶[きおく]の研究[けんきゅう]によれば、私[わたし]たちは過去[かこ]の出来事[できごと]を、そのまま保存[ほぞん]しているわけではないという。思[おも]い出[だ]すたびに、断片[だんぺん]をつなぎ合[あ]わせ、現在[げんざい]の自分[じぶん]にとって意味[いみ]のある形[かたち]に作[つく]り直[なお]しているのだ。しかも、その過程[かてい]で、つらかった部分[ぶぶん]は薄[うす]れ、穏[おだ]やかな部分[ぶぶん]が強調[きょうちょう]されやすい。懐[なつ]かしさとは、そうして磨[みが]かれた記憶[きおく]の手触[てざわ]りに、目[め]の前[まえ]の風景[ふうけい]がたまたま重[かさ]なったときに生[しょう]じる感情[かんじょう]なのかもしれない。だとすれば、見知[みし]らぬ町[まち]で懐[なつ]かしさを感[かん]じるのも不思議[ふしぎ]ではない。私[わたし]たちが懐[なつ]かしんでいるのは、その町[まち]そのものではなく、自分[じぶん]の中[なか]に作[つく]り上[あ]げられた「かつて」の姿[すがた]なのである。",
        "According to research on memory, we do not store past events as they were. Each time we recall them, we piece fragments together and remake them into a form meaningful to our present selves. Moreover, in the process, painful parts fade and peaceful parts tend to be emphasised. Nostalgia may be the feeling that arises when a scene before us happens to overlap with the texture of memories polished in this way. If so, it is no wonder we feel nostalgia in an unfamiliar town. What we long for is not the town itself but the image of 'the past' built up inside us.",
      ),
      para(
        "こう考[かんが]えると、懐[なつ]かしさは過去[かこ]への感情[かんじょう]というより、現在[げんざい]の私[わたし]たちが抱[いだ]く願[ねが]いの表[あらわ]れだと言[い]える。失[うしな]われた時代[じだい]を美化[びか]しすぎることには注意[ちゅうい]が必要[ひつよう]だが、その感情[かんじょう]が何[なに]を求[もと]めているのかに耳[みみ]を傾[かたむ]ければ、自分[じぶん]が本当[ほんとう]に大切[たいせつ]にしたいものが見[み]えてくるのではないだろうか。",
        "Seen this way, nostalgia is less a feeling about the past than an expression of wishes we hold now. We should be careful not to glorify lost times too much, but if we listen to what the feeling is seeking, we may come to see what we truly want to treasure.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "記憶[きおく]の研究[けんきゅう]によると、私[わたし]たちは過去[かこ]の出来事[できごと]をどのように記憶[きおく]しているか。",
        [
          no("起[お]きたことを、そのままの形[かたち]で保存[ほぞん]している。", "The research says the opposite."),
          no("つらかった部分[ぶぶん]ほど、強[つよ]く記憶[きおく]に残[のこ]している。", "Painful parts tend to fade."),
          yes("思[おも]い出[だ]すたびに、今[いま]の自分[じぶん]に意味[いみ]のある形[かたち]に作[つく]り直[なお]している。", "Right: each recollection rebuilds the memory to suit the present self."),
          no("一度[いちど]思[おも]い出[だ]した出来事[できごと]は、二度[にど]と変[か]えることがない。", "Memories are remade every time they are recalled."),
        ],
        ["思い出すたびに、断片をつなぎ合わせ、現在の自分にとって意味のある形に作り直しているのだ"],
        "Memories are reconstructed at each recall, in a form that means something to us now.",
      ),
      q(
        "q2",
        "underline",
        "「①見知[みし]らぬ町[まち]で懐[なつ]かしさを感[かん]じるのも不思議[ふしぎ]ではない」とあるが、なぜか。",
        [
          yes("懐[なつ]かしさは、町[まち]そのものではなく、心[こころ]の中[なか]で作[つく]られた過去[かこ]の姿[すがた]に向[む]けられているから", "Right: what we long for is the 'past' built inside us, which an unfamiliar scene can happen to match."),
          no("見知[みし]らぬ町[まち]でも、実[じつ]は子[こ]どものころに訪[おとず]れたことがあるから", "The writer stresses towns never visited."),
          no("古[ふる]い商店[しょうてん]街[がい]は、どの町[まち]でも同[おな]じような景色[けしき]だから", "The explanation is about memory, not about towns looking alike."),
          no("初[はじ]めての場所[ばしょ]では、つらい記憶[きおく]を思[おも]い出[だ]さずにすむから", "Painful memories fade in recollection generally; this isn't the reason given."),
        ],
        ["私たちが懐かしんでいるのは、その町そのものではなく、自分の中に作り上げられた「かつて」の姿なのである"],
        "The sentence that follows explains it: nostalgia is directed at a past we have built inside ourselves.",
        { quote: "見知らぬ町で懐かしさを感じるのも不思議ではない", label: "①" },
      ),
      q(
        "q3",
        "author",
        "懐[なつ]かしさについて、筆者[ひっしゃ]はどのように考[かんが]えているか。",
        [
          no("過去[かこ]を美化[びか]するものなので、感[かん]じないようにすべきだ。", "The writer warns only against excessive glorification."),
          no("実際[じっさい]に経験[けいけん]した出来事[できごと]に対[たい]してだけ生[しょう]じる感情[かんじょう]だ。", "It arises even in places never visited."),
          no("時代[じだい]が変[か]わると、感[かん]じられなくなるものだ。", "Nothing of the kind is said."),
          yes("今[いま]の自分[じぶん]が何[なに]を望[のぞ]んでいるかを知[し]る手[て]がかりになる。", "Right: listening to what the feeling seeks shows what we truly value."),
        ],
        ["懐かしさは過去への感情というより、現在の私たちが抱く願いの表れだと言える", "自分が本当に大切にしたいものが見えてくるのではないだろうか"],
        "The writer treats nostalgia as an expression of present wishes, and so as a clue to what we value.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-02-all-night-convenience",
    level: "N1",
    format: "mid",
    mock: 1,
    title: "The cost of being open all night",
    titleJa: "24時間[じかん]営業[えいぎょう]の見直[みなお]し",
    purpose: "Read an article about all-night shops and find out what the writer thinks consumers should consider.",
    genre: "article",
    segments: [
      para(
        "いつでも開[ひら]いている店[みせ]が近[ちか]くにある。この便利[べんり]さは、私[わたし]たちの生活[せいかつ]にすっかり溶[と]け込[こ]んでいる。深夜[しんや]に急[きゅう]に必要[ひつよう]なものを思[おも]い出[だ]しても、歩[ある]いて数[すう]分[ぶん]の場所[ばしょ]で手[て]に入[はい]るのだから、ありがたいことには違[ちが]いない。",
        "There is a shop nearby that is always open. This convenience has blended completely into our lives. Even if we suddenly remember something we need late at night, we can get it a few minutes' walk away, which is certainly something to be grateful for.",
      ),
      para(
        "しかし、近年[きんねん]、コンビニエンスストアなどで24時間[じかん]営業[えいぎょう]を見直[みなお]す動[うご]きが広[ひろ]がっている。背景[はいけい]にあるのは深刻[しんこく]な人手[ひとで]不足[ふそく]だ。深夜[しんや]の時間[じかん]帯[たい]は客[きゃく]が少[すく]ないにもかかわらず、店[みせ]を開[あ]けておくには最低限[さいていげん]の人員[じんいん]が必要[ひつよう]になる。働[はたら]き手[て]が見[み]つからず、店主[てんしゅ]自[みずか]らが睡眠[すいみん]時間[じかん]を削[けず]って店[みせ]に立[た]ち続[つづ]けた結果[けっか]、体[からだ]を壊[こわ]したという例[れい]も報[ほう]じられた。私[わたし]たちが当然[とうぜん]のように享受[きょうじゅ]してきた便利[べんり]さは、誰[だれ]かの無理[むり]の上[うえ]に成[な]り立[た]っていたのである。",
        "In recent years, however, a move to reconsider round-the-clock opening has been spreading among convenience stores and others. Behind it is a serious labour shortage. Even though there are few customers late at night, keeping a shop open requires a minimum number of staff. There have been reports of shop owners who, unable to find workers, cut into their own sleep to keep standing in their shops, and ended up ruining their health. The convenience we have taken for granted rested on someone overstretching themselves.",
      ),
      para(
        "もちろん、深夜[しんや]の店舗[てんぽ]が、夜道[よみち]を歩[ある]く人[ひと]にとって避難[ひなん]場所[ばしょ]の役割[やくわり]を果[は]たしている面[めん]もある。一概[いちがい]に営業[えいぎょう]時間[じかん]を短[みじか]くすればよいというものではない。ただ、消費[しょうひ]者[しゃ]の側[がわ]も、その便利[べんり]さが何[なに]によって支[ささ]えられているのかに思[おも]いを巡[めぐ]らせる必要[ひつよう]があるだろう。少[すこ]し不便[ふべん]になることを受[う]け入[い]れる姿勢[しせい]が、働[はたら]く人々[ひとびと]の暮[く]らしを守[まも]ることにつながるのではないか。",
        "Of course, late-night shops also serve as places of refuge for people walking at night. It is not simply a matter of shortening opening hours. But consumers, too, need to think about what that convenience is supported by. Being willing to accept a little inconvenience may help protect the lives of the people who work there.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "24時間[じかん]営業[えいぎょう]を見直[みなお]す動[うご]きが広[ひろ]がっているのはなぜか。",
        [
          no("深夜[しんや]に買[か]い物[もの]をする客[きゃく]が、まったくいなくなったから", "There are few customers, not none."),
          yes("深夜[しんや]に店[みせ]を開[あ]けておくための働[はたら]き手[て]が、確保[かくほ]しにくくなったから", "Right: the serious labour shortage makes staffing the night hours hard."),
          no("深夜[しんや]の店舗[てんぽ]が、犯罪[はんざい]の場所[ばしょ]になることが増[ふ]えたから", "Crime is not mentioned; shops are described as refuges."),
          no("消費[しょうひ]者[しゃ]が、深夜[しんや]の営業[えいぎょう]に反対[はんたい]するようになったから", "Consumers' opinions are not the cause given."),
        ],
        ["背景にあるのは深刻な人手不足だ", "深夜の時間帯は客が少ないにもかかわらず、店を開けておくには最低限の人員が必要になる"],
        "Behind the move is the labour shortage: staff are needed even when customers are few.",
      ),
      q(
        "q2",
        "underline",
        "「①誰[だれ]かの無理[むり]の上[うえ]に成[な]り立[た]っていた」とあるが、どういうことか。",
        [
          no("便利[べんり]さは、客[きゃく]が深夜[しんや]に買[か]い物[もの]をすることで保[たも]たれていた。", "Customers are not the ones overstretching."),
          no("便利[べんり]さは、店[みせ]が値段[ねだん]を高[たか]くすることで保[たも]たれていた。", "Prices are not mentioned."),
          no("便利[べんり]さは、国[くに]の支援[しえん]によって保[たも]たれていた。", "No state support is mentioned."),
          yes("便利[べんり]さは、店[みせ]で働[はたら]く人[ひと]が無理[むり]をして支[ささ]えていた。", "Right: owners cut their sleep and damaged their health to keep shops open."),
        ],
        ["店主自らが睡眠時間を削って店に立ち続けた結果、体を壊したという例も報じられた"],
        "The example just before shows whose strain it was: owners who worked themselves ill.",
        { quote: "誰かの無理の上に成り立っていた", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          yes("消費[しょうひ]者[しゃ]も、多少[たしょう]の不便[ふべん]を受[う]け入[い]れることを考[かんが]えるべきだ。", "Right: accepting a little inconvenience may protect workers' lives."),
          no("深夜[しんや]の営業[えいぎょう]は、すべての店[みせ]でやめるべきだ。", "The writer says it is not simply a matter of shortening hours."),
          no("深夜[しんや]の店舗[てんぽ]は避難[ひなん]場所[ばしょ]になるので、増[ふ]やすべきだ。", "The refuge role is one consideration, not a reason to expand."),
          no("便利[べんり]さを保[たも]つためには、働[はたら]く人[ひと]の負担[ふたん]はやむを得[え]ない。", "The writer argues for protecting workers."),
        ],
        ["少し不便になることを受け入れる姿勢が、働く人々の暮らしを守ることにつながるのではないか"],
        "The conclusion asks consumers to accept some inconvenience for the sake of the people working.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-03-dialect",
    level: "N1",
    format: "mid",
    mock: 1,
    title: "The words of home",
    titleJa: "方言[ほうげん]を話[はな]すこと",
    purpose: "Read an essay about dialect and find out how the writer's attitude changed.",
    genre: "essay",
    segments: [
      para(
        "大学[だいがく]進学[しんがく]を機[き]に上京[じょうきょう]した当初[とうしょ]、私[わたし]は自分[じぶん]の方言[ほうげん]を隠[かく]すことに必死[ひっし]だった。授業[じゅぎょう]で発言[はつげん]するたびに、言葉[ことば]の端々[はしばし]に表[あらわ]れる訛[なま]りを笑[わら]われるのではないかと身構[みがま]えていた。標準[ひょうじゅん]語[ご]を身[み]につけることが、都会[とかい]の一員[いちいん]として認[みと]められる条件[じょうけん]のように思[おも]えたのだ。",
        "When I first moved to Tokyo for university, I was desperate to hide my dialect. Every time I spoke in class, I braced myself in case people laughed at the accent showing here and there in my words. Acquiring standard Japanese seemed to be the condition for being accepted as one of the city's people.",
      ),
      para(
        "その考[かんが]えが変[か]わったのは、ある日[ひ]、同[おな]じ地方[ちほう]出身[しゅっしん]の先輩[せんぱい]と話[はな]していたときのことだ。周[まわ]りを気[き]にせず故郷[こきょう]の言葉[ことば]で話[はな]す先輩[せんぱい]につられて、私[わたし]も久[ひさ]しぶりに方言[ほうげん]で語[かた]った。すると、標準[ひょうじゅん]語[ご]では言[い]い表[あらわ]せなかった気持[きも]ちが、不思議[ふしぎ]なほどすらすらと言葉[ことば]になった。方言[ほうげん]には、その土地[とち]の暮[く]らしの中[なか]で育[はぐく]まれた感覚[かんかく]が、語彙[ごい]や言[い]い回[まわ]しの形[かたち]で息[いき]づいている。それを手放[てばな]すことは、自分[じぶん]の感[かん]じ方[かた]の一部[いちぶ]を失[うしな]うことでもあるのだと、そのとき初[はじ]めて気[き]がついた。",
        "That way of thinking changed one day when I was talking with a senior student from the same region. Drawn along by her speaking our home dialect without caring who was around, I spoke it too for the first time in a long while. Then feelings I had been unable to express in standard Japanese turned into words with surprising ease. In a dialect, sensibilities nurtured in the life of that place live on in its vocabulary and turns of phrase. It was then that I first realised that giving it up would also mean losing part of how I feel.",
      ),
      para(
        "今[いま]の私[わたし]は、場面[ばめん]に応[おう]じて二[ふた]つの言葉[ことば]を使[つか]い分[わ]けている。標準[ひょうじゅん]語[ご]は多[おお]くの人[ひと]と通[つう]じ合[あ]うための道具[どうぐ]として欠[か]かせない。だが、方言[ほうげん]を恥[は]じる理由[りゆう]はどこにもない。二[ふた]つの言葉[ことば]を持[も]つことは、世界[せかい]を二通[ふたとお]りに感[かん]じ取[と]れる豊[ゆた]かさなのだと思[おも]う。",
        "Now I use the two kinds of speech according to the situation. Standard Japanese is indispensable as a tool for communicating with many people. But there is no reason at all to be ashamed of a dialect. Having two ways of speaking is, I think, the richness of being able to feel the world in two ways.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "上京[じょうきょう]した当初[とうしょ]、筆者[ひっしゃ]が方言[ほうげん]を隠[かく]そうとしたのはなぜか。",
        [
          no("方言[ほうげん]を話[はな]すと、授業[じゅぎょう]の内容[ないよう]が理解[りかい]できなかったから", "Understanding classes is not the issue."),
          no("先輩[せんぱい]から、標準[ひょうじゅん]語[ご]を使[つか]うように言[い]われたから", "The senior did the opposite: she spoke dialect freely."),
          no("故郷[こきょう]の言葉[ことば]を、すっかり忘[わす]れてしまっていたから", "The writer could still speak it."),
          yes("標準[ひょうじゅん]語[ご]を話[はな]すことが、都会[とかい]で受[う]け入[い]れられる条件[じょうけん]だと思[おも]ったから", "Right: standard Japanese seemed the condition for acceptance in the city."),
        ],
        ["標準語を身につけることが、都会の一員として認められる条件のように思えたのだ"],
        "The first paragraph gives the reason: speaking standard Japanese seemed necessary to be accepted.",
      ),
      q(
        "q2",
        "underline",
        "「①そのとき初[はじ]めて気[き]がついた」とあるが、筆者[ひっしゃ]は何[なに]に気[き]がついたのか。",
        [
          no("方言[ほうげん]を話[はな]すと、周[まわ]りの人[ひと]に笑[わら]われるということ", "That was the writer's earlier fear, now overcome."),
          yes("方言[ほうげん]を捨[す]てることは、自分[じぶん]の感[かん]じ方[かた]の一部[いちぶ]を失[うしな]うことでもあるということ", "Right: dialect carries sensibilities, so giving it up loses part of oneself."),
          no("標準[ひょうじゅん]語[ご]のほうが、気持[きも]ちを正確[せいかく]に表[あらわ]せるということ", "The opposite happened: dialect expressed what standard Japanese couldn't."),
          no("先輩[せんぱい]も、自分[じぶん]と同[おな]じ地方[ちほう]の出身[しゅっしん]だったということ", "The writer already knew that."),
        ],
        ["それを手放すことは、自分の感じ方の一部を失うことでもある"],
        "The same sentence states what the writer realised: losing the dialect means losing part of how one feels.",
        { quote: "そのとき初めて気がついた", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("標準[ひょうじゅん]語[ご]は必要[ひつよう]ないので、方言[ほうげん]だけで話[はな]せばよい。", "Standard Japanese is called indispensable."),
          no("都会[とかい]では、方言[ほうげん]を話[はな]さないほうがよい。", "The writer says there is no reason to be ashamed of dialect."),
          yes("方言[ほうげん]と標準[ひょうじゅん]語[ご]の両方[りょうほう]を持[も]つことは、豊[ゆた]かなことだ。", "Right: two ways of speaking let you feel the world in two ways."),
          no("方言[ほうげん]は、故郷[こきょう]に住[す]む人[ひと]だけが使[つか]うべきだ。", "Nothing like this is suggested."),
        ],
        ["二つの言葉を持つことは、世界を二通りに感じ取れる豊かさなのだと思う"],
        "The last sentence: having both is a kind of richness.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-04-mending",
    level: "N1",
    format: "mid",
    mock: 2,
    title: "The art of mending",
    titleJa: "繕[つくろ]うという文化[ぶんか]",
    purpose: "Read an essay about repairing things and find out what the writer values in it.",
    genre: "essay",
    segments: [
      para(
        "割[わ]れた器[うつわ]を漆[うるし]でつなぎ、継[つ]ぎ目[め]を金[きん]で飾[かざ]る「金継[きんつ]ぎ」という技法[ぎほう]がある。壊[こわ]れた跡[あと]を隠[かく]すのではなく、あえて目立[めだ]たせることで、器[うつわ]に新[あら]たな表情[ひょうじょう]を与[あた]えるのだ。近[ちか]ごろは、海外[かいがい]でもこの技法[ぎほう]に関心[かんしん]を寄[よ]せる人[ひと]が増[ふ]えていると聞[き]く。",
        "There is a technique called kintsugi, in which a broken bowl is joined with lacquer and the seams decorated with gold. Rather than hiding the marks of the break, it deliberately makes them stand out, giving the vessel a new expression. I hear that more people abroad are now taking an interest in it too.",
      ),
      para(
        "考[かんが]えてみれば、かつての日本[にほん]の暮[く]らしには、繕[つくろ]うという営[いとな]みがあふれていた。着物[きもの]は仕立[した]て直[なお]され、最後[さいご]は雑巾[ぞうきん]になるまで使[つか]われた。障子[しょうじ]が破[やぶ]れれば、花[はな]の形[かたち]に切[き]った紙[かみ]を貼[は]ってふさいだ。そこには、物[もの]を最後[さいご]まで生[い]かそうとする倹約[けんやく]の精神[せいしん]とともに、傷[きず]さえも暮[く]らしの記憶[きおく]として受[う]け入[い]れる、おおらかな美意識[びいしき]があったように思[おも]う。",
        "Come to think of it, everyday life in Japan was once full of mending. Kimono were remade and used until they finally became floor cloths. When a paper screen tore, the hole was covered with paper cut into the shape of a flower. I feel there was, along with a frugal spirit of making use of things to the end, a generous sense of beauty that accepted even damage as a memory of daily life.",
      ),
      para(
        "現代[げんだい]では、修理[しゅうり]するより新[あたら]しく買[か]うほうが安[やす]く、手間[てま]もかからないことが多[おお]い。経済[けいざい]的[てき]な合理[ごうり]性[せい]から言[い]えば、それはもっともな選択[せんたく]だ。しかし、壊[こわ]れるたびに買[か]い替[か]えていると、私[わたし]たちは物[もの]と長[なが]く付[つ]き合[あ]う経験[けいけん]を失[うしな]ってしまう。手[て]をかけて直[なお]した物[もの]には、新品[しんぴん]にはない愛着[あいちゃく]が生[う]まれる。繕[つくろ]うことは、物[もの]を通[とお]して自分[じぶん]の時間[じかん]を積[つ]み重[かさ]ねていくことでもあるのだ。",
        "Today it is often cheaper and less trouble to buy something new than to repair it. In terms of economic rationality, that is a reasonable choice. But if we replace things every time they break, we lose the experience of living with things for a long time. Things we have taken the trouble to mend acquire an attachment that new things lack. Mending is also a way of building up our own time through things.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "「金継[きんつ]ぎ」について、本文[ほんぶん]の内容[ないよう]と合[あ]うものはどれか。",
        [
          yes("壊[こわ]れた跡[あと]をあえて目立[めだ]たせ、器[うつわ]に新[あたら]しい表情[ひょうじょう]を与[あた]える。", "Right: the gold seams deliberately show the break."),
          no("壊[こわ]れた跡[あと]が見[み]えないように、器[うつわ]を丁寧[ていねい]に直[なお]す。", "The technique does the opposite of hiding."),
          no("割[わ]れた器[うつわ]を、新[あたら]しい器[うつわ]に作[つく]り替[か]える技法[ぎほう]である。", "The same vessel is mended, not remade."),
          no("海外[かいがい]で生[う]まれ、近年[きんねん]日本[にほん]に伝[つた]わった。", "It is Japanese; interest abroad is recent."),
        ],
        ["壊れた跡を隠すのではなく、あえて目立たせることで、器に新たな表情を与えるのだ"],
        "Kintsugi highlights the break with gold rather than concealing it.",
      ),
      q(
        "q2",
        "content",
        "かつての日本[にほん]の暮[く]らしについて、筆者[ひっしゃ]はどのように述[の]べているか。",
        [
          no("物[もの]が少[すく]なかったので、壊[こわ]れた物[もの]はすぐに捨[す]てられていた。", "Things were used to the very end."),
          no("繕[つくろ]うことは、お金[かね]がない家[いえ]だけが行[おこな]う恥[は]ずかしいことだった。", "The writer sees beauty, not shame, in it."),
          yes("物[もの]を最後[さいご]まで使[つか]い、傷[きず]も暮[く]らしの一部[いちぶ]として受[う]け入[い]れていた。", "Right: frugality and a generous sense of beauty that accepted damage."),
          no("障子[しょうじ]が破[やぶ]れると、新[あたら]しい障子[しょうじ]に取[と]り替[か]えるのが普通[ふつう]だった。", "Tears were patched with flower-shaped paper."),
        ],
        ["物を最後まで生かそうとする倹約の精神とともに、傷さえも暮らしの記憶として受け入れる、おおらかな美意識があった"],
        "Old daily life combined frugality with an aesthetic that accepted damage.",
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]は、繕[つくろ]うことにどのような価値[かち]があると考[かんが]えているか。",
        [
          no("新[あたら]しく買[か]うより、いつも安[やす]く済[す]むこと", "The writer admits buying new is often cheaper."),
          yes("物[もの]と長[なが]く付[つ]き合[あ]い、愛着[あいちゃく]を育[そだ]てられること", "Right: mended things gain an attachment that new ones lack."),
          no("壊[こわ]れた物[もの]を、新品[しんぴん]と同[おな]じ状態[じょうたい]に戻[もど]せること", "The point is the opposite of erasing the history."),
          no("海外[かいがい]の人々[ひとびと]に、日本[にほん]の文化[ぶんか]を紹介[しょうかい]できること", "Interest abroad is mentioned only in passing."),
        ],
        ["手をかけて直した物には、新品にはない愛着が生まれる"],
        "The last paragraph: mending lets us live with things longer and grow attached to them.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-05-provisional-science",
    level: "N1",
    format: "mid",
    mock: 2,
    title: "Science's provisional answers",
    titleJa: "科学[かがく]の答[こた]えは暫定[ざんてい]的[てき]である",
    purpose: "Read an essay about science and certainty and find out what the writer thinks the public should understand.",
    genre: "editorial",
    segments: [
      para(
        "新[あたら]しい感染[かんせん]症[しょう]が広[ひろ]がった際[さい]、専門[せんもん]家[か]の見解[けんかい]が数[すう]か月[げつ]のうちに変[か]わり、人々[ひとびと]の間[あいだ]に不信[ふしん]感[かん]が広[ひろ]がったことがあった。「言[い]うことがころころ変[か]わる専門[せんもん]家[か]など信用[しんよう]できない」という声[こえ]も聞[き]かれた。",
        "When a new infectious disease spread, experts' views changed within a few months, and distrust spread among the public. People were heard to say, 'You can't trust experts whose story keeps changing.'",
      ),
      para(
        "だが、ここには科学[かがく]についての根本[こんぽん]的[てき]な誤解[ごかい]がある。科学[かがく]の結論[けつろん]は、その時点[じてん]で得[え]られている証拠[しょうこ]に基[もと]づく、最[もっと]も確[たし]からしい説明[せつめい]にすぎない。新[あたら]しいデータが加[くわ]われば、結論[けつろん]が修正[しゅうせい]されるのはむしろ当然[とうぜん]であり、それこそが科学[かがく]が誤[あやま]りを正[ただ]しながら前進[ぜんしん]してきた仕組[しく]みなのだ。見解[けんかい]が変[か]わったこと自体[じたい]は、科学[かがく]がきちんと機能[きのう]していることの証[あか]しだと言[い]ってよい。",
        "But there is a fundamental misunderstanding of science here. A scientific conclusion is no more than the most plausible explanation based on the evidence available at the time. When new data are added, it is if anything natural for conclusions to be revised — that is precisely the mechanism by which science has moved forward, correcting its errors. The fact that views changed can fairly be called proof that science was working properly.",
      ),
      para(
        "とはいえ、専門[せんもん]家[か]の側[がわ]にも課題[かだい]はある。不確[ふたし]かな段階[だんかい]で断定[だんてい]的[てき]な言[い]い方[かた]をすれば、後[あと]で修正[しゅうせい]したときに信頼[しんらい]を損[そこ]なうのは避[さ]けられない。現時点[げんじてん]で分[わ]かっていることと分[わ]かっていないことを区別[くべつ]し、結論[けつろん]が変[か]わりうることを前[まえ]もって伝[つた]えておく必要[ひつよう]がある。そして受[う]け取[と]る側[がわ]も、科学[かがく]に絶対[ぜったい]の正解[せいかい]を求[もと]めるのではなく、暫定[ざんてい]的[てき]な答[こた]えと付[つ]き合[あ]う姿勢[しせい]を身[み]につけるべきではないだろうか。",
        "That said, experts have their own problems. If they speak assertively at an uncertain stage, losing trust when they later revise is unavoidable. They need to distinguish what is known from what is not at the time, and to say in advance that conclusions may change. And those receiving the information should, rather than demanding absolute answers from science, learn to live with provisional ones.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①科学[かがく]についての根本[こんぽん]的[てき]な誤解[ごかい]」とは、どのような誤解[ごかい]か。",
        [
          no("科学[かがく]の結論[けつろん]は、証拠[しょうこ]に基[もと]づいていないという誤解[ごかい]", "The writer says conclusions are based on evidence."),
          no("新[あたら]しいデータは、結論[けつろん]に影響[えいきょう]しないという誤解[ごかい]", "This is not the misunderstanding described."),
          yes("科学[かがく]の結論[けつろん]は、一度[いちど]出[で]れば変[か]わらないものだという誤解[ごかい]", "Right: people distrusted experts because they expected conclusions never to change."),
          no("専門[せんもん]家[か]の見解[けんかい]は、すべて正[ただ]しいという誤解[ごかい]", "The issue is expecting fixed answers, not infallibility of experts."),
        ],
        ["新しいデータが加われば、結論が修正されるのはむしろ当然であり"],
        "Distrust came from expecting fixed answers; the writer explains that revision is natural in science.",
        { quote: "科学についての根本的な誤解", label: "①" },
      ),
      q(
        "q2",
        "content",
        "筆者[ひっしゃ]は、専門[せんもん]家[か]の見解[けんかい]が変[か]わったことをどのようにとらえているか。",
        [
          no("専門[せんもん]家[か]の能力[のうりょく]が足[た]りなかったことを示[しめ]している。", "The writer defends the change."),
          no("人々[ひとびと]の不信[ふしん]感[かん]を招[まね]いたので、避[さ]けるべきだった。", "The change itself is presented as healthy."),
          no("新[あたら]しいデータが不[ふ]正確[せいかく]だったことを示[しめ]している。", "Data quality is not discussed."),
          yes("科学[かがく]が正[ただ]しく働[はたら]いていることの表[あらわ]れである。", "Right: changing views are proof that science is working properly."),
        ],
        ["見解が変わったこと自体は、科学がきちんと機能していることの証しだと言ってよい"],
        "The writer sees the revision as evidence of science functioning as it should.",
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          yes("専門[せんもん]家[か]は不確[ふたし]かさを伝[つた]え、受[う]け手[て]は暫定[ざんてい]的[てき]な答[こた]えを受[う]け入[い]れる姿勢[しせい]を持[も]つべきだ。", "Right: both sides have work to do."),
          no("専門[せんもん]家[か]は、確実[かくじつ]になるまで何[なに]も発言[はつげん]するべきではない。", "The writer asks them to speak while flagging uncertainty."),
          no("受[う]け手[て]は、専門[せんもん]家[か]の見解[けんかい]を疑[うたが]ってかかるべきだ。", "Suspicion is not what the writer recommends."),
          no("科学[かがく]には、絶対[ぜったい]の正解[せいかい]を出[だ]すことが求[もと]められている。", "The writer argues against demanding absolute answers."),
        ],
        ["結論が変わりうることを前もって伝えておく必要がある", "暫定的な答えと付き合う姿勢を身につけるべきではないだろうか"],
        "The last paragraph asks experts to be clear about uncertainty and the public to accept provisional answers.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-06-reading-aloud",
    level: "N1",
    format: "mid",
    mock: 2,
    title: "Reading aloud to children",
    titleJa: "読[よ]み聞[き]かせの時間[じかん]",
    purpose: "Read an essay about reading aloud to children and find out what the writer thinks its real value is.",
    genre: "essay",
    segments: [
      para(
        "子[こ]どもへの読[よ]み聞[き]かせは、語彙[ごい]を増[ふ]やし、読解[どっかい]力[りょく]を育[そだ]てると言[い]われる。そうした効果[こうか]を期待[きたい]して、毎晩[まいばん]欠[か]かさず本[ほん]を読[よ]む親[おや]も多[おお]いだろう。私[わたし]自身[じしん]、娘[むすめ]が幼[おさな]いころは、少[すこ]しでも多[おお]くの言葉[ことば]に触[ふ]れさせようと、意識[いしき]して難[むずか]しめの絵本[えほん]を選[えら]んでいた。疲[つか]れて早[はや]く眠[ねむ]りたい夜[よる]でも、決[き]めた冊数[さっすう]を読[よ]み終[お]えるまでは本[ほん]を閉[と]じなかった。",
        "Reading aloud to children is said to increase their vocabulary and develop their reading ability. Many parents probably read every night without fail, hoping for those effects. I myself, when my daughter was small, deliberately chose rather difficult picture books to expose her to as many words as possible. Even on nights when I was tired and wanted to sleep early, I didn't close the book until I had finished the number I had decided on.",
      ),
      para(
        "ところが、成長[せいちょう]した娘[むすめ]に当時[とうじ]の思[おも]い出[で]を尋[たず]ねると、本[ほん]の内容[ないよう]はほとんど覚[おぼ]えていないという。覚[おぼ]えているのは、布団[ふとん]の中[なか]で私[わたし]の腕[うで]に頭[あたま]をのせて聞[き]いた声[こえ]の響[ひび]きや、同[おな]じ場面[ばめん]で毎回[まいかい]一緒[いっしょ]に笑[わら]ったことばかりだった。読[よ]み間違[まちが]えた私[わたし]を、娘[むすめ]がからかったことまで覚[おぼ]えていた。娘[むすめ]にとって読[よ]み聞[き]かせとは、物語[ものがたり]を学[まな]ぶ時間[じかん]ではなく、親[おや]の存在[そんざい]を全身[ぜんしん]で感[かん]じる時間[じかん]だったのだ。",
        "Yet when I asked my grown-up daughter about her memories of those times, she said she hardly remembered the contents of the books. What she remembered was the sound of my voice as she listened with her head on my arm under the covers, and laughing together at the same scene every time. She even remembered teasing me when I misread a word. For her, being read to was not a time for learning stories but a time for feeling her parent's presence with her whole body.",
      ),
      para(
        "語彙[ごい]や読解[どっかい]力[りょく]が身[み]につくのは、あくまで結果[けっか]の一[ひと]つにすぎないのかもしれない。効果[こうか]を求[もと]めるあまり、本[ほん]を教材[きょうざい]のように扱[あつか]ってしまえば、読[よ]み聞[き]かせの最[もっと]も大切[たいせつ]な部分[ぶぶん]を見落[みお]とすことになる。上手[じょうず]に読[よ]む必要[ひつよう]も、ためになる本[ほん]を選[えら]ぶ必要[ひつよう]もない。子[こ]どもと同[おな]じ物語[ものがたり]の中[なか]で過[す]ごす時間[じかん]そのものに、かけがえのない意味[いみ]があるのだと思[おも]う。",
        "Gaining vocabulary and reading ability may be no more than one of the results. If, in our eagerness for effects, we treat books like teaching materials, we will overlook the most important part of reading aloud. There is no need to read skilfully or to choose improving books. I think the time spent with a child inside the same story is itself irreplaceably meaningful.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "娘[むすめ]が幼[おさな]いころ、筆者[ひっしゃ]が難[むずか]しめの絵本[えほん]を選[えら]んでいたのはなぜか。",
        [
          no("娘[むすめ]が難[むずか]しい本[ほん]を好[この]んだから", "The choice was the writer's, for a purpose."),
          yes("娘[むすめ]に、できるだけ多[おお]くの言葉[ことば]に触[ふ]れさせたかったから", "Right: 少しでも多くの言葉に触れさせようと."),
          no("易[やさ]しい本[ほん]は、すぐに読[よ]み終[お]わってしまうから", "Length is not mentioned."),
          no("ほかの親[おや]たちに、そう勧[すす]められたから", "No one recommended it."),
        ],
        ["少しでも多くの言葉に触れさせようと、意識して難しめの絵本を選んでいた"],
        "The writer wanted to expose the daughter to as many words as possible.",
      ),
      q(
        "q2",
        "content",
        "成長[せいちょう]した娘[むすめ]が覚[おぼ]えていたのは、どのようなことか。",
        [
          yes("親[おや]の声[こえ]の響[ひび]きや、一緒[いっしょ]に笑[わら]った時間[じかん]", "Right: the voice, her head on the parent's arm, laughing together."),
          no("読[よ]んでもらった本[ほん]の内容[ないよう]", "She hardly remembered the contents."),
          no("難[むずか]しい言葉[ことば]の意味[いみ]", "Vocabulary is not what stayed with her."),
          no("一人[ひとり]で本[ほん]を読[よ]めるようになった日[ひ]のこと", "Not mentioned."),
        ],
        ["覚えているのは、布団の中で私の腕に頭をのせて聞いた声の響きや、同じ場面で毎回一緒に笑ったことばかりだった"],
        "She remembered the closeness, not the stories.",
      ),
      q(
        "q3",
        "author",
        "読[よ]み聞[き]かせについて、筆者[ひっしゃ]が最[もっと]も言[い]いたいことは何[なに]か。",
        [
          no("語彙[ごい]を増[ふ]やすには、難[むずか]しい本[ほん]を選[えら]ぶべきだ。", "The writer moves away from that aim."),
          no("上手[じょうず]に読[よ]めなければ、効果[こうか]はない。", "There is no need to read skilfully."),
          no("ためになる本[ほん]を選[えら]べば、読解[どっかい]力[りょく]が育[そだ]つ。", "Choosing improving books is called unnecessary."),
          yes("子[こ]どもと物語[ものがたり]の時間[じかん]を共[とも]にすること自体[じたい]に意味[いみ]がある。", "Right: the shared time itself is irreplaceably meaningful."),
        ],
        ["子どもと同じ物語の中で過ごす時間そのものに、かけがえのない意味があるのだと思う"],
        "The writer's conclusion: the shared time is what matters most.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-07-shopping-street",
    level: "N1",
    format: "mid",
    mock: 3,
    title: "What the shopping street did",
    titleJa: "商店[しょうてん]街[がい]が担[にな]っていたもの",
    purpose: "Read an article about a declining shopping street and find out what roles the writer says it played.",
    genre: "article",
    segments: [
      para(
        "郊外[こうがい]に大型[おおがた]店[てん]が進出[しんしゅつ]して以来[いらい]、地方[ちほう]の商店[しょうてん]街[がい]は衰退[すいたい]の一途[いっと]をたどってきた。シャッターを下[お]ろしたままの店[みせ]が並[なら]ぶ通[とお]りは、今[いま]や珍[めずら]しい光景[こうけい]ではない。品[しな]ぞろえや価格[かかく]で大型[おおがた]店[てん]にかなわない以上[いじょう]、それも時代[じだい]の流[なが]れだと受[う]け止[と]める人[ひと]は多[おお]いだろう。",
        "Since large stores moved into the suburbs, local shopping streets have been in steady decline. Streets lined with shops whose shutters stay down are no longer an unusual sight. Since they can't compete with large stores on range or price, many people probably accept this as the way things are going.",
      ),
      para(
        "しかし、商店[しょうてん]街[がい]が失[うしな]われて初[はじ]めて、その存在[そんざい]が果[は]たしていた役割[やくわり]に気[き]づかされることがある。ある町[まち]では、商店[しょうてん]街[がい]の店主[てんしゅ]たちが、毎日[まいにち]買[か]い物[もの]に来[く]る高齢[こうれい]者[しゃ]の様子[ようす]を自然[しぜん]に見守[みまも]っていた。顔[かお]を見[み]せない日[ひ]が続[つづ]けば、誰[だれ]かが声[こえ]をかけに行[い]く。子[こ]どもたちの登[とう]下校[げこう]を店先[みせさき]から見届[みとど]けるのも、日常[にちじょう]の一部[いちぶ]だった。店主[てんしゅ]たちは、それを特別[とくべつ]な活動[かつどう]だとは思[おも]っていなかっただろう。商店[しょうてん]街[がい]は、物[もの]を売[う]り買[か]いする場[ば]であると同時[どうじ]に、地域[ちいき]の人々[ひとびと]のつながりを支[ささ]える場[ば]でもあったのだ。",
        "But sometimes it is only after a shopping street is lost that we notice the roles it was playing. In one town, the shopkeepers naturally kept an eye on the elderly people who came shopping every day. If someone didn't show their face for several days, someone would go to check on them. Seeing children safely to and from school from the shop fronts was also part of daily life. The shopkeepers probably didn't think of this as anything special. The shopping street was a place for buying and selling, and at the same time a place supporting the bonds between local people.",
      ),
      para(
        "大型[おおがた]店[てん]の便利[べんり]さを否定[ひてい]するつもりはない。ただ、商店[しょうてん]街[がい]を単[たん]なる経済[けいざい]の問題[もんだい]としてとらえると、こうした目[め]に見[み]えない機能[きのう]は計算[けいさん]に入[はい]らない。商店[しょうてん]街[がい]が消[き]えた後[あと]、高齢[こうれい]者[しゃ]の見守[みまも]りのために新[あら]たな費用[ひよう]をかけている地域[ちいき]もあると聞[き]く。地域[ちいき]の暮[く]らしを考[かんが]えるうえでは、効率[こうりつ]とは別[べつ]の物差[ものさ]しも必要[ひつよう]なのではないだろうか。",
        "I don't intend to deny the convenience of large stores. But if we see shopping streets purely as an economic question, invisible functions like these don't enter the calculation. I hear that some areas, after their shopping street disappeared, are now spending new money to watch over elderly residents. In thinking about local life, don't we also need a yardstick other than efficiency?",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "商店[しょうてん]街[がい]の衰退[すいたい]について、多[おお]くの人[ひと]はどのように受[う]け止[と]めていると筆者[ひっしゃ]は考[かんが]えているか。",
        [
          no("大型[おおがた]店[てん]のせいで、不公平[ふこうへい]な競争[きょうそう]が起[お]きていると考[かんが]えている。", "The writer says many accept it."),
          no("商店[しょうてん]街[がい]を、行政[ぎょうせい]が守[まも]るべきだと考[かんが]えている。", "Government action is not mentioned."),
          no("商店[しょうてん]街[がい]の店主[てんしゅ]の努力[どりょく]が足[た]りないと考[かんが]えている。", "Blame is not mentioned."),
          yes("大型[おおがた]店[てん]にかなわない以上[いじょう]、仕方[しかた]がないと考[かんが]えている。", "Right: many accept it as the way things are going."),
        ],
        ["品ぞろえや価格で大型店にかなわない以上、それも時代の流れだと受け止める人は多いだろう"],
        "Many people see the decline as an unavoidable trend.",
      ),
      q(
        "q2",
        "content",
        "ある町[まち]の商店[しょうてん]街[がい]は、どのような役割[やくわり]を果[は]たしていたか。",
        [
          no("高齢[こうれい]者[しゃ]に、安[やす]い品物[しなもの]を届[とど]けていた。", "Delivery is not mentioned."),
          no("子[こ]どもたちに、商売[しょうばい]の仕方[しかた]を教[おし]えていた。", "They watched children go to and from school."),
          yes("高齢[こうれい]者[しゃ]や子[こ]どもを見守[みまも]り、地域[ちいき]のつながりを支[ささ]えていた。", "Right: shopkeepers kept an eye on the elderly and children."),
          no("大型[おおがた]店[てん]と協力[きょうりょく]して、品[しな]ぞろえを増[ふ]やしていた。", "No cooperation is mentioned."),
        ],
        ["商店街は、物を売り買いする場であると同時に、地域の人々のつながりを支える場でもあったのだ"],
        "Besides trade, the street supported community ties by watching over people.",
      ),
      q(
        "q3",
        "underline",
        "「①効率[こうりつ]とは別[べつ]の物差[ものさ]し」とは、どのようなものか。",
        [
          no("大型[おおがた]店[てん]の品[しな]ぞろえや価格[かかく]を比[くら]べる基準[きじゅん]", "That is precisely the efficiency yardstick."),
          yes("地域[ちいき]の人々[ひとびと]を見守[みまも]り、つなぐ働[はたら]きを評価[ひょうか]する基準[きじゅん]", "Right: invisible functions that economic calculation leaves out."),
          no("商店[しょうてん]街[がい]の売[う]り上[あ]げを計算[けいさん]する方法[ほうほう]", "That is the economic view the writer finds insufficient."),
          no("店[みせ]の数[かず]を増[ふ]やすための計画[けいかく]", "Not mentioned."),
        ],
        ["こうした目に見えない機能は計算に入らない"],
        "The other yardstick would count the invisible community functions that economics ignores.",
        { quote: "効率とは別の物差し", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-08-eighty-percent",
    level: "N1",
    format: "mid",
    mock: 3,
    title: "Eighty per cent",
    titleJa: "八[はち]割[わり]の完成[かんせい]度[ど]",
    purpose: "Read an essay about perfectionism and find out what the writer learned.",
    genre: "essay",
    segments: [
      para(
        "以前[いぜん]の私[わたし]は、仕事[しごと]の資料[しりょう]を完璧[かんぺき]に仕上[しあ]げなければ気[き]が済[す]まなかった。誤字[ごじ]が一[ひと]つでもあれば、提出[ていしゅつ]を遅[おく]らせてでも直[なお]した。細部[さいぶ]までこだわることが、仕事[しごと]に対[たい]する誠実[せいじつ]さだと信[しん]じていたからだ。そのため、締[し]め切[き]り前[まえ]の数日[すうじつ]は、毎晩[まいばん]遅[おそ]くまで資料[しりょう]に手[て]を入[い]れ続[つづ]けるのが常[つね]だった。",
        "I used to be unable to rest until work documents were perfect. If there was even one typo, I would fix it even if it delayed submission. I believed that attention to every detail was what being conscientious about work meant. So in the days before a deadline, I would always keep working on documents late into every night.",
      ),
      para(
        "転機[てんき]は、新[あたら]しく来[き]た上司[じょうし]の一言[ひとこと]だった。「八[はち]割[わり]の出来[でき]でいいから、まず見[み]せてほしい」。半信半疑[はんしんはんぎ]で、作[つく]りかけの資料[しりょう]を見[み]せたところ、上司[じょうし]は私[わたし]が時間[じかん]をかけようとしていた部分[ぶぶん]にはほとんど関心[かんしん]を示[しめ]さず、むしろ方向[ほうこう]性[せい]そのものに修正[しゅうせい]を求[もと]めた。もし完璧[かんぺき]に仕上[しあ]げてから提出[ていしゅつ]していたら、その努力[どりょく]の大半[たいはん]は無駄[むだ]になっていただろう。上司[じょうし]は、全体[ぜんたい]の方向[ほうこう]が決[き]まらないうちに細部[さいぶ]を磨[みが]いても意味[いみ]がないと言[い]った。",
        "The turning point was something my new boss said: 'Eighty per cent is fine — just show me first.' Half doubting, I showed her an unfinished document. She showed almost no interest in the parts I had been planning to spend time on, and instead asked me to change the direction itself. Had I finished it perfectly before submitting, most of that effort would have been wasted. She said there was no point polishing details before the overall direction was decided.",
      ),
      para(
        "完璧[かんぺき]を目指[めざ]すこと自体[じたい]は悪[わる]いことではない。ただ、一人[ひとり]で抱[かか]え込[こ]んで磨[みが]き続[つづ]けるより、早[はや]い段階[だんかい]で他人[たにん]の目[め]を通[とお]したほうが、結果[けっか]として質[しつ]の高[たか]いものになることは多[おお]い。仕上[しあ]げにこだわるのは、方向[ほうこう]が定[さだ]まってからでも遅[おそ]くないのだ。今[いま]では、迷[まよ]ったときほど早[はや]めに見[み]せるようにしている。",
        "Aiming for perfection is not bad in itself. But rather than keeping work to yourself and polishing it alone, passing it before others' eyes at an early stage often produces higher quality in the end. It is not too late to fuss over the finish once the direction is settled. Now, the more unsure I am, the earlier I show my work.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "以前[いぜん]の筆者[ひっしゃ]が、資料[しりょう]を完璧[かんぺき]に仕上[しあ]げようとしたのはなぜか。",
        [
          yes("細部[さいぶ]にこだわることが、仕事[しごと]への誠実[せいじつ]さだと信[しん]じていたから", "Right: the writer saw attention to detail as conscientiousness."),
          no("上司[じょうし]に、完璧[かんぺき]な資料[しりょう]を求[もと]められていたから", "The new boss asked for the opposite."),
          no("提出[ていしゅつ]が遅[おく]れても、問題[もんだい]にならなかったから", "Delay is not given as a reason."),
          no("誤字[ごじ]があると、資料[しりょう]が受[う]け取[と]ってもらえなかったから", "No such rule is mentioned."),
        ],
        ["細部までこだわることが、仕事に対する誠実さだと信じていたからだ"],
        "The first paragraph gives the reason: perfection felt like integrity.",
      ),
      q(
        "q2",
        "reference",
        "「①その努力[どりょく]」とは、どのような努力[どりょく]か。",
        [
          no("八[はち]割[わり]の出来[でき]で、早[はや]めに資料[しりょう]を見[み]せる努力[どりょく]", "That is what the boss asked for; その努力 refers to the opposite."),
          yes("資料[しりょう]を細部[さいぶ]まで完璧[かんぺき]に仕上[しあ]げてから提出[ていしゅつ]しようとする努力[どりょく]", "Right: その努力 is the effort of perfecting the document before submitting it."),
          no("新[あたら]しい上司[じょうし]に、気[き]に入[い]られようとする努力[どりょく]", "Pleasing the boss is not mentioned."),
          no("上司[じょうし]の言葉[ことば]を、半分[はんぶん]疑[うたが]いながら聞[き]く努力[どりょく]", "Doubting the boss is the writer's attitude, not an effort referred to."),
        ],
        ["もし完璧に仕上げてから提出していたら"],
        "その努力 points to the work of finishing the document perfectly before submitting it, which would have been wasted.",
        { quote: "その努力", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("完璧[かんぺき]を目指[めざ]すことは、仕事[しごと]では悪[わる]いことだ。", "The writer says it isn't bad in itself."),
          no("資料[しりょう]は、八[はち]割[わり]できたら提出[ていしゅつ]して終[お]わりにすればよい。", "Eighty per cent is for an early look, not the final product."),
          yes("早[はや]い段階[だんかい]で他人[たにん]に見[み]せたほうが、よいものができることが多[おお]い。", "Right: passing work before others early often improves quality."),
          no("迷[まよ]ったときは、一人[ひとり]でじっくり考[かんが]えるべきだ。", "The writer now shows work earlier when unsure."),
        ],
        ["早い段階で他人の目を通したほうが、結果として質の高いものになることは多い"],
        "The writer now values early feedback over solitary polishing.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-mid-09-satoyama",
    level: "N1",
    format: "mid",
    mock: 3,
    title: "A forest that needs people",
    titleJa: "人[ひと]の手[て]が育[そだ]てた森[もり]",
    purpose: "Read an article about village woodlands and find out why the writer says leaving them alone harms them.",
    genre: "article",
    segments: [
      para(
        "自然[しぜん]を守[まも]るとは、人間[にんげん]が手[て]を加[くわ]えずにそのままにしておくことだ、と考[かんが]える人[ひと]は多[おお]い。だが、日本[にほん]の里山[さとやま]に限[かぎ]って言[い]えば、その考[かんが]えは必[かなら]ずしも当[あ]てはまらない。",
        "Many people think that protecting nature means leaving it as it is, without human interference. But as far as Japan's satoyama — the woodlands around villages — are concerned, that idea does not necessarily apply.",
      ),
      para(
        "里山[さとやま]の雑木林[ぞうきばやし]は、かつて人々[ひとびと]が燃料[ねんりょう]や肥料[ひりょう]を得[え]るために、定期[ていき]的[てき]に木[き]を切[き]り、落[お]ち葉[ば]をかき集[あつ]めてきた場所[ばしょ]である。木[き]が切[き]られると林[はやし]の中[なか]に光[ひかり]が差[さ]し込[こ]み、背[せ]の低[ひく]い草花[くさばな]が育[そだ]つ。その草花[くさばな]を目当[めあ]てに虫[むし]が集[あつ]まり、さらにそれを食[た]べる鳥[とり]や小[しょう]動物[どうぶつ]がやってくる。人[ひと]の手[て]が適度[てきど]に入[はい]ることで、多様[たよう]な生[い]き物[もの]が暮[く]らせる環境[かんきょう]が保[たも]たれてきたのだ。ところが、燃料[ねんりょう]が石油[せきゆ]やガスに置[お]き換[か]わると、雑木林[ぞうきばやし]は放置[ほうち]されるようになった。木々[きぎ]は生[お]い茂[しげ]って林[はやし]は暗[くら]くなり、光[ひかり]を好[この]む植物[しょくぶつ]が姿[すがた]を消[け]した。それとともに、そこに依存[いぞん]していた生[い]き物[もの]たちも減[へ]ってしまったのである。",
        "The mixed woodlands of satoyama were places where people regularly cut trees and raked up fallen leaves to obtain fuel and fertiliser. When trees are cut, light pours into the woods and low-growing plants flourish. Insects gather for those plants, and birds and small animals come to eat them. With moderate human involvement, an environment where diverse creatures could live was maintained. But when fuel was replaced by oil and gas, the woodlands were abandoned. The trees grew dense, the woods became dark, and light-loving plants disappeared. Along with them, the creatures that depended on them declined.",
      ),
      para(
        "人間[にんげん]と自然[しぜん]を対立[たいりつ]するものとしてとらえるだけでは、こうした環境[かんきょう]を守[まも]ることはできない。人[ひと]が関[かか]わり続[つづ]けることで成[な]り立[た]つ自然[しぜん]もあるという事実[じじつ]を踏[ふ]まえ、地域[ちいき]の人々[ひとびと]と協力[きょうりょく]しながら、手入[てい]れを再[ふたた]び担[にな]う仕組[しく]みを作[つく]ることが求[もと]められている。",
        "Seeing humans and nature only as opposed cannot protect environments like these. Starting from the fact that some nature exists only through continued human involvement, we need to build systems, in cooperation with local people, for taking up its care once again.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "かつて里山[さとやま]の雑木林[ぞうきばやし]で、人々[ひとびと]は何[なに]をしていたか。",
        [
          no("木[き]を植[う]えて、新[あたら]しい林[はやし]を作[つく]っていた。", "They cut trees and gathered leaves."),
          yes("燃料[ねんりょう]や肥料[ひりょう]を得[え]るために、木[き]を切[き]ったり落[お]ち葉[ば]を集[あつ]めたりしていた。", "Right: regular cutting and leaf-gathering for fuel and fertiliser."),
          no("生[い]き物[もの]を守[まも]るために、林[はやし]に入[はい]るのを禁[きん]じていた。", "People used the woods actively."),
          no("石油[せきゆ]やガスを使[つか]って、林[はやし]を管理[かんり]していた。", "Oil and gas replaced woodland fuel, leading to neglect."),
        ],
        ["燃料や肥料を得るために、定期的に木を切り、落ち葉をかき集めてきた場所である"],
        "The woodlands supplied fuel and fertiliser through regular cutting and raking.",
      ),
      q(
        "q2",
        "reason",
        "雑木林[ぞうきばやし]が放置[ほうち]されると、生[い]き物[もの]が減[へ]ったのはなぜか。",
        [
          no("人[ひと]が林[はやし]に入[はい]らなくなり、生[い]き物[もの]に餌[えさ]を与[あた]えなくなったから", "Feeding is not mentioned."),
          no("石油[せきゆ]やガスの使用[しよう]で、空気[くうき]が汚[よご]れたから", "Pollution is not the cause given."),
          yes("林[はやし]が暗[くら]くなって光[ひかり]を好[この]む植物[しょくぶつ]が消[き]え、それに頼[たよ]る生[い]き物[もの]も減[へ]ったから", "Right: the chain from light to plants to insects to birds broke."),
          no("木[き]が切[き]られすぎて、林[はやし]がなくなったから", "The opposite: trees grew dense."),
        ],
        ["木々は生い茂って林は暗くなり、光を好む植物が姿を消した", "そこに依存していた生き物たちも減ってしまった"],
        "Without cutting, the woods darkened, light-loving plants vanished, and dependent creatures declined.",
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("自然[しぜん]を守[まも]るには、人間[にんげん]が一切[いっさい]手[て]を加[くわ]えないことが大切[たいせつ]だ。", "The writer says this doesn't apply to satoyama."),
          no("里山[さとやま]は、石油[せきゆ]やガスを使[つか]わなくなれば元[もと]に戻[もど]る。", "Not suggested."),
          no("雑木林[ぞうきばやし]は、新[あたら]しい森[もり]に作[つく]り替[か]えるべきだ。", "The writer wants the old care resumed, not replacement."),
          yes("人[ひと]が関[かか]わり続[つづ]けることで保[たも]たれる自然[しぜん]もあり、手入[てい]れを担[にな]う仕組[しく]みが必要[ひつよう]だ。", "Right: some nature depends on human care, so systems for it are needed."),
        ],
        ["人が関わり続けることで成り立つ自然もあるという事実を踏まえ", "手入れを再び担う仕組みを作ることが求められている"],
        "The conclusion: some nature needs people, and care must be organised again.",
      ),
    ],
    glossary: [],
  }),
];
