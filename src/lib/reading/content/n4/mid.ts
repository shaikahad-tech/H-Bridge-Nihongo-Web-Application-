/**
 * N4 内容理解（中文） — about 450字 (accepted 360–540), three questions each,
 * spaced between phrases. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N4_MID = [
  passage({
    slug: "n4-mid-01-learning-to-ride",
    level: "N4",
    format: "mid",
    mock: 1,
    title: "Learning to ride a bicycle",
    titleJa: "自転車[じてんしゃ]の　練習[れんしゅう]",
    purpose: "Read a student's essay about learning to ride a bicycle in Japan and follow why and how it happened.",
    genre: "essay",
    segments: [
      para(
        "わたしは　去年[きょねん]の　4月[がつ]に　日本[にほん]へ　来[き]ました。国[くに]では　バスで　学校[がっこう]に　通[かよ]って　いたので、自転車[じてんしゃ]に　乗[の]った　ことが　ありませんでした。でも、わたしの　アパートから　大学[だいがく]までは　バスが　なくて、歩[ある]くと　40分[ぷん]も　かかります。雨[あめ]の　日[ひ]は　タクシーに　乗[の]る　ことも　ありましたが、お金[かね]が　たくさん　かかりました。",
        "I came to Japan last April. Back home I went to school by bus, so I had never ridden a bicycle. But there is no bus from my flat to the university, and walking takes as long as 40 minutes. On rainy days I sometimes took a taxi, but it cost a lot of money.",
      ),
      para(
        "それで、自転車[じてんしゃ]の　練習[れんしゅう]を　始[はじ]める　ことに　しました。はじめは　すぐに　たおれて　しまって、とても　はずかしかったです。そんな　とき、となりの　部屋[へや]の　田中[たなか]さんが「わたしが　教[おし]えますよ」と　言[い]って　くれました。田中[たなか]さんは　毎週[まいしゅう]　日曜日[にちようび]の　朝[あさ]、近[ちか]くの　公園[こうえん]で　後[うし]ろから　自転車[じてんしゃ]を　持[も]って　くれました。田中[たなか]さんは　子[こ]どもの　とき、毎日[まいにち]　自転車[じてんしゃ]で　学校[がっこう]に　通[かよ]って　いたそうです。田中[たなか]さんが　いたので、練習[れんしゅう]が　楽[たの]しく　なりました。",
        "So I decided to start practising on a bicycle. At first I kept falling over straight away, and I was very embarrassed. Just then, Mr Tanaka from the room next door said, \"I'll teach you.\" Every Sunday morning in the park nearby, he held the bicycle from behind for me. Apparently he rode his bicycle to school every day when he was a child. Because he was there, practising became fun.",
      ),
      para(
        "1か月[げつ]ぐらいで、わたしは　一人[ひとり]で　乗[の]れるように　なりました。今[いま]は　毎日[まいにち]　自転車[じてんしゃ]で　大学[だいがく]へ　行[い]って　います。風[かぜ]が　とても　気持[きも]ちが　いいです。先週[せんしゅう]は、自転車[じてんしゃ]で　町[まち]の　いろいろな　店[みせ]に　行[い]きました。来月[らいげつ]は、田中[たなか]さんと　いっしょに　自転車[じてんしゃ]で　海[うみ]まで　行[い]く　つもりです。",
        "In about a month I could ride on my own. Now I go to the university by bicycle every day. The wind feels wonderful. Last week I cycled to all sorts of shops in town. Next month I plan to cycle to the sea with Mr Tanaka.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は　どうして　自転車[じてんしゃ]の　練習[れんしゅう]を　始[はじ]めましたか。",
        [
          no("国[くに]で　よく　自転車[じてんしゃ]に　乗[の]って　いたから", "The writer had never ridden a bicycle before."),
          no("田中[たなか]さんに　言[い]われたから", "Mr Tanaka offered to help after the writer had started practising."),
          yes("大学[だいがく]まで　バスが　なくて、歩[ある]くと　時間[じかん]が　かかるから", "Right: no bus, and 40 minutes on foot — それで, so the writer started practising."),
          no("毎週[まいしゅう]　公園[こうえん]へ　行[い]きたかったから", "The park is where the practice happened, not the reason for it."),
        ],
        ["アパートから　大学までは　バスが　なくて、歩くと　40分も　かかります", "それで、自転車の　練習を　始める　ことに　しました"],
        "それで links the two: with no bus and a 40-minute walk, the writer decided to learn to ride.",
      ),
      q(
        "q2",
        "reference",
        "「①そんな　とき」は、どんな　ときですか。",
        [
          yes("自転車[じてんしゃ]の　練習[れんしゅう]で　何度[なんど]も　たおれて、はずかしかった　とき", "Right: そんな とき points back to the sentence just before — falling over and feeling embarrassed."),
          no("日本[にほん]に　来[き]て、はじめて　バスに　乗[の]った　とき", "Buses are mentioned only for the writer's home country."),
          no("大学[だいがく]まで　40分[ぷん]　歩[ある]いて、つかれた　とき", "The 40-minute walk is the reason for practising; そんな とき refers to what happened in practice."),
          no("一人[ひとり]で　自転車[じてんしゃ]に　乗[の]れるように　なった　とき", "That comes later, in the last paragraph."),
        ],
        ["はじめは　すぐに　たおれて　しまって、とても　はずかしかったです"],
        "そんな とき refers to the situation in the sentence before: falling over and being embarrassed.",
        { quote: "そんな　とき", seg: 1, label: "①" },
      ),
      q(
        "q3",
        "content",
        "この　人[ひと]は　今[いま]、どう　して　いますか。",
        [
          no("田中[たなか]さんと　毎日[まいにち]　公園[こうえん]で　練習[れんしゅう]して　いる。", "The practice was on Sundays, and it is over: the writer can ride alone now."),
          no("バスで　大学[だいがく]に　通[かよ]って　いる。", "There is no bus to the university."),
          no("毎週[まいしゅう]　自転車[じてんしゃ]で　海[うみ]まで　行[い]って　いる。", "The trip to the sea is a plan for next month."),
          yes("自転車[じてんしゃ]で　大学[だいがく]に　通[かよ]って　いる。", "Right: 今は 毎日 自転車で 大学へ 行って います."),
        ],
        ["今は　毎日　自転車で　大学へ　行って　います"],
        "The last paragraph: the writer now rides to the university every day.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-mid-02-first-part-time-job",
    level: "N4",
    format: "mid",
    mock: 2,
    title: "My first part-time job",
    titleJa: "はじめての　アルバイト",
    purpose: "Read a student's essay about a first part-time job and find out what went wrong and what the writer does now.",
    genre: "essay",
    segments: [
      para(
        "わたしは　先月[せんげつ]から、駅[えき]の　前[まえ]の　コンビニで　アルバイトを　して　います。1週間[しゅうかん]に　3回[かい]、夕方[ゆうがた]　5時[じ]から　9時[じ]まで　働[はたら]いて　います。日本[にほん]で　働[はたら]くのは　はじめてなので、さいしょは　とても　心配[しんぱい]でした。",
        "Since last month I have had a part-time job at the convenience store in front of the station. I work three times a week, from 5 to 9 in the evening. It is my first time working in Japan, so at first I was very nervous.",
      ),
      para(
        "はじめの　日[ひ]、わたしは　お客[きゃく]さんの　お金[かね]を　まちがえて　しまいました。1,000円[えん]を　もらったのに、5,000円[えん]の　おつりを　わたそうと　したのです。となりに　いた　店長[てんちょう]が　すぐに　気[き]が　ついて、止[と]めて　くれました。わたしは「すみません」と　何度[なんど]も　あやまりました。お客[きゃく]さんは「大丈夫[だいじょうぶ]ですよ」と　言[い]って　わらって　くれましたが、わたしは　とても　はずかしかったです。",
        "On my first day I made a mistake with a customer's money. I was given 1,000 yen, but I tried to hand over change for 5,000 yen. The manager, who was next to me, noticed at once and stopped me. I apologised again and again. The customer laughed and said, \"It's all right,\" but I was very embarrassed.",
      ),
      para(
        "仕事[しごと]の　あとで、店長[てんちょう]は　わたしに「まちがえるのは　しかたが　ないよ。でも、おつりを　わたす　前[まえ]に、もう　一度[いちど]　声[こえ]に　出[だ]して　かぞえてね」と　言[い]いました。それから　わたしは、お客[きゃく]さんの　前[まえ]で、もらった　お金[かね]を　声[こえ]に　出[だ]して　言[い]ってから、おつりを　かぞえるように　して　います。今[いま]は　まちがえる　ことは　ほとんど　ありません。来月[らいげつ]からは、新[あたら]しく　入[はい]った　人[ひと]に　仕事[しごと]を　教[おし]える　ことに　なりました。",
        "After work the manager said to me, \"Mistakes can't be helped. But before you hand over the change, count it once more out loud.\" Since then, in front of the customer, I say the amount I was given out loud and then count the change. Now I hardly ever make mistakes. From next month I am going to teach the job to people who have just started.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は　どうして　さいしょ　心配[しんぱい]でしたか。",
        [
          no("コンビニの　仕事[しごと]が　好[す]きでは　なかったから", "Nothing says the writer disliked the work."),
          yes("日本[にほん]で　働[はたら]くのが　はじめてだったから", "Right: 働くのは はじめてなので — the ので gives the reason."),
          no("店長[てんちょう]が　こわい　人[ひと]だったから", "The manager is kind and helps the writer."),
          no("お客[きゃく]さんが　とても　多[おお]かったから", "The number of customers is not mentioned."),
        ],
        ["日本で　働くのは　はじめてなので、さいしょは　とても　心配でした"],
        "〜ので gives the reason: it was the writer's first job in Japan.",
      ),
      q(
        "q2",
        "underline",
        "「①となりに　いた　店長[てんちょう]が　すぐに　気[き]が　ついて」と　ありますが、店長[てんちょう]は　何[なに]に　気[き]が　つきましたか。",
        [
          no("この　人[ひと]が　お客[きゃく]さんに　あやまって　いる　こと", "The apology came after the manager stopped the writer."),
          no("お客[きゃく]さんが　お金[かね]を　わすれた　こと", "The customer did pay — 1,000 yen."),
          no("この　人[ひと]が　おつりを　わたさなかった　こと", "The problem was the opposite: too much change."),
          yes("この　人[ひと]が　多[おお]すぎる　おつりを　わたそうと　した　こと", "Right: the writer was given 1,000 yen but tried to give change for 5,000."),
        ],
        ["1,000円を　もらったのに、5,000円の　おつりを　わたそうと　したのです"],
        "The sentence before explains what the manager noticed: change for 5,000 yen when only 1,000 yen had been paid.",
        { quote: "となりに　いた　店長が　すぐに　気が　ついて", label: "①" },
      ),
      q(
        "q3",
        "content",
        "店長[てんちょう]に　言[い]われて、この　人[ひと]は　どう　するように　なりましたか。",
        [
          yes("おつりを　かぞえる　前[まえ]に、もらった　お金[かね]を　声[こえ]に　出[だ]して　言[い]う。", "Right: the writer now says the amount out loud before counting the change."),
          no("お客[きゃく]さんに　何度[なんど]も　あやまる。", "That is what happened on the first day."),
          no("おつりは　店長[てんちょう]に　かぞえて　もらう。", "The writer counts the change; the manager only gave advice."),
          no("1,000円[えん]より　大[おお]きい　お金[かね]は　もらわない。", "No such rule is mentioned."),
        ],
        ["もう　一度　声に　出して　かぞえてね", "もらった　お金を　声に　出して　言ってから、おつりを　かぞえるように　して　います"],
        "Following the manager's advice, the writer says the amount aloud and then counts the change.",
      ),
    ],
    glossary: [gloss("店長", "てんちょう", "shop manager"), gloss("かぞえる", "かぞえる", "to count")],
  }),

  passage({
    slug: "n4-mid-03-letters-to-grandmother",
    level: "N4",
    format: "mid",
    mock: 3,
    title: "Letters to my grandmother",
    titleJa: "祖母[そぼ]への　手紙[てがみ]",
    purpose: "Read an essay about writing letters by hand and find out why the writer has come to like it.",
    genre: "essay",
    segments: [
      para(
        "わたしの　祖母[そぼ]は　九州[きゅうしゅう]の　小[ちい]さい　町[まち]に　住[す]んで　います。祖母[そぼ]は　80さいですが、毎日[まいにち]　にわで　花[はな]を　そだてて　います。祖母[そぼ]は　スマートフォンを　持[も]って　いないので、わたしは　1か月[げつ]に　1回[かい]、手紙[てがみ]を　書[か]いて　います。",
        "My grandmother lives in a small town in Kyushu. She is 80, but she grows flowers in her garden every day. She doesn't have a smartphone, so I write her a letter once a month.",
      ),
      para(
        "子[こ]どもの　ときは、手紙[てがみ]を　書[か]くのが　きらいでした。字[じ]が　上手[じょうず]では　ないし、何[なに]を　書[か]けば　いいか　わからなかったからです。でも、大学[だいがく]に　入[はい]って　一人[ひとり]で　住[す]むように　なってから、手紙[てがみ]を　書[か]く　時間[じかん]が　好[す]きに　なりました。大学[だいがく]の　友[とも]だちは　みんな　メールを　使[つか]うので、手紙[てがみ]を　書[か]くのは　わたしだけです。その　日[ひ]に　あった　ことを　思[おも]い出[だ]しながら、ゆっくり　字[じ]を　書[か]くと、気持[きも]ちが　しずかに　なるのです。",
        "As a child I hated writing letters, because my handwriting isn't good and I didn't know what to write. But after I started university and began living alone, I came to love the time spent writing letters. My friends at university all use email, so I'm the only one who writes letters. When I write slowly, remembering what happened that day, I feel calm.",
      ),
      para(
        "先週[せんしゅう]、祖母[そぼ]から　返事[へんじ]が　来[き]ました。「あなたの　手紙[てがみ]を　読[よ]むと、元気[げんき]が　出[で]ます。いつも　ありがとう」と　書[か]いて　ありました。手紙[てがみ]の　中[なか]には、祖母[そぼ]の　にわで　さいた　花[はな]の　写真[しゃしん]も　入[はい]って　いました。メールは　便利[べんり]ですが、手[て]で　書[か]いた　手紙[てがみ]には　メールに　ない　いい　ところが　あると　思[おも]います。これからも　祖母[そぼ]に　手紙[てがみ]を　書[か]きつづけたいです。",
        "Last week a reply came from my grandmother. It said, \"Reading your letters cheers me up. Thank you, as always.\" Inside there was also a photo of flowers that had bloomed in her garden. Email is convenient, but I think a handwritten letter has something good that email doesn't. I want to keep writing letters to her.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は　どうして　祖母[そぼ]に　手紙[てがみ]を　書[か]いて　いますか。",
        [
          no("祖母[そぼ]が　手紙[てがみ]を　たのんだから", "The grandmother never asked for letters."),
          no("字[じ]の　練習[れんしゅう]を　したいから", "Handwriting practice is not the reason."),
          no("メールより　安[やす]いから", "Cost is not mentioned."),
          yes("祖母[そぼ]が　スマートフォンを　持[も]って　いないから", "Right: 祖母は スマートフォンを 持って いないので."),
        ],
        ["祖母は　スマートフォンを　持って　いないので"],
        "〜ので gives the reason: the grandmother has no smartphone, so letters are the way to reach her.",
      ),
      q(
        "q2",
        "content",
        "大学[だいがく]に　入[はい]ってから、この　人[ひと]は　手紙[てがみ]を　書[か]く　ことを　どう　思[おも]うように　なりましたか。",
        [
          no("字[じ]が　上手[じょうず]では　ないので、書[か]きたくない。", "That was how the writer felt as a child."),
          no("何[なに]を　書[か]けば　いいか　わからなくて、むずかしい。", "Also a childhood feeling, which has changed."),
          yes("ゆっくり　書[か]いて　いると、気持[きも]ちが　しずかに　なって　いい。", "Right: the writer now likes the time spent writing, because it is calming."),
          no("メールより　早[はや]いので、便利[べんり]だ。", "The essay calls email convenient, not letters."),
        ],
        ["手紙を　書く　時間が　好きに　なりました", "ゆっくり　字を　書くと、気持ちが　しずかに　なるのです"],
        "Since university the writer enjoys letter-writing: writing slowly brings calm.",
      ),
      q(
        "q3",
        "underline",
        "「①手[て]で　書[か]いた　手紙[てがみ]には　メールに　ない　いい　ところが　ある」と　ありますが、この　人[ひと]は　どうして　そう　思[おも]いましたか。",
        [
          no("メールは　便利[べんり]では　ないから", "The writer says email is convenient."),
          yes("祖母[そぼ]が　手紙[てがみ]を　読[よ]むと　元気[げんき]が　出[で]ると　書[か]いて　くれたから", "Right: the grandmother's reply just before shows what a letter can do."),
          no("手紙[てがみ]の　ほうが　早[はや]く　書[か]けるから", "Writing by hand is described as slow."),
          no("祖母[そぼ]が　メールを　読[よ]めないから", "That is why the writer sends letters, not why letters are better."),
        ],
        ["あなたの　手紙を　読むと、元気が　出ます"],
        "The thought comes right after the grandmother's reply: reading the letters cheers her up.",
        { quote: "手で　書いた　手紙には　メールに　ない　いい　ところが　ある", label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n4-mid-04-morning-market",
    level: "N4",
    format: "mid",
    mock: 4,
    title: "The morning market",
    titleJa: "朝市[あさいち]",
    purpose: "Read a travel diary about a morning market and find out what the writer saw and bought.",
    genre: "diary",
    segments: [
      para(
        "先週[せんしゅう]の　土曜日[どようび]、友[とも]だちと　いっしょに　高山[たかやま]と　いう　町[まち]へ　行[い]きました。高山[たかやま]は　古[ふる]い　家[いえ]が　たくさん　ある　町[まち]で、外国[がいこく]からも　たくさんの　人[ひと]が　来[き]ます。高山[たかやま]では、毎朝[まいあさ]　川[かわ]の　そばで　朝市[あさいち]が　あります。朝市[あさいち]では、近[ちか]くの　村[むら]の　人[ひと]たちが、野菜[やさい]や　くだものや、自分[じぶん]で　作[つく]った　ものを　売[う]って　います。",
        "Last Saturday I went with a friend to a town called Takayama. Takayama is a town with many old houses, and lots of people come from abroad too. In Takayama there is a morning market by the river every morning. People from the villages nearby sell vegetables, fruit and things they have made themselves.",
      ),
      para(
        "わたしたちは　7時[じ]ごろ　ホテルを　出[で]て、朝市[あさいち]へ　行[い]きました。店[みせ]の　人[ひと]たちは　みんな　親切[しんせつ]で、「これ、食[た]べて　みて」と、つけものや　りんごを　少[すこ]しずつ　食[た]べさせて　くれました。わたしは　小[ちい]さい　赤[あか]い　りんごを　買[か]いました。スーパーの　りんごより　安[やす]くて、とても　あまかったです。朝市[あさいち]の　あとで、川[かわ]の　そばの　店[みせ]で　朝[あさ]ごはんを　食[た]べました。",
        "We left the hotel at about seven and went to the market. The stall-holders were all friendly, saying \"Try this,\" and letting us taste a little pickle and apple. I bought some small red apples. They were cheaper than supermarket apples and very sweet. After the market we had breakfast at a café by the river.",
      ),
      para(
        "ある　店[みせ]で、おばあさんが　花[はな]の　形[かたち]の　かざりを　作[つく]って　いました。わたしが　見[み]て　いると、おばあさんは　作[つく]り方[かた]を　ていねいに　教[おし]えて　くれました。帰[かえ]る　とき、おばあさんは「また　来[き]てね」と　言[い]って　くれました。家[いえ]に　帰[かえ]ってから　作[つく]って　みましたが、なかなか　うまく　できませんでした。でも、その　かざりを　見[み]ると、朝市[あさいち]の　ことを　思[おも]い出[だ]します。",
        "At one stall an old woman was making flower-shaped decorations. While I was watching, she kindly showed me how to make them. When I left, she said, \"Come again.\" I tried making one after I got home, but it didn't turn out well at all. Still, when I look at that decoration, I remember the morning market.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "朝市[あさいち]では、どんな　人[ひと]が　物[もの]を　売[う]って　いますか。",
        [
          yes("近[ちか]くの　村[むら]に　住[す]んで　いる　人[ひと]たち", "Right: 近くの 村の 人たちが … 売って います."),
          no("スーパーで　働[はたら]いて　いる　人[ひと]たち", "The supermarket is only used to compare apple prices."),
          no("ホテルで　働[はたら]いて　いる　人[ひと]たち", "The writer only left from the hotel."),
          no("旅行[りょこう]に　来[き]た　人[ひと]たち", "Visitors like the writer buy; the villagers sell."),
        ],
        ["近くの　村の　人たちが、野菜や　くだものや、自分で　作った　ものを　売って　います"],
        "The first paragraph says the sellers are people from the villages nearby.",
      ),
      q(
        "q2",
        "content",
        "この　人[ひと]が　買[か]った　りんごに　ついて、正[ただ]しい　ものは　どれですか。",
        [
          no("大[おお]きくて、スーパーより　高[たか]かった。", "They were small and cheaper than at the supermarket."),
          yes("スーパーの　ものより　安[やす]くて、あまかった。", "Right: スーパーの りんごより 安くて、とても あまかったです."),
          no("店[みせ]の　人[ひと]が　お金[かね]を　取[と]らないで　くれた。", "The stall-holders gave tastes; the writer bought the apples."),
          no("小[ちい]さくて、少[すこ]し　すっぱかった。", "They were small, but very sweet."),
        ],
        ["スーパーの　りんごより　安くて、とても　あまかったです"],
        "The apples were cheaper than supermarket apples and very sweet.",
      ),
      q(
        "q3",
        "underline",
        "「①わたしが　見[み]て　いると」と　ありますが、この　人[ひと]は　何[なに]を　見[み]て　いましたか。",
        [
          no("店[みせ]の　人[ひと]が　りんごを　売[う]って　いる　ところ", "That was at another stall, earlier."),
          no("友[とも]だちが　かざりを　買[か]う　ところ", "The friend is not mentioned here."),
          yes("おばあさんが　花[はな]の　形[かたち]の　かざりを　作[つく]って　いる　ところ", "Right: the sentence before — the old woman was making flower-shaped decorations."),
          no("おばあさんが　つけものを　作[つく]って　いる　ところ", "She was making decorations, not pickles."),
        ],
        ["おばあさんが　花の　形の　かざりを　作って　いました"],
        "The sentence just before says what the writer was watching: the old woman making decorations.",
        { quote: "わたしが　見て　いると", label: "①" },
      ),
    ],
    glossary: [gloss("朝市", "あさいち", "morning market"), gloss("かざり", "かざり", "decoration; ornament")],
  }),
];
