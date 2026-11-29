/**
 * N2 主張理解 — an argued essay of about 900字 (accepted 720–1080), three
 * questions each; the writer's claim is inferred from the argument and is
 * never simply stated in the first sentence. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N2_THEMATIC = [
  passage({
    slug: "n2-thematic-01-time-well-wasted",
    level: "N2",
    format: "thematic",
    mock: 1,
    title: "Time well wasted",
    titleJa: "回[まわ]り道[みち]の価値[かち]",
    purpose: "Read an essay about efficiency and work out what the writer is arguing for.",
    genre: "editorial",
    segments: [
      para(
        "最近[さいきん]、「タイパ」という言葉[ことば]をよく耳[みみ]にする。「タイムパフォーマンス」の略[りゃく]で、使[つか]った時間[じかん]に対[たい]してどれだけの効果[こうか]があったかを表[あらわ]す言葉[ことば]だ。映画[えいが]を倍速[ばいそく]で見[み]たり、要約[ようやく]サイトで本[ほん]の内容[ないよう]だけを知[し]ったりするのは、タイパを重視[じゅうし]する行動[こうどう]の典型[てんけい]だろう。スマートフォン一[ひと]つで何[なに]でも調[しら]べられる時代[じだい]、私[わたし]たちは常[つね]に「もっと速[はや]く」を求[もと]められているようにも見[み]える。限[かぎ]られた時間[じかん]を有効[ゆうこう]に使[つか]いたいという気持[きも]ちは、よく分[わ]かる。",
        "These days you often hear the word taipa, short for 'time performance' — how much effect you get for the time you spend. Watching films at double speed, or learning only the content of a book from a summary site, are typical examples of valuing time performance. In an age when you can look anything up with a single smartphone, we seem to be constantly asked to go 'faster'. I fully understand wanting to use limited time well.",
      ),
      para(
        "しかし、何[なに]でも効率[こうりつ]で測[はか]ろうとすることに、私[わたし]は疑問[ぎもん]を感[かん]じている。効率[こうりつ]よく手[て]に入[い]れたものは、案外[あんがい]すぐに忘[わす]れてしまうからだ。倍速[ばいそく]で見[み]た映画[えいが]の筋[すじ]を、1週間[しゅうかん]後[ご]にどれだけ覚[おぼ]えているだろうか。要約[ようやく]で読[よ]んだ本[ほん]について、自分[じぶん]の言葉[ことば]で語[かた]ることができるだろうか。",
        "But I have doubts about trying to measure everything by efficiency, because what we acquire efficiently tends to be forgotten surprisingly quickly. How much of the plot of a film watched at double speed do we remember a week later? Can we talk in our own words about a book we read as a summary?",
      ),
      para(
        "学生[がくせい]時代[じだい]、私[わたし]は図書館[としょかん]で調[しら]べ物[もの]をするのが好[す]きだった。目当[めあ]ての資料[しりょう]を探[さが]して棚[たな]の間[あいだ]を歩[ある]き回[まわ]り、関係[かんけい]のない本[ほん]に気[き]を取[と]られて、気[き]がつくと何[なん]時間[じかん]もたっていることがよくあった。今[いま]思[おも]えば、ずいぶん時間[じかん]を無駄[むだ]にしたものだ。だが、そうして偶然[ぐうぜん]手[て]に取[と]った本[ほん]の中[なか]に、後[のち]に私[わたし]の研究[けんきゅう]テーマとなる考[かんが]え方[かた]があった。もし検索[けんさく]して必要[ひつよう]な部分[ぶぶん]だけを読[よ]んでいたら、その本[ほん]に出会[であ]うことはなかっただろう。",
        "As a student I loved doing research in the library. Walking between the shelves looking for the material I wanted, I would get distracted by unrelated books and often found that hours had passed. Looking back, I wasted a great deal of time. Yet in a book I picked up by chance like that was the idea that later became my research theme. Had I searched and read only the parts I needed, I would never have come across that book.",
      ),
      para(
        "効率[こうりつ]を重視[じゅうし]する方法[ほうほう]は、目的[もくてき]がはっきりしているときには力[ちから]を発揮[はっき]する。だが、新[あたら]しい発想[はっそう]や深[ふか]い理解[りかい]は、遠回[とおまわ]りや寄[よ]り道[みち]の中[なか]から生[う]まれることが多[おお]い。回[まわ]り道[みち]をしてたどり着[つ]いた知識[ちしき]は、自分[じぶん]で考[かんが]え、迷[まよ]った経験[けいけん]と結[むす]びついているため、簡単[かんたん]には忘[わす]れない。また、目的[もくてき]と関係[かんけい]のないものに触[ふ]れることで、それまで考[かんが]えもしなかった問題[もんだい]に気[き]づくこともある。",
        "Efficiency-minded methods come into their own when the goal is clear. But new ideas and deep understanding often come from detours and side trips. Knowledge reached by a roundabout route is tied to the experience of thinking and getting lost yourself, so it isn't easily forgotten. And by touching things unrelated to your goal, you sometimes notice problems you had never even thought of.",
      ),
      para(
        "もちろん、すべての時間[じかん]を自由[じゆう]に使[つか]えるわけではない。だからこそ、効率[こうりつ]を求[もと]める時間[じかん]とは別[べつ]に、目的[もくてき]を決[き]めずに過[す]ごす時間[じかん]を意識[いしき]して残[のこ]しておくことが大切[たいせつ]なのではないか。一見[いっけん]無駄[むだ]に見[み]える時間[じかん]こそが、人[ひと]を豊[ゆた]かにするのだと私[わたし]は考[かんが]えている。",
        "Of course, we can't use all our time freely. That is exactly why, I think, it is important to keep, deliberately, some time spent without a set goal, separate from the time in which we pursue efficiency. I believe that it is time that seems wasted at first glance that enriches people.",
      ),
    ],
    questions: [
      q(
        "q1",
        "underline",
        "「①効率[こうりつ]よく手[て]に入[い]れたものは、案外[あんがい]すぐに忘[わす]れてしまう」とあるが、その例[れい]として筆者[ひっしゃ]が挙[あ]げているのはどれか。",
        [
          no("図書館[としょかん]で、目当[めあ]ての資料[しりょう]を探[さが]すのに何[なん]時間[じかん]もかかること", "That is the writer's example of a slow, roundabout way of learning."),
          no("検索[けんさく]して、必要[ひつよう]な部分[ぶぶん]だけを読[よ]むこと", "That is an efficient way of getting information, not an example of forgetting."),
          yes("倍速[ばいそく]で見[み]た映画[えいが]の筋[すじ]を、しばらくすると覚[おぼ]えていないこと", "Right: the very next sentence asks how much of a double-speed film we remember a week later."),
          no("要約[ようやく]サイトで、本[ほん]の内容[ないよう]をすぐに知[し]ることができること", "That describes the efficiency itself, not what is forgotten afterwards."),
        ],
        ["倍速で見た映画の筋を、1週間後にどれだけ覚えているだろうか"],
        "The questions that follow the underlined sentence give the examples: films seen at double speed and books read as summaries are soon forgotten.",
        { quote: "効率よく手に入れたものは、案外すぐに忘れてしまう", label: "①" },
      ),
      q(
        "q2",
        "content",
        "筆者[ひっしゃ]の学生[がくせい]時代[じだい]の経験[けいけん]について、正[ただ]しいものはどれか。",
        [
          no("検索[けんさく]を使[つか]って、研究[けんきゅう]テーマを効率[こうりつ]よく見[み]つけた。", "The writer says searching would have meant never finding that book."),
          yes("偶然[ぐうぜん]手[て]に取[と]った本[ほん]から、後[ご]の研究[けんきゅう]テーマとなる考[かんが]え方[かた]を得[え]た。", "Right: a book picked up by chance held the idea that became the research theme."),
          no("図書館[としょかん]で時間[じかん]を無駄[むだ]にしたことを、今[いま]も後悔[こうかい]している。", "The writer calls it a waste but shows it paid off; there is no regret."),
          no("目当[めあ]ての資料[しりょう]がすぐに見[み]つかり、研究[けんきゅう]が早[はや]く進[すす]んだ。", "The writer often lost hours wandering the shelves."),
        ],
        ["偶然手に取った本の中に、後に私の研究テーマとなる考え方があった"],
        "The third paragraph: a chance find in the library gave the writer the idea for their research.",
      ),
      q(
        "q3",
        "gist",
        "この文章[ぶんしょう]で筆者[ひっしゃ]が最[もっと]も言[い]いたいことは何[なに]か。",
        [
          no("効率[こうりつ]を重視[じゅうし]する方法[ほうほう]は、役[やく]に立[た]たないのでやめるべきだ。", "The writer says efficiency works well when the goal is clear."),
          no("本[ほん]は要約[ようやく]ではなく、最初[さいしょ]から最後[さいご]まで読[よ]むべきだ。", "Summaries are one example; the claim is broader."),
          no("学生[がくせい]時代[じだい]には、できるだけ多[おお]くの時間[じかん]を図書館[としょかん]で過[す]ごすべきだ。", "The library is the writer's example, not a recommendation."),
          yes("効率[こうりつ]を求[もと]めるだけでなく、目的[もくてき]のない時間[じかん]も意識[いしき]して持[も]つことが大切[たいせつ]だ。", "Right: keep time without a set goal alongside time spent on efficiency."),
        ],
        ["効率を求める時間とは別に、目的を決めずに過ごす時間を意識して残しておくことが大切なのではないか"],
        "The final paragraph draws the conclusion: alongside efficient time, deliberately keep time with no set goal.",
      ),
    ],
    glossary: [gloss("効率", "こうりつ", "efficiency"),
      gloss("倍速", "ばいそく", "double speed"),
      gloss("要約", "ようやく", "summary"),
      gloss("寄り道", "よりみち", "side trip; detour"), gloss("調べ物", "しらべもの", "research; looking things up"), gloss("結びつく", "むすびつく", "to be linked"), gloss("後悔", "こうかい", "regret")],
  }),

  passage({
    slug: "n2-thematic-02-what-to-praise",
    level: "N2",
    format: "thematic",
    mock: 2,
    title: "What to praise",
    titleJa: "ほめ方[かた]を考[かんが]える",
    purpose: "Read an essay about praising children and work out what kind of praise the writer recommends.",
    genre: "editorial",
    segments: [
      para(
        "子[こ]どもを育[そだ]てるうえで、ほめることが大切[たいせつ]だとよく言[い]われる。しかられてばかりでは、子[こ]どもは自信[じしん]を失[うしな]い、新[あたら]しいことに挑戦[ちょうせん]しようとしなくなる。ほめられることで意欲[いよく]がわき、もっと頑張[がんば]ろうと思[おも]えるのだ。最近[さいきん]では、子[こ]どもの自信[じしん]を育[そだ]てるために、とにかくほめることを勧[すす]める本[ほん]も多[おお]い。そのため、学校[がっこう]でも家庭[かてい]でも、子[こ]どものよいところを見[み]つけてほめるように心[こころ]がけている大人[おとな]は多[おお]い。",
        "It is often said that praise is important in bringing up children. If they are only ever scolded, children lose confidence and stop trying new things. Being praised makes them keen and want to try harder. These days many books recommend praising children as much as possible to build their confidence. For that reason, many adults, at school and at home, make a point of finding children's good points and praising them.",
      ),
      para(
        "しかし、ほめ方[かた]によっては、かえって子[こ]どもの成長[せいちょう]を妨[さまた]げることもあるという。ある研究[けんきゅう]では、テストでよい点[てん]を取[と]った子[こ]どもを二[ふた]つのグループに分[わ]け、一方[いっぽう]には「頭[あたま]がいいね」と才能[さいのう]をほめ、もう一方[いっぽう]には「よく頑張[がんば]ったね」と努力[どりょく]をほめた。その後[ご]、難[むずか]しい問題[もんだい]と易[やさ]しい問題[もんだい]のどちらに取[と]り組[く]むかを選[えら]ばせたところ、才能[さいのう]をほめられた子[こ]どもの多[おお]くは易[やさ]しい問題[もんだい]を選[えら]んだ。難[むずか]しい問題[もんだい]に失敗[しっぱい]すると、「頭[あたま]がいい」という評価[ひょうか]を失[うしな]うのではないかと恐[おそ]れたためだと考[かんが]えられている。一方[いっぽう]、努力[どりょく]をほめられた子[こ]どもは、難[むずか]しい問題[もんだい]に進[すす]んで挑戦[ちょうせん]したという。",
        "But depending on how it is done, praise can actually hold children back. In one study, children who had scored well on a test were split into two groups: one was praised for talent ('You're clever'), the other for effort ('You worked hard'). When they were then allowed to choose between a hard problem and an easy one, most of the children praised for talent chose the easy one. It is thought they feared that failing at a hard problem would cost them their 'clever' label. The children praised for effort, by contrast, willingly took on the hard problem.",
      ),
      para(
        "この結果[けっか]は、私[わたし]自身[じしん]の経験[けいけん]とも重[かさ]なる。子[こ]どものころ、私[わたし]は周[まわ]りから「絵[え]が上手[じょうず]だね」とよく言[い]われていた。ところが、そう言[い]われるほど、うまく描[か]けないかもしれない新[あたら]しい描[か]き方[かた]を試[ため]すのが怖[こわ]くなった。結局[けっきょく]、私[わたし]は同[おな]じような絵[え]ばかり描[か]くようになり、中学生[ちゅうがくせい]になるころには、絵[え]を描[か]くこと自体[じたい]をやめてしまった。周[まわ]りの大人[おとな]たちは、私[わたし]を喜[よろこ]ばせようとしてほめてくれたのだろう。それが重荷[おもに]になるとは、だれも思[おも]っていなかったはずだ。",
        "This result matches my own experience. As a child I was often told by people around me, 'You're good at drawing.' But the more I was told so, the more afraid I became of trying new ways of drawing that might not turn out well. In the end I drew only the same kind of picture, and by the time I reached junior high I had stopped drawing altogether. The adults around me surely praised me to make me happy. None of them can have imagined it would become a burden.",
      ),
      para(
        "ほめることそのものが悪[わる]いわけではない。大切[たいせつ]なのは、何[なに]をほめるかである。結果[けっか]が出[で]なかったときにも、「どこを工夫[くふう]したの」と、取[と]り組[く]んだ過程[かてい]に目[め]を向[む]けることができる。生[う]まれ持[も]った才能[さいのう]ではなく、工夫[くふう]したことや最後[さいご]までやり抜[ぬ]いたことといった、本人[ほんにん]の努力[どりょく]で変[か]えられる部分[ぶぶん]をほめれば、子[こ]どもは失敗[しっぱい]を恐[おそ]れずに挑戦[ちょうせん]し続[つづ]けることができるだろう。",
        "Praise itself is not bad. What matters is what you praise. Even when the result is disappointing, you can turn your attention to the process, asking 'What did you try out?' If you praise the parts children can change through their own effort — what they worked out, or that they saw something through to the end — rather than the talent they were born with, they will be able to keep taking on challenges without fearing failure.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "研究[けんきゅう]で、才能[さいのう]をほめられた子[こ]どもの多[おお]くが易[やさ]しい問題[もんだい]を選[えら]んだのはなぜだと考[かんが]えられているか。",
        [
          yes("失敗[しっぱい]して、「頭[あたま]がいい」という評価[ひょうか]を失[うしな]うのが怖[こわ]かったから", "Right: they feared losing the 'clever' label by failing."),
          no("難[むずか]しい問題[もんだい]に取[と]り組[く]む時間[じかん]がなかったから", "Time is not mentioned."),
          no("易[やさ]しい問題[もんだい]のほうが、ほめられやすいと思[おも]ったから", "The fear was of losing praise through failure, not of earning more."),
          no("努力[どりょく]をほめられた子[こ]どもに、負[ま]けたくなかったから", "The groups are not competing."),
        ],
        ["難しい問題に失敗すると、「頭がいい」という評価を失うのではないかと恐れたためだと考えられている"],
        "The study's explanation is stated directly: fear of losing the 'clever' label.",
      ),
      q(
        "q2",
        "underline",
        "「①同[おな]じような絵[え]ばかり描[か]くようになり」とあるが、それはなぜか。",
        [
          no("新[あたら]しい描[か]き方[かた]を、だれも教[おし]えてくれなかったから", "Nobody refused to teach the writer."),
          no("同[おな]じ絵[え]を描[か]くと、周[まわ]りの人[ひと]がほめてくれたから", "The praise came for drawing well in general, not for repeating a picture."),
          no("絵[え]を描[か]くことに、興味[きょうみ]がなくなったから", "Losing interest came later; the cause was fear."),
          yes("うまく描[か]けないかもしれない新[あたら]しい描[か]き方[かた]を試[ため]すのが怖[こわ]くなったから", "Right: being praised made the writer afraid to try anything that might fail."),
        ],
        ["うまく描けないかもしれない新しい描き方を試すのが怖くなった"],
        "The sentence before explains it: praise for talent made the writer afraid of trying new ways of drawing.",
        { quote: "同じような絵ばかり描くようになり", label: "①" },
      ),
      q(
        "q3",
        "author",
        "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        [
          no("子[こ]どもは、ほめずにしかって育[そだ]てるほうがよい。", "The writer says praise itself is not bad."),
          yes("才能[さいのう]ではなく、努力[どりょく]や工夫[くふう]をほめることが大切[たいせつ]だ。", "Right: praise what children can change through effort, not the talent they were born with."),
          no("子[こ]どもの才能[さいのう]は、早[はや]いうちに見[み]つけてほめるべきだ。", "That is exactly the kind of praise the writer warns against."),
          no("難[むずか]しい問題[もんだい]に挑戦[ちょうせん]させるには、結果[けっか]をほめるべきだ。", "The writer recommends praising effort, not results."),
        ],
        ["本人の努力で変えられる部分をほめれば、子どもは失敗を恐れずに挑戦し続けることができるだろう"],
        "The last paragraph states the claim: praise effort and ingenuity, not inborn talent.",
      ),
    ],
    glossary: [gloss("意欲", "いよく", "motivation; eagerness"), gloss("妨げる", "さまたげる", "to hinder"), gloss("自信", "じしん", "confidence"), gloss("挑戦", "ちょうせん", "challenge; attempt"), gloss("心がける", "こころがける", "to make a point of"), gloss("取り組む", "とりくむ", "to work on; to tackle"), gloss("重荷", "おもに", "burden"), gloss("とにかく", "とにかく", "anyway; above all")],
  }),

  passage({
    slug: "n2-thematic-03-record-and-memory",
    level: "N2",
    format: "thematic",
    mock: 3,
    title: "Records and memories",
    titleJa: "記録[きろく]と記憶[きおく]",
    purpose: "Read an essay about taking photos and work out what the writer wants to say about experience.",
    genre: "editorial",
    segments: [
      para(
        "旅行[りょこう]先[さき]やコンサート会場[かいじょう]で、スマートフォンを掲[かか]げて写真[しゃしん]や動画[どうが]を撮[と]り続[つづ]ける人[ひと]の姿[すがた]は、もう珍[めずら]しくなくなった。きれいな景色[けしき]やおいしそうな料理[りょうり]を前[まえ]にすると、私[わたし]たちはまず「撮[と]らなければ」と思[おも]う。撮影[さつえい]した写真[しゃしん]は、すぐに友人[ゆうじん]に送[おく]ったり、インターネットに公開[こうかい]したりすることもできる。",
        "People holding up smartphones and taking photo after photo and video after video on holiday or at concerts are no longer an unusual sight. Faced with a beautiful view or delicious-looking food, our first thought is 'I must take a picture.' The photos can be sent to friends at once or posted online.",
      ),
      para(
        "記録[きろく]を残[のこ]すことには、もちろん意味[いみ]がある。時間[じかん]がたってから写真[しゃしん]を見返[みかえ]せば、その時[とき]の楽[たの]しい気持[きも]ちがよみがえってくる。家族[かぞく]や友人[ゆうじん]と思[おも]い出[で]を分[わ]け合[あ]うこともできる。だが、撮[と]ることに夢中[むちゅう]になるあまり、目[め]の前[まえ]の出来事[できごと]そのものを味[あじ]わうことがおろそかになってはいないだろうか。写真[しゃしん]を撮[と]ったことで、すっかり満足[まんぞく]してしまうこともある。",
        "Of course, keeping a record has meaning. Looking back at photos after some time brings the happy feelings of that moment back to life, and we can share memories with family and friends. But aren't we becoming so absorbed in taking pictures that we neglect to savour the events in front of us? Sometimes taking the photo is enough to leave us completely satisfied.",
      ),
      para(
        "ある心理[しんり]学[がく]の実験[じっけん]では、美術館[びじゅつかん]を見学[けんがく]する人[ひと]を、作品[さくひん]を写真[しゃしん]に撮[と]るグループと、ただ見[み]るだけのグループに分[わ]けた。翌日[よくじつ]、作品[さくひん]についての記憶[きおく]を調[しら]べると、写真[しゃしん]を撮[と]ったグループのほうが、作品[さくひん]の細[こま]かい部分[ぶぶん]を覚[おぼ]えていなかったという。一方[いっぽう]、ただ見[み]るだけのグループは、作品[さくひん]の色[いろ]や形[かたち]を細[こま]かく説明[せつめい]することができた。写真[しゃしん]に残[のこ]せば後[あと]で見[み]られると安心[あんしん]して、作品[さくひん]をしっかり見[み]なくなってしまうのだと考[かんが]えられている。",
        "In one psychology experiment, museum visitors were divided into a group who photographed the works and a group who only looked at them. When their memory of the works was tested the next day, the group who had taken photos remembered fewer of the details. The group who only looked, on the other hand, could describe the colours and shapes of the works in detail. It is thought that, reassured that a photo could be looked at later, they stopped looking at the works properly.",
      ),
      para(
        "私[わたし]も、以前[いぜん]は旅行[りょこう]のたびに何[なん]百[ひゃく]枚[まい]も写真[しゃしん]を撮[と]っていた。ところが、帰[かえ]ってから写真[しゃしん]を見返[みかえ]すことは、ほとんどなかった。それどころか、写真[しゃしん]に写[うつ]っている場所[ばしょ]で何[なに]を感[かん]じたのか、思[おも]い出[だ]せないことも多[おお]い。数[すう]年[ねん]前[まえ]に訪[おとず]れた町[まち]の写真[しゃしん]を見[み]ても、その日[ひ]の天気[てんき]さえ思[おも]い出[だ]せなかった。カメラの画面[がめん]越[ご]しに景色[けしき]を見[み]ていただけで、自分[じぶん]の目[め]で見[み]ていなかったのかもしれない。",
        "I too used to take hundreds of photos on every trip. Yet I almost never looked at them after coming home. Worse, I often can't remember what I felt in the places in the photos. Looking at photos of a town I visited a few years ago, I couldn't even recall the weather that day. Perhaps I was only seeing the scenery through the camera screen, not with my own eyes.",
      ),
      para(
        "最近[さいきん]、私[わたし]は旅行[りょこう]先[さき]で、まずカメラを持[も]たずに景色[けしき]を眺[なが]めることにしている。風[かぜ]の音[おと]やにおいを感[かん]じ、心[こころ]に残[のこ]った場面[ばめん]だけを、最後[さいご]に1枚[まい]撮[と]る。写真[しゃしん]の数[かず]は減[へ]ったが、旅[たび]の思[おも]い出[で]はかえって鮮[あざ]やかになった。以前[いぜん]より、旅[たび]の時間[じかん]がゆっくり流[なが]れるように感[かん]じる。記録[きろく]は記憶[きおく]を助[たす]けるものであって、記憶[きおく]の代[か]わりにはならないのだ。",
        "Recently, when travelling, I first look at the scenery without holding a camera. I take in the sound of the wind and the smells, and at the end take just one photo of the scene that stayed with me. I take fewer photos, but my memories of trips have become more vivid instead. Time on a trip seems to pass more slowly than before. A record helps memory; it cannot take its place.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "心理[しんり]学[がく]の実験[じっけん]で、写真[しゃしん]を撮[と]ったグループが作品[さくひん]の細[こま]かい部分[ぶぶん]を覚[おぼ]えていなかったのはなぜだと考[かんが]えられているか。",
        [
          no("写真[しゃしん]を撮[と]るのに時間[じかん]がかかり、作品[さくひん]を見[み]る時間[じかん]がなかったから", "Lack of time is not the explanation given."),
          yes("後[あと]で写真[しゃしん]を見[み]られると安心[あんしん]して、作品[さくひん]をしっかり見[み]なかったから", "Right: relying on the photo, they stopped looking properly."),
          no("写真[しゃしん]の撮[と]り方[かた]に夢中[むちゅう]で、美術館[びじゅつかん]の説明[せつめい]を聞[き]かなかったから", "Explanations in the museum are not mentioned."),
          no("写真[しゃしん]を撮[と]るグループのほうが、見[み]た作品[さくひん]の数[かず]が多[おお]かったから", "The number of works is not compared."),
        ],
        ["写真に残せば後で見られると安心して、作品をしっかり見なくなってしまうのだと考えられている"],
        "The paragraph ends with the explanation: trusting the photo, they didn't look carefully.",
      ),
      q(
        "q2",
        "underline",
        "「①自分[じぶん]の目[め]で見[み]ていなかった」とあるが、どういうことか。",
        [
          no("写真[しゃしん]を撮[と]るのが下手[へた]で、景色[けしき]がうまく写[うつ]っていなかった。", "Photo quality is not the point."),
          no("旅行[りょこう]先[さき]では疲[つか]れていて、景色[けしき]を見[み]る余裕[よゆう]がなかった。", "Tiredness is not mentioned."),
          yes("撮影[さつえい]のために画面[がめん]を見[み]ていただけで、景色[けしき]そのものを味[あじ]わっていなかった。", "Right: the writer saw the scenery only through the camera screen."),
          no("人[ひと]が多[おお]くて、景色[けしき]がよく見[み]えなかった。", "Crowds are not mentioned."),
        ],
        ["カメラの画面越しに景色を見ていただけで"],
        "The same sentence explains it: the writer was looking through the screen, not at the scenery itself.",
        { quote: "自分の目で見ていなかった", label: "①" },
      ),
      q(
        "q3",
        "gist",
        "この文章[ぶんしょう]で筆者[ひっしゃ]が最[もっと]も言[い]いたいことは何[なに]か。",
        [
          yes("記録[きろく]に頼[たよ]りすぎず、目[め]の前[まえ]の経験[けいけん]そのものを味[あじ]わうことが大切[たいせつ]だ。", "Right: a record helps memory but cannot replace experiencing things yourself."),
          no("旅行[りょこう]の思[おも]い出[で]は、写真[しゃしん]に残[のこ]さなければすぐに忘[わす]れてしまう。", "The writer found the opposite: fewer photos, more vivid memories."),
          no("美術館[びじゅつかん]では、作品[さくひん]の写真[しゃしん]を撮[と]らないようにするべきだ。", "The experiment is one piece of evidence; the claim is broader."),
          no("写真[しゃしん]は、家族[かぞく]や友人[ゆうじん]と思[おも]い出[で]を分[わ]け合[あ]うために撮[と]るべきだ。", "Sharing is mentioned as one value of records, not the main point."),
        ],
        ["記録は記憶を助けるものであって、記憶の代わりにはならないのだ"],
        "The last sentence states the claim: records support memory but can't stand in for experiencing the moment.",
      ),
    ],
    glossary: [gloss("掲げる", "かかげる", "to hold up"), gloss("鮮やか", "あざやか", "vivid"), gloss("おろそか", "おろそか", "neglectful; careless"), gloss("訪れる", "おとずれる", "to visit")],
  }),
];
