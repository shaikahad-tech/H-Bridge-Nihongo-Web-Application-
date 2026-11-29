/**
 * N5 内容理解（中文） — about 250字 (accepted 200–300), two questions each,
 * spaced between phrases. One per mock section.
 * Original AI drafts awaiting editorial sign-off.
 */
import { gloss, no, para, passage, q, yes } from "../helpers";

export const N5_MID = [
  passage({
    slug: "n5-mid-01-public-bath",
    level: "N5",
    format: "mid",
    mock: 1,
    title: "My first public bath",
    titleJa: "はじめての　せんとう",
    purpose: "Read a student's essay about a first visit to a public bath and follow what happened.",
    genre: "diary",
    segments: [
      para(
        "わたしは　先月[せんげつ]、ともだちと　はじめて　せんとうへ　行[い]きました。せんとうは、大[おお]きい　おふろが　ある　ところです。わたしの　いえの　ちかくにも　あります。",
        "Last month I went to a public bath for the first time, with a friend. A sento is a place with a big bath. There is one near my home too.",
      ),
      para(
        "入口[いりぐち]で　お金[かね]を　出[だ]して、くつを　ぬぎました。ともだちは　白[しろ]い　せっけんを　もって　いました。おふろに　入[はい]る　まえに、ふたりで　それを　つかって、からだを　あらいました。おふろは　とても　大[おお]きかったです。でも、とても　あつかったです。",
        "We paid at the entrance and took off our shoes. My friend had a white bar of soap. Before getting into the bath, we both used it to wash. The bath was very big. But it was very hot.",
      ),
      para(
        "おふろの　あとで、つめたい　ぎゅうにゅうを　のみました。とても　おいしかったです。つぎは、ひとりで　行[い]きたいです。",
        "After the bath we drank cold milk. It was delicious. Next time I want to go on my own.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reference",
        "「①それ」は　なんですか。",
        [
          yes("白[しろ]い　せっけん", "Right: それ points back to the soap the friend had, which they used to wash."),
          no("お金[かね]", "The money was paid at the entrance; it isn't what they washed with."),
          no("くつ", "They took their shoes off at the entrance."),
          no("大[おお]きい　おふろ", "They washed before getting into the bath."),
        ],
        ["ともだちは　白い　せっけんを　もって　いました"],
        "それ refers to the white soap in the sentence just before: they used it to wash before getting in.",
        { quote: "それ", seg: 1, label: "①" },
      ),
      q(
        "q2",
        "content",
        "この　人[ひと]は　おふろの　あとで　なにを　しましたか。",
        [
          no("からだを　あらいました。", "Washing comes before the bath."),
          yes("つめたい　ものを　のみました。", "Right: after the bath they drank cold milk."),
          no("ひとりで　せんとうへ　行[い]きました。", "Going alone is what the writer wants to do next time."),
          no("ともだちに　せっけんを　あげました。", "The soap was the friend's; the writer didn't give anything."),
        ],
        ["おふろの　あとで、つめたい　ぎゅうにゅうを　のみました"],
        "The last paragraph: after the bath they drank cold milk.",
      ),
    ],
    glossary: [gloss("せんとう", "せんとう", "public bath")],
  }),

  passage({
    slug: "n5-mid-02-family-mountain",
    level: "N5",
    format: "mid",
    mock: 2,
    title: "A day in the mountains",
    titleJa: "かぞくで　山[やま]へ",
    purpose: "Read a child's essay about a family trip to the mountains and find out how they went and why the father was tired.",
    genre: "diary",
    segments: [
      para(
        "日[にち]よう日[び]に、かぞくで　山[やま]へ　行[い]きました。あさ　7時[じ]に　いえを　出[で]て、車[くるま]で　2時間[じかん]　かかりました。父[ちち]が　ひとりで　うんてんしました。",
        "On Sunday my family went to the mountains. We left home at 7 in the morning, and it took two hours by car. My father drove on his own.",
      ),
      para(
        "山[やま]の　上[うえ]は　すこし　さむかったですが、とても　きれいでした。ひるごはんに、母[はは]が　つくった　おべんとうを　みんなで　食[た]べました。おべんとうの　あとで、くだものも　食[た]べました。ごごは、川[かわ]の　ちかくを　すこし　あるきました。",
        "It was a little cold at the top, but very beautiful. For lunch we all ate the packed lunch my mother had made. After that we had some fruit too. In the afternoon we walked a little near the river.",
      ),
      para(
        "かえる　車[くるま]の　中[なか]で、わたしと　おとうとは　ねて　いました。父[ちち]は　「ひとりで　ながい　じかん　うんてんしたから、とても　つかれた」と　言[い]いました。らいげつ、また　行[い]きたいです。",
        "In the car on the way home, my little brother and I slept. My father said, \"I'm very tired because I drove for a long time by myself.\" I want to go again next month.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "かぞくは　なにで　山[やま]へ　行[い]きましたか。",
        [
          no("電車[でんしゃ]で　行[い]きました。", "There is no train in the essay."),
          no("バスで　行[い]きました。", "There is no bus in the essay."),
          no("あるいて　行[い]きました。", "They walked near the river, but they got to the mountains by car."),
          yes("車[くるま]で　行[い]きました。", "Right: 車で 2時間 かかりました."),
        ],
        ["車で　2時間　かかりました"],
        "The first paragraph says they went by car and it took two hours.",
      ),
      q(
        "q2",
        "reason",
        "父[ちち]は　どうして　つかれましたか。",
        [
          yes("ひとりで　ながい　じかん　車[くるま]を　うんてんしたから", "Right: ひとりで ながい じかん うんてんしたから — the から gives the reason."),
          no("山[やま]の　上[うえ]が　さむかったから", "The cold is mentioned, but not as the reason he was tired."),
          no("おべんとうを　つくったから", "Mother made the packed lunch."),
          no("川[かわ]の　ちかくを　たくさん　あるいたから", "They walked only a little, and the essay gives a different reason."),
        ],
        ["ひとりで　ながい　じかん　うんてんしたから、とても　つかれた"],
        "〜から gives the reason: he drove for a long time by himself.",
      ),
    ],
    glossary: [gloss("うんてん", "うんてん", "driving (うんてんする = to drive)")],
  }),

  passage({
    slug: "n5-mid-03-cooking-class",
    level: "N5",
    format: "mid",
    mock: 3,
    title: "My cooking class",
    titleJa: "りょうりの　きょうしつ",
    purpose: "Read an essay about a cooking class and find out when it is and what the writer made at home.",
    genre: "diary",
    segments: [
      para(
        "わたしは　きょねんから　りょうりを　ならって　います。毎週[まいしゅう]　水[すい]よう日[び]の　よる、えきの　ちかくの　りょうりの　きょうしつへ　行[い]きます。きょうしつには　学生[がくせい]が　8人[にん]　います。",
        "I have been learning to cook since last year. Every Wednesday evening I go to a cooking school near the station. There are eight students in the class.",
      ),
      para(
        "先生[せんせい]は　フランス人[じん]の　女[おんな]の　人[ひと]です。先週[せんしゅう]は　パンと　スープを　つくりました。パンは　すこし　むずかしかったですが、スープは　やさしかったです。いえに　かえって、すぐに　それを　つくりました。",
        "The teacher is a French woman. Last week we made bread and soup. The bread was a little difficult, but the soup was easy. When I got home, I made that straight away.",
      ),
      para(
        "かぞくは　「おいしい」と　言[い]って、ぜんぶ　食[た]べました。わたしも　たのしかったです。パンは　らいしゅうも　きょうしつで　つくります。つぎは、パンも　いえで　つくりたいです。",
        "My family said \"It's delicious\" and ate it all. I enjoyed it too. We are making bread in class again next week. Next time I want to make the bread at home too.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この　人[ひと]は　いつ　りょうりを　ならって　いますか。",
        [
          no("毎週[まいしゅう]　月[げつ]よう日[び]の　あさ", "The class is on Wednesday evenings."),
          yes("毎週[まいしゅう]　水[すい]よう日[び]の　よる", "Right: 毎週 水よう日の よる."),
          no("毎週[まいしゅう]　水[すい]よう日[び]の　あさ", "It is Wednesday, but in the evening."),
          no("毎週[まいしゅう]　金[きん]よう日[び]の　よる", "Friday is not mentioned."),
        ],
        ["毎週　水よう日の　よる"],
        "The first paragraph: every Wednesday evening.",
      ),
      q(
        "q2",
        "reference",
        "「①それ」は　なんですか。",
        [
          yes("スープ", "Right: the soup was easy, and the writer made it at home; the bread is for next time."),
          no("パン", "The bread was difficult — the writer wants to make it at home next time."),
          no("パンと　スープ", "Only one of them was made at home; the bread comes 'next time'."),
          no("フランスの　おかし", "No sweets are mentioned."),
        ],
        ["スープは　やさしかったです", "つぎは、パンも　いえで　つくりたいです"],
        "それ follows スープは やさしかったです, and the last line shows the bread hasn't been made at home yet.",
        { quote: "それ", seg: 1, label: "①" },
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-mid-04-thank-you-letter",
    level: "N5",
    format: "mid",
    mock: 4,
    title: "A thank-you letter",
    titleJa: "たなかさんの　みなさんへ",
    purpose: "Read a letter from a student who stayed with a Japanese family, and find out the best part of the stay and the student's plans.",
    genre: "letter",
    segments: [
      para(
        "たなかさんの　みなさん、おげんきですか。わたしは　きのう、くにに　かえりました。日本[にほん]では　ほんとうに　ありがとうございました。",
        "Dear Tanaka family, how are you? I got back to my country yesterday. Thank you so much for everything in Japan.",
      ),
      para(
        "いちばん　たのしかったのは、みんなで　行[い]った　なつまつりです。ゆかたを　きて、はなびを　見[み]ました。はなびは　わたしの　くにでも　見[み]ますが、日本[にほん]の　はなびは　とても　きれいでした。おかあさんが　つくった　ばんごはんも、まいにち　とても　おいしかったです。",
        "The most fun was the summer festival we all went to. I wore a yukata and we watched the fireworks. We have fireworks in my country too, but the Japanese fireworks were really beautiful. The dinners you made, Mother, were delicious every day too.",
      ),
      para(
        "わたしの　大学[だいがく]は　来月[らいげつ]から　はじまります。日本語[にほんご]の　じゅぎょうも　ありますから、もっと　べんきょうして、また　日本[にほん]へ　行[い]きたいです。また　みなさんに　あいたいです。",
        "My university starts next month. There are Japanese classes too, so I want to study more and come to Japan again. I want to see you all again.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この　人[ひと]は　日本[にほん]で　なにが　いちばん　たのしかったですか。",
        [
          no("デパートの　かいもの", "Shopping is not mentioned."),
          no("くにで　見[み]た　はなび", "The best part happened in Japan; fireworks at home are only a comparison."),
          no("大学[だいがく]の　日本語[にほんご]の　じゅぎょう", "The Japanese classes are at the writer's own university, starting next month."),
          yes("かぞくと　いっしょに　行[い]った　まつり", "Right: いちばん たのしかったのは、みんなで 行った なつまつりです — みんな is the Tanaka family."),
        ],
        ["いちばん　たのしかったのは、みんなで　行った　なつまつりです"],
        "The second paragraph names the best part: the summer festival with everyone.",
      ),
      q(
        "q2",
        "content",
        "この　人[ひと]は　これから　なにを　したいと　言[い]って　いますか。",
        [
          no("大学[だいがく]を　休[やす]みたいです。", "University starts next month; nothing about taking time off."),
          yes("日本語[にほんご]を　もっと　べんきょうして、また　日本[にほん]へ　行[い]きたいです。", "Right: study more and come to Japan again."),
          no("くにで　なつまつりを　したいです。", "No such plan is mentioned."),
          no("たなかさんを　くにに　よびたいです。", "Inviting the family is not mentioned."),
        ],
        ["もっと　べんきょうして、また　日本へ　行きたいです"],
        "The last paragraph: study more and go to Japan again.",
      ),
    ],
    glossary: [
      gloss("なつまつり", "なつまつり", "summer festival"),
      gloss("はなび", "はなび", "fireworks"),
      gloss("ゆかた", "ゆかた", "light summer kimono"),
    ],
  }),
];
