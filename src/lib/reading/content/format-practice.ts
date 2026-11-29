import type { PackPassage } from "../contract";
export const FORMAT_PRACTICE: PackPassage[] = [
  {
    slug: "n5-mid-20-umbrella",
    level: "N5",
    format: "mid",
    title: "Lending an umbrella",
    titleJa: "かさ",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "きのうは　あさから　あめでした。わたしは　あおい　かさを　もって　学校[がっこう]へ　行[い]きました。学校[がっこう]が　おわった　とき、ともだちの　リーさんが　入口[いりぐち]に　いました。リーさんは　かさを　もって　いませんでした。わたしの　いえは　学校[がっこう]の　すぐ　となりです。でも、リーさんの　いえまでは　あるいて　20ぷん　かかります。だから、わたしは　リーさんに　かさを　かしました。わたしは　かばんを　あたまの　上[うえ]に　のせて　いえへ　かえりました。きょうは　はれでした。リーさんは　あさ、かさと　小[ちい]さい　おかしを　わたしに　くれました。",
        en: "Yesterday it rained from the morning. I took a blue umbrella to school. When school finished, Lee was at the entrance without an umbrella. My home is right next to school, but Lee lives a twenty-minute walk away. So I lent Lee my umbrella. I went home with my bag over my head. Today was sunny. In the morning Lee gave me the umbrella and a small snack."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "どうして　リーさんに　かさを　かしましたか。",
        options: [
          {
            jp: "リーさんの　いえは　学校[がっこう]から　とおいから。",
            correct: true,
            feedback: "Lee had a longer walk and no umbrella."
          },
          {
            jp: "かさが　二[ふた]つ　あったから。",
            feedback: "The narrator had one umbrella."
          },
          {
            jp: "リーさんが　あおい　かさを　ほしかったから。",
            feedback: "No preference for blue is stated."
          },
          {
            jp: "きのうは　はれて　いたから。",
            feedback: "It rained yesterday."
          }
        ],
        proof: [
          {
            quote: "リーさんの　いえまでは　あるいて　20ぷん　かかります"
          }
        ],
        explanation: "Lee had a longer walk and no umbrella."
      },
      {
        key: "q2",
        type: "content",
        prompt: "わたしは　きのう、どうやって　かえりましたか。",
        options: [
          {
            jp: "かさを　さして　かえりました。",
            feedback: "Lee used the umbrella."
          },
          {
            jp: "リーさんの　車[くるま]で　かえりました。",
            feedback: "No car is mentioned."
          },
          {
            jp: "学校[がっこう]で　あめが　やむまで　まちました。",
            feedback: "The narrator went home immediately."
          },
          {
            jp: "かばんを　あたまの　上[うえ]に　のせて　かえりました。",
            correct: true,
            feedback: "The bag provided cover on the short walk."
          }
        ],
        proof: [
          {
            quote: "かばんを　あたまの　上に　のせて"
          }
        ],
        explanation: "The bag provided cover on the short walk."
      }
    ],
    glossary: [
      {
        word: "だから",
        reading: "だから",
        meaning: "so; therefore"
      },
      {
        word: "のせる",
        reading: "のせる",
        meaning: "to put on top"
      },
      {
        word: "くれる",
        reading: "くれる",
        meaning: "to give to the speaker"
      },
      {
        word: "やむ",
        reading: "やむ",
        meaning: "to stop, of rain"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n4-mid-20-shared-kitchen",
    level: "N4",
    format: "mid",
    title: "Cleaning the shared kitchen",
    titleJa: "台所[だいどころ]のそうじ",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "私[わたし]の住[す]んでいる学生[がくせい]の家[いえ]には、みんなで使[つか]う台所[だいどころ]があります。前[まえ]は、最後[さいご]に使[つか]った人[ひと]がそうじをすることになっていました。しかし、誰[だれ]が最後[さいご]だったか分[わ]からない日[ひ]が多[おお]く、朝[あさ]になると汚[よご]れた皿[さら]が残[のこ]っていました。私[わたし]は、毎晩[まいばん]同[おな]じ人[ひと]がそうじをすればいいと思[おも]いました。でも友達[ともだち]は、それでは一[いち]人[にん]だけ大変[たいへん]になると言[い]いました。",
        en: "The student house where I live has a shared kitchen. Previously the last person to use it was meant to clean. But often nobody knew who had been last, and dirty plates remained in the morning. I suggested one person clean every night. A friend said that would burden one person."
      },
      {
        kind: "paragraph",
        jp: "そこで、曜日[ようび]ごとにそうじをする人[ひと]を決[き]めました。ただし、その日[ひ]に帰[かえ]りが遅[おそ]くなる人[ひと]は、前[まえ]の日[ひ]までに誰[だれ]かと交代[こうたい]します。名前[なまえ]を書[か]いた紙[かみ]を台所[だいどころ]の壁[かべ]にはりました。先週[せんしゅう]、私[わたし]は急[きゅう]に熱[ねつ]が出[で]て、自分[じぶん]の番[ばん]にそうじができませんでした。友達[ともだち]が代[か]わりにしてくれたので、今週[こんしゅう]は私[わたし]がその友達[ともだち]の番[ばん]を引[ひ]き受[う]けます。新[あたら]しい方法[ほうほう]を始[はじ]めてから、台所[だいどころ]はきれいになりました。決[き]まりを作[つく]るだけでなく、困[こま]ったときに話[はな]して助[たす]け合[あ]うことも大切[たいせつ]だと思[おも]います。今[いま]は、夕飯[ゆうはん]を作[つく]りながら話[はなし]をする時間[じかん]も増[ふ]えました。",
        en: "We assigned cleaning by weekday. Anyone coming home late must swap with someone by the previous day. We put a list on the wall. Last week I suddenly had a fever and could not clean on my day. A friend did it, so this week I will take that friend’s turn. The kitchen has become cleaner. Besides making rules, talking and helping when someone has trouble matters. We now talk more while cooking."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "前[まえ]の方法[ほうほう]で困[こま]ったことは何[なに]ですか。",
        options: [
          {
            jp: "みんなが台所[だいどころ]を使[つか]わなかったこと。",
            feedback: "People used it, but cleaning responsibility was unclear."
          },
          {
            jp: "毎晩[まいばん]一[いち]人[にん]がそうじをしたこと。",
            feedback: "This was a rejected proposal."
          },
          {
            jp: "壁[かべ]に紙[かみ]をはれなかったこと。",
            feedback: "The new list was put on the wall."
          },
          {
            jp: "最後[さいご]に使[つか]った人[ひと]が分[わ]からないこと。",
            correct: true,
            feedback: "The original rule failed because responsibility was unclear."
          }
        ],
        proof: [
          {
            quote: "誰が最後だったか分からない日が多く"
          }
        ],
        explanation: "The original rule failed because responsibility was unclear."
      },
      {
        key: "q2",
        type: "content",
        prompt: "筆者[ひっしゃ]は今週[こんしゅう]、どうしますか。",
        options: [
          {
            jp: "毎日[まいにち]一[いち]人[にん]でそうじをします。",
            feedback: "Days remain shared."
          },
          {
            jp: "友達[ともだち]にもう一度[いちど]頼[たの]みます。",
            feedback: "The narrator will repay the help."
          },
          {
            jp: "友達[ともだち]の番[ばん]にそうじをします。",
            correct: true,
            feedback: "The narrator takes the friend’s turn this week."
          },
          {
            jp: "台所[だいどころ]を使[つか]うのをやめます。",
            feedback: "The narrator continues using it."
          }
        ],
        proof: [
          {
            quote: "今週は私がその友達の番を引き受けます"
          }
        ],
        explanation: "The narrator takes the friend’s turn this week."
      }
    ],
    glossary: [
      {
        word: "皿",
        reading: "さら",
        meaning: "plate"
      },
      {
        word: "一人",
        reading: "ひとり",
        meaning: "one person"
      },
      {
        word: "大変",
        reading: "たいへん",
        meaning: "difficult; demanding"
      },
      {
        word: "曜日",
        reading: "ようび",
        meaning: "day of the week"
      },
      {
        word: "ただし",
        reading: "ただし",
        meaning: "however; subject to the following condition"
      },
      {
        word: "番",
        reading: "ばん",
        meaning: "turn"
      },
      {
        word: "引き受ける",
        reading: "ひきうける",
        meaning: "to take responsibility for"
      },
      {
        word: "方法",
        reading: "ほうほう",
        meaning: "method"
      },
      {
        word: "決まり",
        reading: "きまり",
        meaning: "rule"
      },
      {
        word: "筆者",
        reading: "ひっしゃ",
        meaning: "writer of the passage"
      },
      {
        word: "やめる",
        reading: "やめる",
        meaning: "to stop"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n3-mid-20-repair",
    level: "N3",
    format: "mid",
    title: "Before replacing it",
    titleJa: "直[なお]す前[まえ]に",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "自転車[じてんしゃ]のライトがつかなくなり、駅前[えきまえ]の店[みせ]に持[も]っていった。店員[てんいん]はすぐに新[あたら]しい物[もの]を売[う]ろうとせず、まず電池[でんち]を調[しら]べた。電池[でんち]はまだ使[つか]えたが、中[なか]の金具[かなぐ]が少[すこ]し曲[ま]がっていた。それを直[なお]すと、ライトはまた明[あか]るくなった。私[わたし]は部品[ぶひん]の名前[なまえ]も知[し]らず、壊[こわ]れたら買[か]い替[か]えるしかないと思[おも]っていた。",
        en: "My bicycle light stopped working. At a shop the assistant checked the battery instead of immediately selling me a replacement. The battery was fine, but a metal contact was bent. Fixing it restored the light. I had assumed replacement was the only option."
      },
      {
        kind: "paragraph",
        jp: "店員[てんいん]によると、簡単[かんたん]に直[なお]せるのに捨[す]ててしまう人[ひと]が多[おお]いそうだ。ただし、自分[じぶん]で開[あ]けると危険[きけん]な物[もの]もあるから、何[なに]でも自分[じぶん]で直[なお]せばよいわけではない。説明[せつめい]書[しょ]を読[よ]み、分[わ]からなければ詳[くわ]しい人[ひと]に聞[き]くことが大切[たいせつ]だという。帰宅[きたく]後[ご]、机[つくえ]の引[ひ]き出[だ]しにしまったままの時計[とけい]を思[おも]い出[だ]した。今度[こんど]はすぐにごみにせず、店[みせ]で見[み]てもらおうと思[おも]う。長[なが]く使[つか]うためには、物[もの]を大事[だいじ]にする気持[きも]ちに加[くわ]えて、適切[てきせつ]に相談[そうだん]することも必要[ひつよう]なのだ。",
        en: "The assistant said people often discard repairable items. But opening some devices is dangerous, so doing every repair yourself is not the answer. Read instructions and consult someone knowledgeable. At home I remembered a clock in a drawer and decided to have a shop inspect it. Caring for things also involves seeking appropriate advice."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "ライトがつかなかったのはなぜか。",
        options: [
          {
            jp: "新[あたら]しい物[もの]だったから。",
            feedback: "Its age is not the cause."
          },
          {
            jp: "説明[せつめい]書[しょ]を読[よ]まなかったから。",
            feedback: "This does not explain the fault."
          },
          {
            jp: "中[なか]の金具[かなぐ]が曲[ま]がっていたから。",
            correct: true,
            feedback: "A bent contact caused the problem."
          },
          {
            jp: "電池[でんち]がなくなっていたから。",
            feedback: "The battery still worked."
          }
        ],
        proof: [
          {
            quote: "中の金具が少し曲がっていた"
          }
        ],
        explanation: "A bent contact caused the problem."
      },
      {
        key: "q2",
        type: "content",
        prompt: "筆者[ひっしゃ]は時計[とけい]をどうするつもりか。",
        options: [
          {
            jp: "新[あたら]しい電池[でんち]だけ買[か]う。",
            feedback: "The clock’s fault has not been diagnosed."
          },
          {
            jp: "店[みせ]の人[ひと]に調[しら]べてもらう。",
            correct: true,
            feedback: "The narrator plans to seek a diagnosis."
          },
          {
            jp: "すぐに捨[す]てる。",
            feedback: "The narrator decides against immediate disposal."
          },
          {
            jp: "自分[じぶん]で全部[ぜんぶ]開[あ]ける。",
            feedback: "The assistant cautions against unsafe repairs."
          }
        ],
        proof: [
          {
            quote: "店で見てもらおうと思う"
          }
        ],
        explanation: "The narrator plans to seek a diagnosis."
      }
    ],
    glossary: [
      {
        word: "電池",
        reading: "でんち",
        meaning: "battery"
      },
      {
        word: "部品",
        reading: "ぶひん",
        meaning: "component"
      },
      {
        word: "ただし",
        reading: "ただし",
        meaning: "however; subject to the following condition"
      },
      {
        word: "しまう",
        reading: "しまう",
        meaning: "to put away"
      },
      {
        word: "筆者",
        reading: "ひっしゃ",
        meaning: "writer of the passage"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n3-long-20-translation-club",
    level: "N3",
    format: "long",
    title: "A guide people can use",
    titleJa: "伝[つた]わる案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "大学[だいがく]で留学生[りゅうがくせい]向[む]けの町[まち]の案内[あんない]を作[つく]ることになった。私[わたし]は日本語[にほんご]の文章[ぶんしょう]を英語[えいご]に直[なお]せば仕事[しごと]は終[お]わると思[おも]い、駅[えき]や病院[びょういん]の説明[せつめい]を一[いち]人[にん]で訳[やく]した。ところが、完成[かんせい]した案内[あんない]を留学生[りゅうがくせい]の友人[ゆうじん]に読[よ]んでもらうと、どの病院[びょういん]へ行[い]けばいいのか分[わ]からないと言[い]われた。病院[びょういん]の名前[なまえ]と住所[じゅうしょ]は書[か]いたが、予約[よやく]が必要[ひつよう]か、夜[よる]でも診[み]てもらえるかは書[か]いていなかったのだ。",
        en: "At university we decided to make a town guide for international students. I assumed translating the Japanese was enough and worked alone. But a friend could not tell which hospital to use. I had included names and addresses but omitted reservations and evening treatment."
      },
      {
        kind: "paragraph",
        jp: "友人[ゆうじん]と一緒[いっしょ]に町[まち]を歩[ある]くと、私[わたし]が気[き]にしていなかったことが次々[つぎつぎ]に見[み]つかった。駅[えき]の出口[でぐち]は番号[ばんごう]で区別[くべつ]されていたが、地図[ちず]には番号[ばんごう]がなかった。また、バスは同[おな]じ場所[ばしょ]から出[で]ても行[ゆ]き先[さき]が違[ちが]う。日本語[にほんご]が読[よ]めても、初[はじ]めて来[き]た人[ひと]には難[むずか]しい情報[じょうほう]だった。そこで、留学生[りゅうがくせい]三[さん]人[にん]に、実際[じっさい]に困[こま]った経験[けいけん]を話[はな]してもらった。",
        en: "Walking with my friend revealed overlooked problems. Station exits had numbers absent from the map. Buses departing from the same stop had different destinations. These were difficult even for readers of Japanese. We asked three students about their experiences."
      },
      {
        kind: "paragraph",
        jp: "私[わたし]たちは案内[あんない]を全部[ぜんぶ]書[か]き直[なお]した。ただ長[なが]くするのではなく、病気[びょうき]になったときや道[みち]に迷[まよ]ったときなど、目的[もくてき]ごとに必要[ひつよう]な情報[じょうほう]をまとめた。最後[さいご]に、別[べつ]の留学生[りゅうがくせい]に案内[あんない]だけを使[つか]って駅[えき]から大学[だいがく]まで来[き]てもらい、途中[とちゅう]で迷[まよ]った場所[ばしょ]を確認[かくにん]した。作業[さぎょう]には予定[よてい]より時間[じかん]がかかったが、読[よ]んだ人[ひと]が行動[こうどう]できる案内[あんない]になったと思[おも]う。言葉[ことば]を置[お]き換[か]える技術[ぎじゅつ]も必要[ひつよう]だ。しかし、相手[あいて]が何[なに]を知[し]らず、何[なに]をしたいのかを考[かんが]えることが、伝[つた]える仕事[しごと]の出発[しゅっぱつ]点[てん]なのだ。",
        en: "We rewrote the guide by purpose, including illness and getting lost, rather than simply making it longer. Another student tested the route using only the guide. It took longer than planned, but readers could act on it. Translation skills matter, and understanding what readers know and want is the starting point."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "最初[さいしょ]の案内[あんない]が使[つか]いにくかった理由[りゆう]は何[なに]か。",
        options: [
          {
            jp: "町[まち]に病院[びょういん]がなかった。",
            feedback: "Several hospitals were described."
          },
          {
            jp: "病院[びょういん]を選[えら]ぶための情報[じょうほう]が足[た]りなかった。",
            correct: true,
            feedback: "The guide lacked practical selection criteria."
          },
          {
            jp: "住所[じゅうしょ]が全部[ぜんぶ]間違[まちが]っていた。",
            feedback: "Addresses are not said to be wrong."
          },
          {
            jp: "友人[ゆうじん]は英語[えいご]が読[よ]めなかった。",
            feedback: "Language ability is not the stated problem."
          }
        ],
        proof: [
          {
            quote: "予約が必要か、夜でも診てもらえるかは書いていなかった"
          }
        ],
        explanation: "The guide lacked practical selection criteria."
      },
      {
        key: "q2",
        type: "content",
        prompt: "書[か]き直[なお]した後[のち]、何[なに]をしたか。",
        options: [
          {
            jp: "別[べつ]の留学生[りゅうがくせい]に実際[じっさい]に使[つか]ってもらった。",
            correct: true,
            feedback: "A different student tested the revised guide."
          },
          {
            jp: "駅[えき]の出口[でぐち]の番号[ばんごう]を変[か]えた。",
            feedback: "The students changed the guide, not station signage."
          },
          {
            jp: "予定[よてい]より早[はや]く配[くば]った。",
            feedback: "The work took longer."
          },
          {
            jp: "日本語[にほんご]の説明[せつめい]を全部[ぜんぶ]消[け]した。",
            feedback: "No such deletion is described."
          }
        ],
        proof: [
          {
            quote: "別の留学生に案内だけを使って"
          }
        ],
        explanation: "A different student tested the revised guide."
      },
      {
        key: "q3",
        type: "author",
        prompt: "筆者[ひっしゃ]が最[もっと]も伝[つた]えたいことは何[なに]か。",
        options: [
          {
            jp: "案内[あんない]は長[なが]いほど役[やく]に立[た]つ。",
            feedback: "The revision focused on purpose rather than length."
          },
          {
            jp: "翻訳[ほんやく]する技術[ぎじゅつ]は必要[ひつよう]ない。",
            feedback: "The writer explicitly says it matters."
          },
          {
            jp: "案内[あんない]は一[いち]人[にん]で作[つく]るほうが早[はや]い。",
            feedback: "Collaboration exposed missing information."
          },
          {
            jp: "相手[あいて]の知識[ちしき]と目的[もくてき]を考[かんが]えて情報[じょうほう]を伝[つた]えるべきだ。",
            correct: true,
            feedback: "The conclusion foregrounds the recipient’s needs."
          }
        ],
        proof: [
          {
            quote: "相手が何を知らず、何をしたいのかを考える"
          }
        ],
        explanation: "The conclusion foregrounds the recipient’s needs."
      }
    ],
    glossary: [
      {
        word: "一人",
        reading: "ひとり",
        meaning: "one person"
      },
      {
        word: "訳す",
        reading: "やくす",
        meaning: "to translate"
      },
      {
        word: "診る",
        reading: "みる",
        meaning: "to examine a patient"
      },
      {
        word: "そこで",
        reading: "そこで",
        meaning: "in response to that"
      },
      {
        word: "まとめる",
        reading: "まとめる",
        meaning: "to organise together"
      },
      {
        word: "間違う",
        reading: "まちがう",
        meaning: "to be wrong"
      },
      {
        word: "配る",
        reading: "くばる",
        meaning: "to distribute"
      },
      {
        word: "筆者",
        reading: "ひっしゃ",
        meaning: "writer of the passage"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n2-mid-20-decisions",
    level: "N2",
    format: "mid",
    title: "Rethinking meetings",
    titleJa: "会議[かいぎ]を減[へ]らす",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "会社[かいしゃ]で会議[かいぎ]の回数[かいすう]を減[へ]らす提案[ていあん]が出[で]た。確[たし]かに、資料[しりょう]を読[よ]み上[あ]げるだけの会議[かいぎ]なら、資料[しりょう]を配[くば]れば済[す]む。しかし、私[わたし]が参加[さんか]している開発[かいはつ]チームでは、会議[かいぎ]の途中[とちゅう]で出[で]た小[ちい]さな疑問[ぎもん]が、重大[じゅうだい]な問題[もんだい]の発見[はっけん]につながったことがある。担当[たんとう]者[しゃ]自身[じしん]には当然[とうぜん]と思[おも]えることでも、別[べつ]の分野[ぶんや]の人[ひと]には不自然[ふしぜん]に見[み]える。その違[ちが]いを知[し]る場[ば]を失[うしな]っては困[こま]る。",
        en: "A proposal was made to reduce meetings at work. Certainly a meeting consisting only of reading documents aloud can be replaced by distributing them. But in my development team, a small question raised in a meeting once led to discovering a serious problem. Something obvious to the person responsible may look strange to someone in another field. We must retain a place to discover those differences."
      },
      {
        kind: "paragraph",
        jp: "一方[いっぽう]、全員[ぜんいん]を毎回[まいかい]集[あつ]めればよいとも思[おも]わない。以前[いぜん]は議題[ぎだい]が決[き]まらないまま集[あつ]まり、結局[けっきょく]何[なに]も決[き]めずに終[お]わることがあった。そこで、今[いま]は会議[かいぎ]の前[まえ]に、決[き]めたいことと各自[かくじ]の意見[いけん]を共有[きょうゆう]するようにした。単[たん]なる報告[ほうこく]は文章[ぶんしょう]で済[す]ませ、意見[いけん]が分[わ]かれる点[てん]だけを話[はな]し合[あ]う。参加[さんか]する人[ひと]も、その判断[はんだん]に関[かか]わる人[ひと]に絞[しぼ]っている。",
        en: "I do not think everyone should attend every meeting, either. Previously we sometimes met with no agenda and decided nothing. Now we share what needs deciding and everyone's opinions beforehand. Simple reports are written, and we discuss only disagreements. Participants are limited to those involved in the decision."
      },
      {
        kind: "paragraph",
        jp: "この変更[へんこう]で会議[かいぎ]の時間[じかん]は短[みじか]くなったが、質問[しつもん]はむしろ増[ふ]えた。資料[しりょう]を先[さき]に読[よ]んでおけば、その場[ば]で初[はじ]めて内容[ないよう]を理解[りかい]するために時間[じかん]を使[つか]う必要[ひつよう]がないからだ。会議[かいぎ]を評価[ひょうか]する際[さい]に見[み]るべきなのは、回数[かいすう]や長[なが]さだけではない。参加[さんか]者[しゃ]の異[こと]なる見方[みかた]が持[も]ち寄[よ]られ、必要[ひつよう]な判断[はんだん]ができたかどうかである。効率[こうりつ]化[か]とは、話[はな]し合[あ]いをなくすことではなく、話[はな]し合[あ]うべきことを明確[めいかく]にすることなのだ。",
        en: "The change shortened meetings but increased questions. Reading beforehand removes the need to understand the material for the first time during the meeting. Evaluating meetings requires more than their frequency or length: were different perspectives brought together, and were the necessary decisions made? Efficiency means clarifying what needs discussion."
      }
    ],
    questions: [
      {
        key: "q2",
        type: "reason",
        prompt: "筆者[ひっしゃ]が数字[すうじ]だけで判断[はんだん]できないと考[かんが]えるのはなぜか。",
        options: [
          {
            jp: "数字[すうじ]はいつも間違[まちが]っているから。",
            feedback: "The author does not reject numerical data."
          },
          {
            jp: "時間[じかん]を測[はか]る方法[ほうほう]がないから。",
            feedback: "Duration was measured."
          },
          {
            jp: "変化[へんか]が全[まった]くなかったから。",
            feedback: "Changes are explicitly described."
          },
          {
            jp: "数字[すうじ]だけでは活動[かつどう]の中身[なかみ]が分[わ]からないから。",
            correct: true,
            feedback: "The qualitative result must also be examined."
          }
        ],
        proof: [
          {
            quote: "必要な判断ができたかどうか"
          }
        ],
        explanation: "The qualitative result must also be examined."
      },
      {
        key: "q1",
        type: "author",
        prompt: "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        options: [
          {
            jp: "必要[ひつよう]な判断[はんだん]のために話[はな]し合[あ]う内容[ないよう]を絞[しぼ]る。",
            correct: true,
            feedback: "The conclusion connects the organisation of information to its intended purpose."
          },
          {
            jp: "必要[ひつよう]な情報[じょうほう]はすべて最初[さいしょ]に伝[つた]える。",
            feedback: "The passage argues for selecting or staging information."
          },
          {
            jp: "時間[じかん]が短[みじか]くなれば必[かなら]ず成功[せいこう]である。",
            feedback: "Duration alone cannot establish success."
          },
          {
            jp: "参加[さんか]者[しゃ]の意見[いけん]は調[しら]べる必要[ひつよう]がない。",
            feedback: "Understanding participants is central to the argument."
          }
        ],
        proof: [
          {
            quote: "話し合うべきことを明確にする"
          }
        ],
        explanation: "The conclusion connects the organisation of information to its intended purpose."
      }
    ],
    glossary: [
      {
        word: "読み上げる",
        reading: "よみあげる",
        meaning: "to read aloud"
      },
      {
        word: "開発",
        reading: "かいはつ",
        meaning: "development"
      },
      {
        word: "そこで",
        reading: "そこで",
        meaning: "in response to that"
      },
      {
        word: "見方",
        reading: "みかた",
        meaning: "perspective"
      },
      {
        word: "効率",
        reading: "こうりつ",
        meaning: "efficiency"
      },
      {
        word: "間違う",
        reading: "まちがう",
        meaning: "to be wrong"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n1-mid-20-decisions",
    level: "N1",
    format: "mid",
    title: "An entrance to explanation",
    titleJa: "説明[せつめい]の入口[いりぐち]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "地域[ちいき]の博物館[はくぶつかん]が展示[てんじ]品[ひん]の説明[せつめい]を短[みじか]くしたところ、来館[らいかん]者[しゃ]の滞在[たいざい]時間[じかん]が延[の]びたという。これを聞[き]いて、説明[せつめい]は少[すく]ないほどよいと結論[けつろん]づけるのは早計[そうけい]だろう。変更[へんこう]前[まえ]の説明[せつめい]は専門[せんもん]用語[ようご]が多[おお]く、読[よ]むだけで疲[つか]れてしまうものだった。変更[へんこう]後[ご]は、まず展示[てんじ]品[ひん]を見[み]るための問[と]いを示[しめ]し、詳[くわ]しい解説[かいせつ]は希望[きぼう]する人[ひと]が別[べつ]の冊子[さっし]で読[よ]めるようにしたのである。",
        en: "Apparently visitors stayed longer after a local museum shortened its exhibit descriptions. It would be premature to conclude that less explanation is always better. The earlier descriptions were tiring to read because of specialist terminology. The revision first posed questions for looking at exhibits, with detailed explanations in a separate booklet for those interested."
      },
      {
        kind: "paragraph",
        jp: "ここで減[へ]らされたのは情報[じょうほう]そのものではなく、入口[いりぐち]で一[いち]度[ど]に受[う]け取[と]らなければならない情報[じょうほう]量[りょう]だった。何[なに]も説明[せつめい]しなければ、知識[ちしき]のある人[ひと]だけが楽[たの]しめる展示[てんじ]になりかねない。反対[はんたい]に、すべてを最初[さいしょ]から説明[せつめい]すれば、見[み]る前[まえ]に分[わ]かった気[き]になってしまう人[ひと]もいる。来館[らいかん]者[しゃ]が自分[じぶん]の疑問[ぎもん]を持[も]ち、その疑問[ぎもん]に応[おう]じて先[さき]へ進[すす]める構成[こうせい]に意味[いみ]があったのだ。",
        en: "What decreased was not the information itself but the amount visitors had to absorb at the entrance. With no explanation, only knowledgeable visitors might enjoy the exhibition. With everything explained at the outset, some might feel they understood before looking. The structure mattered because visitors could form their own questions and proceed accordingly."
      },
      {
        kind: "paragraph",
        jp: "とはいえ、滞在[たいざい]時間[じかん]が延[の]びたという事実[じじつ]だけで、展示[てんじ]への理解[りかい]が深[ふか]まったとは断定[だんてい]できない。道順[みちじゅん]が分[わ]かりにくくなって迷[まよ]った可能[かのう]性[せい]も考[かんが]えられる。改善[かいぜん]を評価[ひょうか]するなら、来館[らいかん]者[しゃ]が何[なに]を見[み]て何[なに]を考[かんが]えたのかも確[たし]かめる必要[ひつよう]がある。数字[すうじ]は変化[へんか]を知[し]らせる手[て]がかりになるが、その変化[へんか]の意味[いみ]まで自動的[じどうてき]に教[おし]えてはくれない。説明[せつめい]の量[りょう]を調整[ちょうせい]する工夫[くふう]と、その効果[こうか]を慎重[しんちょう]に解釈[かいしゃく]する姿勢[しせい]の両方[りょうほう]が求[もと]められる。",
        en: "Longer visits alone cannot establish deeper understanding. Visitors might instead have become lost because the route was unclear. Evaluation should examine what visitors saw and thought. Numbers signal change but do not automatically explain its meaning. Both adjusting the amount of explanation and carefully interpreting the effect are necessary."
      }
    ],
    questions: [
      {
        key: "q2",
        type: "reason",
        prompt: "筆者[ひっしゃ]が数字[すうじ]だけで判断[はんだん]できないと考[かんが]えるのはなぜか。",
        options: [
          {
            jp: "時間[じかん]を測[はか]る方法[ほうほう]がないから。",
            feedback: "Duration was measured."
          },
          {
            jp: "変化[へんか]が全[まった]くなかったから。",
            feedback: "Changes are explicitly described."
          },
          {
            jp: "数字[すうじ]だけでは活動[かつどう]の中身[なかみ]が分[わ]からないから。",
            correct: true,
            feedback: "The qualitative result must also be examined."
          },
          {
            jp: "数字[すうじ]はいつも間違[まちが]っているから。",
            feedback: "The author does not reject numerical data."
          }
        ],
        proof: [
          {
            quote: "何を見て何を考えたのか"
          }
        ],
        explanation: "The qualitative result must also be examined."
      },
      {
        key: "q1",
        type: "author",
        prompt: "筆者[ひっしゃ]の考[かんが]えに合[あ]うものはどれか。",
        options: [
          {
            jp: "必要[ひつよう]な情報[じょうほう]はすべて最初[さいしょ]に伝[つた]える。",
            feedback: "The passage argues for selecting or staging information."
          },
          {
            jp: "時間[じかん]が短[みじか]くなれば必[かなら]ず成功[せいこう]である。",
            feedback: "Duration alone cannot establish success."
          },
          {
            jp: "参加[さんか]者[しゃ]の意見[いけん]は調[しら]べる必要[ひつよう]がない。",
            feedback: "Understanding participants is central to the argument."
          },
          {
            jp: "情報[じょうほう]への入[はい]り方[かた]を工夫[くふう]し、効果[こうか]も慎重[しんちょう]に確[たし]かめる。",
            correct: true,
            feedback: "The conclusion connects the organisation of information to its intended purpose."
          }
        ],
        proof: [
          {
            quote: "その変化の意味まで自動的に教えてはくれない"
          }
        ],
        explanation: "The conclusion connects the organisation of information to its intended purpose."
      }
    ],
    glossary: [],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n2-integrated-20-library",
    level: "N2",
    format: "integrated",
    title: "Library seats",
    titleJa: "図書館[としょかん]の席[せき]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "Ａ　図書館[としょかん]の席[せき]がいつも同[おな]じ人[ひと]に使[つか]われ、新[あたら]しく来[き]た人[ひと]が座[すわ]れない。私[わたし]は予約[よやく]制[せい]を一部[いちぶ]の席[せき]に導入[どうにゅう]することに賛成[さんせい]だ。遠[とお]くから来[く]る人[ひと]が、着[つ]いてから席[せき]がないと知[し]るのは気[き]の毒[どく]である。利用[りよう]時間[じかん]を二[に]時間[じかん]までにすれば、多[おお]くの人[ひと]が交代[こうたい]で使[つか]える。ただし、予約[よやく]があるのに本人[ほんにん]が来[こ]ない場合[ばあい]は、そのまま空席[くうせき]にしておくべきではない。開始[かいし]から十[じゅう]五[ご]分[ふん]過[す]ぎたら予約[よやく]を取[と]り消[け]し、待[ま]っている人[ひと]が使[つか]えるようにしたい。予定[よてい]を立[た]てられる人[ひと]にも、その日[ひ]に急[きゅう]に調[しら]べ物[ぶつ]が必要[ひつよう]になった人[ひと]にも、利用[りよう]の機会[きかい]を用意[ようい]することが大切[たいせつ]だ。",
        en: "A supports reserving some seats so distant visitors can plan. A two-hour limit and cancellation after a fifteen-minute no-show would allow turnover. Both planners and spontaneous visitors need opportunities.",
        part: "A"
      },
      {
        kind: "paragraph",
        jp: "Ｂ　予約[よやく]制[せい]には便利[べんり]な面[めん]があるが、すべての席[せき]を予約[よやく]の対象[たいしょう]にすることには反対[はんたい]だ。図書館[としょかん]は、用事[ようじ]の途中[とちゅう]で立[た]ち寄[よ]り、偶然[ぐうぜん]手[て]にした本[ほん]を読[よ]むことのできる場所[ばしょ]でもある。予約[よやく]をしてから行[い]く場所[ばしょ]になれば、その良[よ]さが失[うしな]われかねない。また、インターネットを使[つか]えない人[ひと]が不利[ふり]にならないよう、窓口[まどぐち]でも予約[よやく]できる必要[ひつよう]がある。混雑[こんざつ]する時間[じかん]だけ一部[いちぶ]を予約[よやく]席[せき]にするなら、試[ため]してもよいと思[おも]う。試[ため]す際[さい]には、予約[よやく]した人[ひと]の満足[まんぞく]度[ど]だけでなく、予約[よやく]せずに来[き]た人[ひと]がどれくらい席[せき]を利用[りよう]できたかも調[しら]べてほしい。図書館[としょかん]は、さまざまな事情[じじょう]を持[も]つ人[ひと]に開[ひら]かれていてほしい。",
        en: "B opposes reserving every seat because spontaneous visits and discoveries matter. Reservations should also be possible at the counter. B would accept a trial for some seats during busy periods, evaluated for access by unreserved visitors as well.",
        part: "B"
      }
    ],
    questions: [
      {
        key: "q1",
        type: "compare",
        prompt: "ＡとＢに共通[きょうつう]する考[かんが]えはどれか。",
        options: [
          {
            jp: "窓口[まどぐち]での予約[よやく]をやめる。",
            feedback: "B calls for counter reservations."
          },
          {
            jp: "利用[りよう]時間[じかん]を必[かなら]ず二[に]時間[じかん]にする。",
            feedback: "Only A specifies two hours."
          },
          {
            jp: "予約[よやく]しない人[ひと]も利用[りよう]できるようにする。",
            correct: true,
            feedback: "Both protect access for visitors without reservations."
          },
          {
            jp: "全席[ぜんせき]を予約[よやく]制[せい]にする。",
            feedback: "B explicitly opposes this and A proposes only some seats."
          }
        ],
        proof: [
          {
            quote: "その日に急に調べ物が必要になった人にも",
            seg: 0
          },
          {
            quote: "予約せずに来た人がどれくらい席を利用できたか",
            seg: 1
          }
        ],
        explanation: "Both protect access for visitors without reservations."
      },
      {
        key: "q2",
        type: "content",
        prompt: "Ｂが試[ため]してもよいと考[かんが]える方法[ほうほう]はどれか。",
        options: [
          {
            jp: "予約[よやく]した人[ひと]だけに感想[かんそう]を聞[き]く。",
            feedback: "B asks to consider unreserved visitors too."
          },
          {
            jp: "混雑[こんざつ]する時間[じかん]に一部[いちぶ]の席[せき]を予約[よやく]席[せき]にする。",
            correct: true,
            feedback: "B supports a limited trial."
          },
          {
            jp: "いつでも全席[ぜんせき]を予約[よやく]席[せき]にする。",
            feedback: "B rejects universal reservation."
          },
          {
            jp: "遠[とお]くから来[く]る人[ひと]だけを入[い]れる。",
            feedback: "No residency restriction is proposed."
          }
        ],
        proof: [
          {
            quote: "混雑する時間だけ一部を予約席にするなら"
          }
        ],
        explanation: "B supports a limited trial."
      }
    ],
    glossary: [
      {
        word: "調べ",
        reading: "しらべ",
        meaning: "investigation"
      },
      {
        word: "立ち寄る",
        reading: "たちよる",
        meaning: "to stop by"
      }
    ],
    parts: {
      A: "Ａ",
      B: "Ｂ"
    },
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n1-integrated-20-archives",
    level: "N1",
    format: "integrated",
    title: "Opening the archives",
    titleJa: "記録[きろく]の公開[こうかい]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "Ａ　公的[こうてき]な記録[きろく]のデジタル公開[こうかい]は、資料[しりょう]に触[ふ]れる機会[きかい]を広[ひろ]げる。遠方[えんぽう]に住[す]む人[ひと]や開館[かいかん]時間[じかん]に訪[たず]ねられない人[ひと]も、原本[げんぽん]の画像[がぞう]を確認[かくにん]できるからだ。しかし、画像[がぞう]を並[なら]べるだけでは公開[こうかい]の意義[いぎ]を十分[じゅうぶん]に果[は]たせない。記録[きろく]が誰[だれ]によって、どのような目的[もくてき]で作[つく]られたかを示[しめ]さなければ、一部[いちぶ]の表現[ひょうげん]だけが切[き]り取[と]られ、当時[とうじ]の事情[じじょう]を無視[むし]した解釈[かいしゃく]が広[ひろ]まるおそれがある。解説[かいせつ]には担当[たんとう]者[しゃ]の判断[はんだん]が入[はい]るが、それを理由[りゆう]に何[なに]も説明[せつめい]しないのでは、利用[りよう]者[しゃ]に判断[はんだん]の手[て]がかりを渡[わた]せない。解説[かいせつ]の根拠[こんきょ]と不明[ふめい]な点[てん]を明記[めいき]し、原本[げんぽん]にも戻[もど]れる構成[こうせい]が望[のぞ]ましい。",
        en: "A argues that digital archives broaden access, but images need context about authorship and purpose. Commentary inevitably involves judgement, so its evidence and uncertainties should be explicit and readers should be able to return to originals.",
        part: "A"
      },
      {
        kind: "paragraph",
        jp: "Ｂ　資料[しりょう]の公開[こうかい]に際[さい]して解説[かいせつ]を付[つ]けること自体[じたい]に異論[いろん]はない。ただ、一[ひと]つの解説[かいせつ]が唯一[ゆいいつ]の読[よ]み方[かた]として受[う]け取[と]られる危険[きけん]には注意[ちゅうい]したい。資料[しりょう]の意義[いぎ]は、読[よ]む人[ひと]の問[と]いによって変[か]わり得[え]る。現在[げんざい]の担当[たんとう]者[しゃ]が重要[じゅうよう]でないと判断[はんだん]した部分[ぶぶん]が、将来[しょうらい]の研究[けんきゅう]では中心[ちゅうしん]になるかもしれない。だからこそ、解説[かいせつ]に沿[そ]って選[えら]び出[だ]した画像[がぞう]だけを見[み]せるのでは不十分[ふじゅうぶん]だ。可能[かのう]な範囲[はんい]で資料[しりょう]全体[ぜんたい]を公開[こうかい]し、異[こと]なる解釈[かいしゃく]や新[あら]たな知見[ちけん]を追記[ついき]できるようにすべきである。公開[こうかい]とは、完成[かんせい]した答[こた]えを配[くば]ることではなく、資料[しりょう]をめぐる検討[けんとう]に他[た]の人[ひと]が参加[さんか]できる条件[じょうけん]を整[ととの]えることだ。",
        en: "B accepts commentary but warns against making one interpretation authoritative. Future researchers may ask different questions. Whole records should be accessible where possible, with room for new interpretations. Publication enables participation in investigation.",
        part: "B"
      }
    ],
    questions: [
      {
        key: "q1",
        type: "compare",
        prompt: "ＡとＢがともに重視[じゅうし]することはどれか。",
        options: [
          {
            jp: "専門[せんもん]家[か]だけに公開[こうかい]すること。",
            feedback: "Both discuss widening participation."
          },
          {
            jp: "解説[かいせつ]とともに資料[しりょう]そのものを確[たし]かめられること。",
            correct: true,
            feedback: "A explicitly requires access to originals, and B requires access to complete records."
          },
          {
            jp: "解説[かいせつ]を一切[いっさい]付[つ]けないこと。",
            feedback: "Both accept commentary."
          },
          {
            jp: "現在[げんざい]の解釈[かいしゃく]を唯一[ゆいいつ]の答[こた]えとすること。",
            feedback: "B explicitly rejects that."
          }
        ],
        proof: [
          {
            quote: "原本にも戻れる構成",
            seg: 0
          },
          {
            quote: "可能な範囲で資料全体を公開し",
            seg: 1
          }
        ],
        explanation: "A explicitly requires access to originals, and B requires access to complete records."
      },
      {
        key: "q2",
        type: "compare",
        prompt: "ＢがＡよりも強[つよ]く述[の]べている点[てん]はどれか。",
        options: [
          {
            jp: "将来[しょうらい]の異[こと]なる解釈[かいしゃく]を受[う]け入[い]れられるようにすること。",
            correct: true,
            feedback: "B emphasises openness to future perspectives."
          },
          {
            jp: "遠方[えんぽう]の人[ひと]が画像[がぞう]を見[み]られる利点[りてん]。",
            feedback: "A emphasises remote access."
          },
          {
            jp: "記録[きろく]が作[つく]られた目的[もくてき]を示[しめ]す必要[ひつよう]。",
            feedback: "A foregrounds production context."
          },
          {
            jp: "解説[かいせつ]に判断[はんだん]が入[はい]ること自体[じたい]の禁止[きんし]。",
            feedback: "Neither prohibits judgement."
          }
        ],
        proof: [
          {
            quote: "記録が誰によって、どのような目的で作られたか",
            seg: 0
          },
          {
            quote: "異なる解釈や新たな知見を追記できる",
            seg: 1
          }
        ],
        explanation: "B emphasises openness to future perspectives."
      }
    ],
    glossary: [],
    parts: {
      A: "Ａ",
      B: "Ｂ"
    },
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n2-thematic-20-waiting",
    level: "N2",
    format: "thematic",
    title: "Choosing to wait",
    titleJa: "待[ま]つ時間[じかん]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "注文[ちゅうもん]した品[しな]が翌日[よくじつ]に届[とど]くことを、私[わたし]たちは当[あ]たり前[まえ]のように期待[きたい]する。早[はや]く手[て]に入[はい]ることには確[たし]かに利点[りてん]がある。仕事[しごと]で必要[ひつよう]な道具[どうぐ]が壊[こわ]れたときなど、配送[はいそう]の速[はや]さに助[たす]けられる場面[ばめん]は少[すく]なくない。しかし、すべての買[か]い物[もの]で最短[さいたん]の配送[はいそう]を選[えら]ぶ必要[ひつよう]があるだろうか。先日[せんじつ]、私[わたし]は一[いち]週間[しゅうかん]後[ご]の休日[きゅうじつ]に読[よ]む本[ほん]を注文[ちゅうもん]した。急[いそ]いで読[よ]む予定[よてい]はないのに、画面[がめん]に表示[ひょうじ]された翌日[よくじつ]配送[はいそう]を、そのまま選[えら]んでいた。",
        en: "Speed helps when tools urgently need replacing. But the writer automatically selected next-day delivery for a book intended for a holiday a week away."
      },
      {
        kind: "paragraph",
        jp: "この経験[けいけん]から、自分[じぶん]が必要[ひつよう]としている速[はや]さと、選択肢[せんたくし]として与[あた]えられた速[はや]さを混同[こんどう]していたことに気[き]づいた。早[はや]く届[とど]けば安心[あんしん]するが、その安心[あんしん]のために、配送[はいそう]する人[ひと]や受[う]け取[と]る自分[じぶん]の予定[よてい]まで細[こま]かく調整[ちょうせい]しなければならないこともある。実際[じっさい]、翌日[よくじつ]は外出[がいしゅつ]していて受[う]け取[と]れず、再[さい]配達[はいたつ]を頼[たの]むことになった。少[すこ]し遅[おそ]くても確実[かくじつ]に家[いえ]にいる日[ひ]を選[えら]んでいれば、一[いち]度[ど]で済[す]んだはずである。",
        en: "The writer confused available speed with needed speed. Being away the next day led to redelivery, which a later date could have avoided."
      },
      {
        kind: "paragraph",
        jp: "もちろん、利用[りよう]者[しゃ]だけに負担[ふたん]を求[もと]めても解決[かいけつ]しない。注文[ちゅうもん]画面[がめん]が最短[さいたん]の日[ひ]を大[おお]きく表示[ひょうじ]し、それ以外[いがい]を選[えら]ぶには何[なん]度[ど]も操作[そうさ]が必要[ひつよう]なら、多[おお]くの人[ひと]は初[はじ]めに示[しめ]された日[ひ]を選[えら]ぶだろう。店[みせ]側[がわ]も、まとめて届[とど]ける日[ひ]や確実[かくじつ]に受[う]け取[と]れる日[ひ]を、選[えら]びやすく示[しめ]す必要[ひつよう]がある。急[いそ]ぐ人[ひと]には速[はや]い配送[はいそう]を用意[ようい]し、待[ま]てる人[ひと]には無理[むり]なく待[ま]つ選択[せんたく]を用意[ようい]する。その両方[りょうほう]があって初[はじ]めて、利用[りよう]者[しゃ]は自分[じぶん]の事情[じじょう]に合[あ]った方法[ほうほう]を選[えら]べる。",
        en: "Shops should make consolidated or convenient dates easy to choose, alongside urgent delivery. Interface defaults influence users."
      },
      {
        kind: "paragraph",
        jp: "待[ま]つことを我慢[がまん]だとだけ考[かんが]えると、速[はや]さを求[もと]め続[つづ]けるしかなくなる。だが、待[ま]つ時間[じかん]を選[えら]べることは、予定[よてい]を自分[じぶん]で決[き]められることでもある。注文[ちゅうもん]した本[ほん]を読[よ]む日[ひ]まで楽[たの]しみに待[ま]つのは、必[かなら]ずしも不便[ふべん]な経験[けいけん]ではない。大切[たいせつ]なのは、配送[はいそう]を一律[いちりつ]に遅[おそ]くすることでも、速[はや]さを競[きそ]うことでもなく、必要[ひつよう]に応[おう]じて選[えら]べる仕組[しく]みを整[ととの]えることである。便利[べんり]さは最短[さいたん]時間[じかん]という一[ひと]つの物差[ものさ]しだけでは測[はか]れない。自分[じぶん]にも相手[あいて]にも無理[むり]のない予定[よてい]を立[た]てられるかどうかも、便利[べんり]さの大切[たいせつ]な一部[いちぶ]なのだ。",
        en: "Choosing to wait can mean control over one’s schedule. Convenience includes a manageable arrangement for both sides, not merely minimum delivery time."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "筆者[ひっしゃ]が再[さい]配達[はいたつ]を頼[たの]んだのはなぜか。",
        options: [
          {
            jp: "翌日[よくじつ]は外出[がいしゅつ]していたから。",
            correct: true,
            feedback: "The narrator was away on the selected delivery day."
          },
          {
            jp: "必要[ひつよう]な情報[じょうほう]が全[まった]く存在[そんざい]しないから。",
            feedback: "The text describes available information."
          },
          {
            jp: "他[た]の人[ひと]と話[はな]すことを禁[きん]じられたから。",
            feedback: "There is no such prohibition."
          },
          {
            jp: "何[なに]も変[か]えることができないから。",
            feedback: "The text discusses choices and changes."
          }
        ],
        proof: [
          {
            quote: "再配達を頼むことになった"
          }
        ],
        explanation: "The narrator was away on the selected delivery day."
      },
      {
        key: "q3",
        type: "content",
        prompt: "店[みせ]側[がわ]に求[もと]められている工夫[くふう]は何[なに]か。",
        options: [
          {
            jp: "急[いそ]がない配送[はいそう]日[び]も選[えら]びやすく表示[ひょうじ]する。",
            correct: true,
            feedback: "The passage explicitly identifies this action or condition."
          },
          {
            jp: "最初[さいしょ]の案[あん]を必[かなら]ず最後[さいご]まで続[つづ]けること。",
            feedback: "The author allows revision."
          },
          {
            jp: "関係[かんけい]する人[ひと]の事情[じじょう]を調[しら]べないこと。",
            feedback: "People’s circumstances matter to the decision."
          },
          {
            jp: "数字[すうじ]以外[いがい]の情報[じょうほう]をすべて捨[す]てること。",
            feedback: "The argument requires contextual information."
          }
        ],
        proof: [
          {
            quote: "まとめて届ける日や確実に受け取れる日を"
          }
        ],
        explanation: "The passage explicitly identifies this action or condition."
      },
      {
        key: "q2",
        type: "author",
        prompt: "筆者[ひっしゃ]の考[かんが]えに最[もっと]も合[あ]うものはどれか。",
        options: [
          {
            jp: "数字[すうじ]だけでどんな判断[はんだん]もできる。",
            feedback: "The argument considers more than numerical measures."
          },
          {
            jp: "過去[かこ]の方法[ほうほう]を必[かなら]ず守[まも]り続[つづ]けるべきだ。",
            feedback: "The author accepts appropriate change."
          },
          {
            jp: "人[ひと]の事情[じじょう]を考[かんが]える必要[ひつよう]はない。",
            feedback: "Human circumstances are central."
          },
          {
            jp: "必要[ひつよう]に合[あ]う配送[はいそう]方法[ほうほう]を選[えら]びやすくすべきだ。",
            correct: true,
            feedback: "The conclusion supports this judgement."
          }
        ],
        proof: [
          {
            quote: "必要に応じて選べる仕組み"
          }
        ],
        explanation: "The conclusion supports this judgement."
      }
    ],
    glossary: [
      {
        word: "負担",
        reading: "ふたん",
        meaning: "burden"
      },
      {
        word: "禁じる",
        reading: "きんじる",
        meaning: "to prohibit"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n1-long-20-map",
    level: "N1",
    format: "long",
    title: "Grandmother’s map",
    titleJa: "祖母[そぼ]の地図[ちず]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "祖母[そぼ]が暮[く]らしていた町[まち]を久[ひさ]しぶりに訪[おとず]れた。駅前[えきまえ]には大[おお]きな商業[しょうぎょう]施設[しせつ]が建[た]ち、子[こ]どもの頃[ころ]に通[とお]った細[ほそ]い道[みち]は見[み]つからなかった。スマートフォンの地図[ちず]に祖母[そぼ]の家[いえ]の住所[じゅうしょ]を入[い]れると、目的[もくてき]地[ち]まで10分[ぷん]と表示[ひょうじ]された。迷[まよ]わず着[つ]けることに安心[あんしん]しながらも、私[わたし]は何[なに]か大切[たいせつ]な部分[ぶぶん]を飛[と]ばしてしまうような気[き]がした。かつて祖母[そぼ]は駅[えき]まで迎[むか]えに来[く]ると、最短[さいたん]の道[みち]を選[えら]ばず、商店[しょうてん]の前[まえ]で立[た]ち止[ど]まっては店[みせ]の人[ひと]と話[はな]していた。",
        en: "Returning to the grandmother’s town, the narrator sees redevelopment and uses a phone map, while recalling her slow, sociable walks."
      },
      {
        kind: "paragraph",
        jp: "家[いえ]の整理[せいり]をしていると、古[ふる]い封筒[ふうとう]の裏[うら]に描[えが]かれた地図[ちず]が出[で]てきた。祖母[そぼ]が、初[はじ]めて訪[たず]ねてくる友人[ゆうじん]のために描[えが]いたものらしい。距離[きょり]も方角[ほうがく]も正確[せいかく]ではなかったが、パン屋[や]の角[かく]を曲[ま]がること、雨[あめ]の日[ひ]には坂道[さかみち]が滑[すべ]りやすいこと、大[おお]きな犬[いぬ]のいる家[いえ]を通[とお]り過[す]ぎることが書[か]かれていた。今[いま]ではパン屋[や]もその家[いえ]もなく、道案内[みちあんない]としては役[やく]に立[た]たない。それでも、私[わたし]はその紙[かみ]を捨[す]てることができなかった。",
        en: "An old hand-drawn map records landmarks and practical cautions. The landmarks are gone, yet the narrator cannot discard it."
      },
      {
        kind: "paragraph",
        jp: "翌朝[よくあさ]、封筒[ふうとう]を持[も]って歩[ある]いてみた。パン屋[や]のあった場所[ばしょ]には駐車[ちゅうしゃ]場[じょう]が広[ひろ]がっていた。隣[となり]の店[みせ]で尋[たず]ねると、店主[てんしゅ]はパン屋[や]の主人[しゅじん]が数[すう]年[ねん]前[まえ]に引退[いんたい]したことを教[おし]えてくれた。祖母[そぼ]の名前[なまえ]を出[だ]すと、毎週[まいしゅう]同[おな]じパンを買[か]っていたが、自分[じぶん]で食[た]べる分[ぶん]より人[ひと]に渡[わた]す分[ぶん]のほうが多[おお]かった、と笑[わら]った。私[わたし]は初[はじ]めて、祖母[そぼ]が買[か]い物[もの]に時間[じかん]をかけていた理由[りゆう]を少[すこ]し理解[りかい]した。店[みせ]に行[い]くことは、品物[しなもの]を手[て]に入[い]れるだけの行為[こうい]ではなかったのだ。",
        en: "A shopkeeper explains that the grandmother bought bread for other people. Her shopping trips were also relationships."
      },
      {
        kind: "paragraph",
        jp: "正確[せいかく]な地図[ちず]があれば目的[もくてき]地[ち]には着[つ]ける。しかし、その道[みち]が誰[だれ]にとってどんな意味[いみ]を持[も]っていたかまでは分[わ]からない。祖母[そぼ]の地図[ちず]には、道[みち]の幅[はば]や距離[きょり]の代[か]わりに、人[ひと]との関[かか]わりや相手[あいて]への気遣[きづか]いが残[のこ]されていた。だからといって、古[ふる]い町[まち]の姿[すがた]をそのまま取[と]り戻[もど]すべきだと言[い]いたいのではない。新[あたら]しい施設[しせつ]にも、今[いま]そこで暮[く]らす人[ひと]の生活[せいかつ]がある。変化[へんか]を否定[ひてい]せず、失[うしな]われたものの意味[いみ]を知[し]ることはできるはずだ。",
        en: "Accurate maps omit personal meanings. Understanding what was lost can coexist with accepting the lives of current residents."
      },
      {
        kind: "paragraph",
        jp: "帰[かえ]り道[みち]、私[わたし]は地図[ちず]の案内[あんない]を止[と]め、少[すこ]し遠回[とおまわ]りをした。祖母[そぼ]と同[おな]じ道[みち]を歩[ある]くためではなく、自分[じぶん]にはまだ見[み]えていない町[まち]の一[いち]面[めん]を探[さが]すためだった。封筒[ふうとう]は写真[しゃしん]に撮[と]ったが、原物[げんぶつ]も持[も]ち帰[かえ]った。端[はじ]に残[のこ]るしみや、何[なん]度[ど]も折[お]った跡[あと]を見[み]ていると、それを使[つか]おうとした人[ひと]の時間[じかん]まで想像[そうぞう]できる。役[やく]に立[た]つかどうかだけでは、手元[てもと]に残[のこ]す理由[りゆう]を説明[せつめい]しきれないものがある。祖母[そぼ]の不[ふ]正確[せいかく]な地図[ちず]は、私[わたし]に道順[みちじゅん]以上[いじょう]のことを教[おし]えてくれた。",
        en: "The narrator takes a detour to discover unfamiliar aspects of the town, and keeps the physical map for the human traces it preserves."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "筆者[ひっしゃ]が祖母[そぼ]の地図[ちず]を捨[す]てられないのはなぜか。",
        options: [
          {
            jp: "必要[ひつよう]な情報[じょうほう]が全[まった]く存在[そんざい]しないから。",
            feedback: "The text describes available information."
          },
          {
            jp: "他[た]の人[ひと]と話[はな]すことを禁[きん]じられたから。",
            feedback: "There is no such prohibition."
          },
          {
            jp: "何[なに]も変[か]えることができないから。",
            feedback: "The text discusses choices and changes."
          },
          {
            jp: "祖母[そぼ]の人[ひと]との関[かか]わりが感[かん]じられるから。",
            correct: true,
            feedback: "The map preserves relationships and consideration for visitors."
          }
        ],
        proof: [
          {
            quote: "人との関わりや相手への気遣いが残されていた"
          }
        ],
        explanation: "The map preserves relationships and consideration for visitors."
      },
      {
        key: "q3",
        type: "content",
        prompt: "筆者[ひっしゃ]が帰[かえ]りに遠回[とおまわ]りをした目的[もくてき]は何[なに]か。",
        options: [
          {
            jp: "まだ知[し]らない町[まち]の一[いち]面[めん]を見[み]つけるため。",
            correct: true,
            feedback: "The passage explicitly identifies this action or condition."
          },
          {
            jp: "最初[さいしょ]の案[あん]を必[かなら]ず最後[さいご]まで続[つづ]けること。",
            feedback: "The author allows revision."
          },
          {
            jp: "関係[かんけい]する人[ひと]の事情[じじょう]を調[しら]べないこと。",
            feedback: "People’s circumstances matter to the decision."
          },
          {
            jp: "数字[すうじ]以外[いがい]の情報[じょうほう]をすべて捨[す]てること。",
            feedback: "The argument requires contextual information."
          }
        ],
        proof: [
          {
            quote: "自分にはまだ見えていない町の一面を探すため"
          }
        ],
        explanation: "The passage explicitly identifies this action or condition."
      },
      {
        key: "q2",
        type: "author",
        prompt: "筆者[ひっしゃ]の考[かんが]えに最[もっと]も合[あ]うものはどれか。",
        options: [
          {
            jp: "過去[かこ]の方法[ほうほう]を必[かなら]ず守[まも]り続[つづ]けるべきだ。",
            feedback: "The author accepts appropriate change."
          },
          {
            jp: "人[ひと]の事情[じじょう]を考[かんが]える必要[ひつよう]はない。",
            feedback: "Human circumstances are central."
          },
          {
            jp: "実用[じつよう]性[せい]だけでは物[もの]を残[のこ]す意味[いみ]は判断[はんだん]できない。",
            correct: true,
            feedback: "The conclusion supports this judgement."
          },
          {
            jp: "数字[すうじ]だけでどんな判断[はんだん]もできる。",
            feedback: "The argument considers more than numerical measures."
          }
        ],
        proof: [
          {
            quote: "役に立つかどうかだけでは"
          }
        ],
        explanation: "The conclusion supports this judgement."
      }
    ],
    glossary: [],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n1-thematic-20-uncertainty",
    level: "N1",
    format: "thematic",
    title: "When investigation postpones decisions",
    titleJa: "決[き]めないための検討[けんとう]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "paragraph",
        jp: "新[あたら]しい事業[じぎょう]を始[はじ]める際[さい]、担当[たんとう]者[しゃ]が十分[じゅうぶん]な資料[しりょう]を集[あつ]めるのは当然[とうぜん]である。ところが、検討[けんとう]を重[かさ]ねるほど判断[はんだん]が難[むずか]しくなり、資料[しりょう]の追加[ついか]ばかりが続[つづ]くことがある。情報[じょうほう]が足[た]りないのではなく、何[なに]が分[わ]かれば決[き]められるのかが定[さだ]まっていないのである。この状態[じょうたい]では、どれだけ調[しら]べても新[あたら]しい疑問[ぎもん]が生[う]まれ、調査[ちょうさ]の終[お]わりが見[み]えなくなる。",
        en: "Investigation can continue indefinitely when decision criteria are undefined. More data then generates more questions."
      },
      {
        kind: "paragraph",
        jp: "もちろん、慎重[しんちょう]な検討[けんとう]を省[はぶ]いてよいわけではない。失敗[しっぱい]による影響[えいきょう]が大[おお]きく、元[もと]に戻[もど]すことのできない決定[けってい]には、時間[じかん]をかける必要[ひつよう]がある。一方[いっぽう]、小規模[しょうきぼ]に試[ため]して修正[しゅうせい]できる事柄[ことがら]まで同[おな]じ基準[きじゅん]で扱[あつか]うなら、慎重[しんちょう]さは行動[こうどう]を妨[さまた]げるものになる。必要[ひつよう]なのは、失敗[しっぱい]の可能[かのう]性[せい]を完全[かんぜん]になくしてから動[うご]くという姿勢[しせい]ではなく、どこまでなら失敗[しっぱい]の影響[えいきょう]を限定[げんてい]できるかを考[かんが]えることである。",
        en: "Irreversible high-impact decisions require caution, while reversible experiments can limit the consequences of failure."
      },
      {
        kind: "paragraph",
        jp: "ある店[みせ]では、新[あたら]しい営業[えいぎょう]時間[じかん]を決[き]めるために半年[はんとし]間[かん]調査[ちょうさ]を続[つづ]けたが、客[きゃく]の希望[きぼう]がばらばらで結論[けつろん]が出[で]なかった。そこで、一[いち]か月[げつ]だけ週[しゅう]に二[に]日[にち]、閉店[へいてん]を一[いち]時間[じかん]遅[おく]らせ、来店[らいてん]者[しゃ]数[すう]だけでなく従業[じゅうぎょう]員[いん]の負担[ふたん]も記録[きろく]した。調査[ちょうさ]で遅[おそ]い時間[じかん]を希望[きぼう]した人[ひと]が実際[じっさい]には来[こ]ない場合[ばあい]もあり、予想[よそう]と行動[こうどう]の違[ちが]いが見[み]えてきた。試行[しこう]の後[のち]、毎日[まいにち]延長[えんちょう]する案[あん]は見送[みおく]られたが、特定[とくてい]の曜日[ようび]だけ続[つづ]けることになった。",
        en: "A shop tested extended hours on two days each week, recording visitors and staff workload. Actual visits differed from survey preferences, leading to a limited extension."
      },
      {
        kind: "paragraph",
        jp: "この結果[けっか]は、事前[じぜん]の調査[ちょうさ]が無意味[むいみ]だったことを示[しめ]すものではない。調査[ちょうさ]は試[ため]す曜日[ようび]や時間[じかん]を選[えら]ぶ手[て]がかりになった。ただ、それだけで結論[けつろん]を出[だ]そうとしたところに限界[げんかい]があったのである。試行[しこう]もまた、始[はじ]めればよいというものではない。期間[きかん]、確認[かくにん]する項目[こうもく]、中止[ちゅうし]や変更[へんこう]の条件[じょうけん]を先[さき]に定[さだ]めておかなければ、始[はじ]めたという事実[じじつ]だけが継続[けいぞく]の理由[りゆう]になりかねない。",
        en: "The survey helped design the trial. Trials also need duration, measures and stopping conditions defined in advance."
      },
      {
        kind: "paragraph",
        jp: "不[ふ]確実[かくじつ]さの中[なか]で決[き]めることは、根拠[こんきょ]なく思[おも]い切[き]ることとは異[こと]なる。分[わ]からない点[てん]を明[あき]らかにし、その一部[いちぶ]を確[たし]かめられる行動[こうどう]を選[えら]び、結果[けっか]に応[おう]じて判断[はんだん]を更新[こうしん]することである。最初[さいしょ]の案[あん]を守[まも]り通[とお]すことより、修正[しゅうせい]できる状態[じょうたい]を保[たも]つことに責任[せきにん]を持[も]つべき場合[ばあい]もある。資料[しりょう]の量[りょう]が増[ふ]えたことを仕事[しごと]の進展[しんてん]と取[と]り違[ちが]えず、次[つぎ]の判断[はんだん]に何[なに]が必要[ひつよう]かを問[と]い直[なお]す。その問[と]いが、検討[けんとう]を終[お]わりのない準備[じゅんび]から学[まな]びの過程[かてい]へと変[か]えるのだ。",
        en: "Responsible decisions under uncertainty involve testing specific unknowns and updating decisions, while preserving the ability to revise them."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "reason",
        prompt: "調査[ちょうさ]が終[お]わらなくなる原因[げんいん]として述[の]べられているのは何[なに]か。",
        options: [
          {
            jp: "他[た]の人[ひと]と話[はな]すことを禁[きん]じられたから。",
            feedback: "There is no such prohibition."
          },
          {
            jp: "何[なに]も変[か]えることができないから。",
            feedback: "The text discusses choices and changes."
          },
          {
            jp: "判断[はんだん]に必要[ひつよう]な条件[じょうけん]が定[さだ]まっていないから。",
            correct: true,
            feedback: "The required basis for a decision was never defined."
          },
          {
            jp: "必要[ひつよう]な情報[じょうほう]が全[まった]く存在[そんざい]しないから。",
            feedback: "The text describes available information."
          }
        ],
        proof: [
          {
            quote: "何が分かれば決められるのかが定まっていない"
          }
        ],
        explanation: "The required basis for a decision was never defined."
      },
      {
        key: "q3",
        type: "content",
        prompt: "試行[しこう]を始[はじ]める前[まえ]に決[き]めるべきことは何[なに]か。",
        options: [
          {
            jp: "期間[きかん]や確認[かくにん]項目[こうもく]、変更[へんこう]する条件[じょうけん]。",
            correct: true,
            feedback: "The passage explicitly identifies this action or condition."
          },
          {
            jp: "最初[さいしょ]の案[あん]を必[かなら]ず最後[さいご]まで続[つづ]けること。",
            feedback: "The author allows revision."
          },
          {
            jp: "関係[かんけい]する人[ひと]の事情[じじょう]を調[しら]べないこと。",
            feedback: "People’s circumstances matter to the decision."
          },
          {
            jp: "数字[すうじ]以外[いがい]の情報[じょうほう]をすべて捨[す]てること。",
            feedback: "The argument requires contextual information."
          }
        ],
        proof: [
          {
            quote: "期間、確認する項目、中止や変更の条件"
          }
        ],
        explanation: "The passage explicitly identifies this action or condition."
      },
      {
        key: "q2",
        type: "author",
        prompt: "筆者[ひっしゃ]の考[かんが]えに最[もっと]も合[あ]うものはどれか。",
        options: [
          {
            jp: "人[ひと]の事情[じじょう]を考[かんが]える必要[ひつよう]はない。",
            feedback: "Human circumstances are central."
          },
          {
            jp: "影響[えいきょう]を限定[げんてい]した試行[しこう]で判断[はんだん]を更新[こうしん]すべきだ。",
            correct: true,
            feedback: "The conclusion supports this judgement."
          },
          {
            jp: "数字[すうじ]だけでどんな判断[はんだん]もできる。",
            feedback: "The argument considers more than numerical measures."
          },
          {
            jp: "過去[かこ]の方法[ほうほう]を必[かなら]ず守[まも]り続[つづ]けるべきだ。",
            feedback: "The author accepts appropriate change."
          }
        ],
        proof: [
          {
            quote: "結果に応じて判断を更新する"
          }
        ],
        explanation: "The conclusion supports this judgement."
      }
    ],
    glossary: [],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n5-info-20-access",
    level: "N5",
    format: "info",
    title: "Visitor information",
    titleJa: "利用[りよう]の案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "table",
        columns: [
          {
            jp: "日[ひ]",
            en: "Day"
          },
          {
            jp: "時間[じかん]",
            en: "Hours"
          }
        ],
        rows: [
          [
            {
              jp: "月曜日[げつようび]〜金曜日[きんようび]",
              en: "Weekdays"
            },
            {
              jp: "9:00〜19:00",
              en: "9:00〜19:00"
            }
          ],
          [
            {
              jp: "土曜日[どようび]",
              en: "Saturday"
            },
            {
              jp: "10:00〜17:00",
              en: "10:00〜17:00"
            }
          ],
          [
            {
              jp: "日曜日[にちようび]",
              en: "Sunday"
            },
            {
              jp: "休[やす]み",
              en: "Closed"
            }
          ]
        ]
      },
      {
        kind: "paragraph",
        jp: "本[ほん]を　よむ　へやは　月曜日[げつようび]から　土曜日[どようび]まで　あいて　います。日曜日[にちようび]は　休[やす]みです。月曜日[げつようび]から　金曜日[きんようび]は　あさ　9時[じ]から　よる　7時[じ]まで、土曜日[どようび]は　あさ　10時[じ]から　夕方[ゆうがた]　5時[じ]までです。本[ほん]は　一[いち]人[にん]　3さつまで　かりる　ことが　できます。かりた　本[ほん]は　2しゅうかんで　かえして　ください。本[ほん]を　かりる　ときは　カードを　見[み]せて　ください。カードは　へやの　入口[いりぐち]で　作[つく]ります。お金[かね]は　いりません。へやが　しまって　いる　ときは、入口[いりぐち]の　右[みぎ]の　はこに　本[ほん]を　入[い]れて　ください。はこの　中[なか]に　カードを　入[い]れないで　ください。",
        en: "The reading room is open Monday through Saturday and closed on Sunday. Weekday hours are nine in the morning to seven in the evening. Saturday hours are ten in the morning to five in the afternoon. Each person may borrow up to three books. Return them within two weeks. Show your card when borrowing books. Cards are issued at the entrance and are free. When the room is closed, put books in the box to the right of the entrance. Do not put your card in the box."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "condition",
        prompt: "土曜日[どようび]の　よる　6時[じ]に　本[ほん]を　かえしたいです。どうしますか。",
        options: [
          {
            jp: "日曜日[にちようび]に　受付[うけつけ]に　行[い]きます。",
            feedback: "The room is closed on Sunday."
          },
          {
            jp: "入口[いりぐち]の　右[みぎ]の　はこに　入[い]れます。",
            correct: true,
            feedback: "At six on Saturday the room is closed, so the return box is used."
          },
          {
            jp: "受付[うけつけ]の　人[ひと]に　わたします。",
            feedback: "The room closes at five on Saturday."
          },
          {
            jp: "カードも　本[ほん]と　いっしょに　入[い]れます。",
            feedback: "The notice says to keep the card out of the box."
          }
        ],
        proof: [
          {
            quote: "入口の　右の　はこに　本を　入れて　ください"
          }
        ],
        explanation: "At six on Saturday the room is closed, so the return box is used."
      }
    ],
    glossary: [
      {
        word: "一人",
        reading: "ひとり",
        meaning: "one person"
      },
      {
        word: "こと",
        reading: "こと",
        meaning: "fact or action expressed as a noun"
      },
      {
        word: "受付",
        reading: "うけつけ",
        meaning: "reception desk"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n4-info-20-access",
    level: "N4",
    format: "info",
    title: "Visitor information",
    titleJa: "利用[りよう]の案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "table",
        columns: [
          {
            jp: "日[ひ]",
            en: "Day"
          },
          {
            jp: "時間[じかん]",
            en: "Hours"
          }
        ],
        rows: [
          [
            {
              jp: "月曜日[げつようび]〜金曜日[きんようび]",
              en: "Weekdays"
            },
            {
              jp: "9:00〜19:00",
              en: "9:00〜19:00"
            }
          ],
          [
            {
              jp: "土曜日[どようび]",
              en: "Saturday"
            },
            {
              jp: "10:00〜17:00",
              en: "10:00〜17:00"
            }
          ],
          [
            {
              jp: "日曜日[にちようび]・祝日[しゅくじつ]",
              en: "Sundays and holidays"
            },
            {
              jp: "休[やす]み",
              en: "Closed"
            }
          ]
        ]
      },
      {
        kind: "paragraph",
        jp: "市[し]の図書[としょ]室[しつ]では、初[はじ]めて使[つか]う人[ひと]にカードを作[つく]っています。住所[じゅうしょ]が分[わ]かる物[もの]を持[も]って、受付[うけつけ]に来[き]てください。カードは無料[むりょう]です。本[ほん]は一[いち]人[にん]五[ご]冊[さつ]まで、二[に]週間[しゅうかん]借[か]りられます。雑誌[ざっし]は新[あたら]しい物[もの]以外[いがい]、二[に]冊[さつ]まで借[か]りられます。本[ほん]と雑誌[ざっし]を合[あ]わせて五[ご]冊[さつ]までです。月曜日[げつようび]から金曜日[きんようび]は九[きゅう]時[じ]から十[じゅう]九[きゅう]時[じ]、土曜日[どようび]は十[じゅう]時[じ]から十[じゅう]七[なな]時[じ]まで開[ひら]いています。日曜日[にちようび]と祝日[しゅくじつ]は休[やす]みです。閉[し]まっている間[ま]、本[ほん]は入口[いりぐち]の箱[はこ]に返[かえ]せますが、雑誌[ざっし]は傷[いた]みやすいので受付[うけつけ]に返[かえ]してください。借[か]りたい本[ほん]が見[み]つからないときは、受付[うけつけ]で聞[き]いてください。他[た]の人[ひと]が借[か]りている本[ほん]は予約[よやく]できます。本[ほん]が戻[もど]ったら電話[でんわ]で知[し]らせます。連絡[れんらく]を受[う]けてから一[いち]週間[しゅうかん]以内[いない]に取[と]りに来[き]てください。遅[おく]れる場合[ばあい]は、必[かなら]ず電話[でんわ]してください。館内[かんない]では食事[しょくじ]ができません。飲[の]み物[もの]は、ふたのある容器[ようき]に入[い]れた物[もの]だけ持[も]ち込[こ]めます。",
        en: "The city reading room issues cards for new users. Bring proof of address to reception. Cards are free. Each person may borrow up to five books for two weeks. Up to two magazines, excluding the latest issues, may be borrowed. Books and magazines together are limited to five items. Hours are nine to nineteen on weekdays and ten to seventeen on Saturday. It is closed on Sundays and holidays. Books may be returned to the entrance box while closed, but magazines must be returned at reception because they are easily damaged. Ask at reception if you cannot find a book. Books on loan may be reserved. You will be called when a book returns. Collect it within a week of the call. Be sure to telephone if you will be late. Eating is prohibited inside. Only drinks in containers with lids may be brought in."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "condition",
        prompt: "土曜日[どようび]の十[じゅう]八[はち]時[じ]に雑誌[ざっし]を返[かえ]しに来[き]た人[ひと]は、どうすればよいか。",
        options: [
          {
            jp: "次[つぎ]に開[ひら]いている日[ひ]に受付[うけつけ]で返[かえ]す。",
            correct: true,
            feedback: "Reception is closed after five on Saturday and magazines cannot use the box."
          },
          {
            jp: "入口[いりぐち]の箱[はこ]に入[い]れる。",
            feedback: "Magazines must be returned at reception."
          },
          {
            jp: "日曜日[にちようび]の九[きゅう]時[じ]に来[く]る。",
            feedback: "Sunday is closed."
          },
          {
            jp: "本[ほん]と一緒[いっしょ]なら箱[はこ]に入[い]れる。",
            feedback: "Combining items does not remove the magazine restriction."
          }
        ],
        proof: [
          {
            quote: "雑誌は傷みやすいので受付に返してください"
          },
          {
            quote: "住所が分かる物を持って、受付に来てください"
          }
        ],
        explanation: "Reception is closed after five on Saturday and magazines cannot use the box."
      }
    ],
    glossary: [
      {
        word: "図書",
        reading: "としょ",
        meaning: "books"
      },
      {
        word: "無料",
        reading: "むりょう",
        meaning: "free of charge"
      },
      {
        word: "一人",
        reading: "ひとり",
        meaning: "one person"
      },
      {
        word: "合わせる",
        reading: "あわせる",
        meaning: "to combine"
      },
      {
        word: "祝日",
        reading: "しゅくじつ",
        meaning: "public holiday"
      },
      {
        word: "間",
        reading: "あいだ",
        meaning: "during; interval"
      },
      {
        word: "他",
        reading: "ほか",
        meaning: "other"
      },
      {
        word: "ふた",
        reading: "ふた",
        meaning: "lid"
      },
      {
        word: "容器",
        reading: "ようき",
        meaning: "container"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n3-info-20-access",
    level: "N3",
    format: "info",
    title: "Visitor information",
    titleJa: "利用[りよう]の案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "table",
        columns: [
          {
            jp: "日[ひ]",
            en: "Day"
          },
          {
            jp: "時間[じかん]",
            en: "Hours"
          }
        ],
        rows: [
          [
            {
              jp: "月曜日[げつようび]〜金曜日[きんようび]",
              en: "Weekdays"
            },
            {
              jp: "9:00〜20:00",
              en: "9:00〜20:00"
            }
          ],
          [
            {
              jp: "土曜日[どようび]",
              en: "Saturday"
            },
            {
              jp: "10:00〜18:00",
              en: "10:00〜18:00"
            }
          ],
          [
            {
              jp: "日曜日[にちようび]・祝日[しゅくじつ]",
              en: "Sundays and holidays"
            },
            {
              jp: "休[やす]み",
              en: "Closed"
            }
          ]
        ]
      },
      {
        kind: "paragraph",
        jp: "市民[しみん]学習[がくしゅう]室[しつ]の利用[りよう]案内[あんない]。利用[りよう]できるのは高校生[こうこうせい]以上[いじょう]です。市内[しない]に住[す]んでいない方[ほう]も利用[りよう]できますが、初回[しょかい]は住所[じゅうしょ]と名前[なまえ]が確認[かくにん]できる書類[しょるい]を受付[うけつけ]に提示[ていじ]してください。利用[りよう]料[りょう]は無料[むりょう]です。開[ひらき]室[しつ]時間[じかん]は平日[へいじつ]の九[きゅう]時[じ]から二[に]十[じゅう]時[じ]、土曜日[どようび]の十[じゅう]時[じ]から十[じゅう]八[はち]時[じ]です。日曜日[にちようび]と祝日[しゅくじつ]は休[きゅう]室[しつ]します。個人[こじん]用[よう]の席[せき]は予約[よやく]できません。受付[うけつけ]で番号[ばんごう]札[さつ]を受[う]け取[と]り、退室[たいしつ]時[じ]に返[かえ]してください。混雑[こんざつ]時[じ]は一[いち]回[かい]二[に]時間[じかん]までの利用[りよう]となります。グループ室[しつ]は三[さん]人[にん]から六[ろく]人[にん]で利用[りよう]でき、前日[ぜんじつ]までの予約[よやく]が必要[ひつよう]です。予約[よやく]は電話[でんわ]か受付[うけつけ]で受[う]け付[つ]けます。利用[りよう]時間[じかん]は一[いち]組[くみ]につき一[いち]日[にち]二[に]時間[じかん]までです。開始[かいし]時刻[じこく]を十[じゅう]五[ご]分[ふん]過[す]ぎても全員[ぜんいん]が来[こ]ない場合[ばあい]は、予約[よやく]を取[と]り消[け]します。ただし、代表[だいひょう]者[しゃ]から事前[じぜん]に連絡[れんらく]があれば、開始[かいし]時刻[じこく]を変更[へんこう]できる場合[ばあい]があります。延長[えんちょう]によって終了[しゅうりょう]時刻[じこく]が閉室[しつ]時間[じかん]を超[こ]えることはできません。館内[かんない]の資料[しりょう]は自由[じゆう]に読[よ]めますが、外[そと]に持[も]ち出[だ]すことはできません。コピーは一[いち]枚[まい]十[じゅう]円[えん]で、受付[うけつけ]に申[もう]し込[こ]んでください。飲食[いんしょく]は一[いち]階[かい]の休憩[きゅうけい]コーナーでお願[ねが]いします。席[せき]を長時間[ちょうじかん]離[はな]れるときは荷物[にもつ]を持[も]ち、番号[ばんごう]札[さつ]を返[かえ]してください。忘[わす]れ物[もの]は受付[うけつけ]で一[いち]か月[げつ]保管[ほかん]した後[のち]、処分[しょぶん]します。",
        en: "City Study Room guide. Users must be high-school age or older. Nonresidents may also use it, but on the first visit must show a document confirming name and address. Use is free. Weekday hours are nine to twenty, and Saturday hours are ten to eighteen. It is closed on Sundays and public holidays. Individual seats cannot be reserved. Collect a numbered token at reception and return it when leaving. During busy periods visits are limited to two hours. Groups of three to six may use the group room with a reservation made by the previous day, by telephone or at reception. Each group may use it for two hours per day. If everyone has not arrived fifteen minutes after the start time, the reservation is cancelled. However, a representative who contacts the facility beforehand may be able to change the start time. Extensions cannot go beyond closing time. Materials may be read freely but cannot leave the building. Copies cost ten yen per page and are requested at reception. Eat and drink in the first-floor rest area. Take your belongings and return your token when leaving your seat for an extended time. Lost property is stored at reception for one month, then disposed of."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "condition",
        prompt: "大学生[だいがくせい]四[よん]人[にん]が土曜日[どようび]にグループ室[しつ]を使[つか]いたい。案内[あんない]に合[あ]う方法[ほうほう]はどれか。",
        options: [
          {
            jp: "土曜日[どようび]に番号[ばんごう]札[さつ]だけ受[う]け取[と]る。",
            feedback: "Group rooms require an advance reservation."
          },
          {
            jp: "一[いち]人[にん]で四[よん]人[にん]分[ぶん]の席[せき]を予約[よやく]する。",
            feedback: "Individual seats cannot be reserved."
          },
          {
            jp: "十[じゅう]八[はち]時[じ]から二[に]時間[じかん]予約[よやく]する。",
            feedback: "The facility closes at eighteen on Saturday."
          },
          {
            jp: "金曜日[きんようび]までに電話[でんわ]で予約[よやく]する。",
            correct: true,
            feedback: "Four people qualify for a group room, and telephone booking by the previous day is allowed."
          }
        ],
        proof: [
          {
            quote: "前日までの予約が必要です"
          },
          {
            quote: "利用できるのは高校生以上です"
          }
        ],
        explanation: "Four people qualify for a group room, and telephone booking by the previous day is allowed."
      }
    ],
    glossary: [
      {
        word: "提示",
        reading: "ていじ",
        meaning: "presentation of a document"
      },
      {
        word: "平日",
        reading: "へいじつ",
        meaning: "weekday"
      },
      {
        word: "祝日",
        reading: "しゅくじつ",
        meaning: "public holiday"
      },
      {
        word: "受け付ける",
        reading: "うけつける",
        meaning: "to accept an application"
      },
      {
        word: "取り消す",
        reading: "とりけす",
        meaning: "to cancel"
      },
      {
        word: "ただし",
        reading: "ただし",
        meaning: "however; subject to the following condition"
      },
      {
        word: "延長",
        reading: "えんちょう",
        meaning: "extension"
      },
      {
        word: "終了",
        reading: "しゅうりょう",
        meaning: "end"
      },
      {
        word: "超える",
        reading: "こえる",
        meaning: "to exceed"
      },
      {
        word: "資料",
        reading: "しりょう",
        meaning: "materials; documents"
      },
      {
        word: "保管",
        reading: "ほかん",
        meaning: "keeping in storage"
      },
      {
        word: "処分",
        reading: "しょぶん",
        meaning: "disposal"
      },
      {
        word: "一人",
        reading: "ひとり",
        meaning: "one person"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n2-info-20-access",
    level: "N2",
    format: "info",
    title: "Visitor information",
    titleJa: "利用[りよう]の案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "table",
        columns: [
          {
            jp: "種類[しゅるい]",
            en: "Type"
          },
          {
            jp: "人数[にんずう]",
            en: "Capacity"
          }
        ],
        rows: [
          [
            {
              jp: "Ａ室[しつ]",
              en: "Room A"
            },
            {
              jp: "12",
              en: "12"
            }
          ],
          [
            {
              jp: "Ｂ室[しつ]",
              en: "Room B"
            },
            {
              jp: "30",
              en: "30"
            }
          ]
        ]
      },
      {
        kind: "paragraph",
        jp: "市民[しみん]活動[かつどう]センター会議[かいぎ]室[しつ]の予約[よやく]案内[あんない]。利用[りよう]対象[たいしょう]は、市内[しない]で文化[ぶんか]活動[かつどう]またはボランティア活動[かつどう]を行[おこな]う団体[だんたい]です。販売[はんばい]を主[おも]な目的[もくてき]とする催[もよお]しには利用[りよう]できません。会議[かいぎ]室[しつ]Ａは定員[ていいん]十[じゅう]二[に]人[にん]、Ｂは定員[ていいん]三[さん]十[じゅう]人[にん]です。料金[りょうきん]は一[いち]時間[じかん]につきＡが五[ご]百[ひゃく]円[えん]、Ｂが千[せん]円[えん]です。市[し]に登録[とうろく]されたボランティア団体[だんたい]は室[しつ]料[りょう]が半額[はんがく]になりますが、備品[びひん]の料金[りょうきん]は割引[わりびき]の対象[たいしょう]外[がい]です。プロジェクターは一[いち]回[かい]千[せん]円[えん]で貸[か]し出[だ]します。利用[りよう]可能[かのう]な時間[じかん]は九[きゅう]時[じ]から二[に]十[じゅう]一[いち]時[じ]までです。準備[じゅんび]と片付[かたづ]けも予約[よやく]時間[じかん]に含[ふく]めてください。利用[りよう]当日[とうじつ]の延長[えんちょう]は、次[つぎ]の予約[よやく]がない場合[ばあい]に限[かぎ]り、一[いち]時間[じかん]単位[たんい]で受[う]け付[つ]けます。予約[よやく]は利用[りよう]日[び]の二[に]か月[げつ]前[まえ]から前日[ぜんじつ]まで、窓口[まどぐち]またはインターネットで申[もう]し込[こ]めます。電話[でんわ]では空[あ]き状況[じょうきょう]の確認[かくにん]のみ可能[かのう]です。初[はじ]めて申[もう]し込[こ]む団体[だんたい]は、活動[かつどう]内容[ないよう]を示[しめ]す書類[しょるい]を窓口[まどぐち]に提出[ていしゅつ]する必要[ひつよう]があります。料金[りょうきん]は予約[よやく]成立[せいりつ]後[ご]七[なな]日[にち]以内[いない]に支払[しはら]ってください。ただし、利用[りよう]日[び]まで七[なな]日[にち]ない場合[ばあい]は、前日[ぜんじつ]までに支払[しはら]いを済[す]ませてください。取[と]り消[け]しは利用[りよう]日[び]の三[さん]日[にち]前[まえ]まで無料[むりょう]です。それ以降[いこう]は室[しつ]料[りょう]の全額[ぜんがく]がかかりますが、使用[しよう]していない備品[びひん]の料金[りょうきん]は返金[へんきん]します。施設[しせつ]の都合[つごう]で利用[りよう]できなくなった場合[ばあい]は、室[しつ]料[りょう]と備品[びひん]料金[りょうきん]を全額[ぜんがく]返金[へんきん]します。終了[しゅうりょう]後[ご]は机[つくえ]を元[もと]の位置[いち]に戻[もど]し、ごみを持[も]ち帰[かえ]ってください。飲食[いんしょく]を伴[ともな]う活動[かつどう]は、予約[よやく]時[じ]に内容[ないよう]を届[とど]け出[で]て承認[しょうにん]を受[う]けてください。",
        en: "City Activity Centre meeting room reservations. Eligible groups conduct cultural or volunteer activities in the city. Events primarily intended for sales are ineligible. Room A holds twelve people and B holds thirty. Hourly fees are five hundred yen for A and one thousand yen for B. City-registered volunteer groups pay half the room fee, but equipment fees are not discounted. A projector costs one thousand yen per use. Opening hours are nine to twenty-one. Include preparation and cleanup in your booking. Same-day extensions are available in hourly units only if there is no following reservation. Book at the counter or online from two months before use until the previous day. Telephone enquiries are limited to availability. First-time groups must submit an account of their activities at the counter. Pay within seven days of booking, or by the previous day if fewer than seven days remain before use. Cancellation is free until three days before use. Later cancellation incurs the full room fee, but unused equipment fees are refunded. If the facility prevents use, all room and equipment fees are refunded. Restore desks and take rubbish away afterward. Activities involving food or drink require disclosure and approval when booking."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "condition",
        prompt: "登録[とうろく]されたボランティア団体[だんたい]が二[に]十[じゅう]人[にん]でＢ室[しつ]を三[さん]時間[じかん]使[つか]い、プロジェクターも借[か]りる。合計[ごうけい]はいくらか。",
        options: [
          {
            jp: "千[せん]五[ご]百[ひゃく]円[えん]。",
            feedback: "This omits the projector fee."
          },
          {
            jp: "四[よん]千[せん]円[えん]。",
            feedback: "This omits the room discount."
          },
          {
            jp: "二[に]千[せん]五[ご]百[ひゃく]円[えん]。",
            correct: true,
            feedback: "The room costs 1,000 × 3 ÷ 2 = 1,500 yen, plus a 1,000-yen projector."
          },
          {
            jp: "二[に]千[せん]円[えん]。",
            feedback: "This wrongly halves the projector fee too."
          }
        ],
        proof: [
          {
            quote: "備品の料金は割引の対象外です"
          },
          {
            quote: "利用対象は、市内で文化活動またはボランティア活動を行う団体です"
          }
        ],
        explanation: "The room costs 1,000 × 3 ÷ 2 = 1,500 yen, plus a 1,000-yen projector."
      }
    ],
    glossary: [
      {
        word: "二人",
        reading: "ふたり",
        meaning: "two people"
      },
      {
        word: "室",
        reading: "しつ",
        meaning: "room"
      },
      {
        word: "片付け",
        reading: "かたづけ",
        meaning: "tidying up"
      },
      {
        word: "受け付ける",
        reading: "うけつける",
        meaning: "to accept an application"
      },
      {
        word: "施設",
        reading: "しせつ",
        meaning: "facility"
      },
      {
        word: "伴う",
        reading: "ともなう",
        meaning: "to accompany"
      }
    ],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  },
  {
    slug: "n1-info-20-access",
    level: "N1",
    format: "info",
    title: "Visitor information",
    titleJa: "利用[りよう]の案内[あんない]",
    purpose: "Read the complete text and justify each choice using its evidence.",
    genre: "explanation",
    segments: [
      {
        kind: "table",
        columns: [
          {
            jp: "種類[しゅるい]",
            en: "Type"
          },
          {
            jp: "一[いち]日[にち]あたりの料金[りょうきん]（円[えん]）",
            en: "Daily fee (yen)"
          }
        ],
        rows: [
          [
            {
              jp: "利用[りよう]料[りょう]",
              en: "Use fee"
            },
            {
              jp: "8,000",
              en: "8,000"
            }
          ],
          [
            {
              jp: "機材[きざい]使用[しよう]料[りょう]",
              en: "Equipment fee"
            },
            {
              jp: "2,000",
              en: "2,000"
            }
          ]
        ]
      },
      {
        kind: "paragraph",
        jp: "研究[けんきゅう]交流[こうりゅう]施設[しせつ]の短期[たんき]利用[りよう]募集[ぼしゅう]。対象[たいしょう]は、国内[こくない]の大学[だいがく]または研究[けんきゅう]機関[きかん]に所属[しょぞく]し、共同[きょうどう]研究[けんきゅう]の打[う]ち合[あ]わせを行[おこな]う研究[けんきゅう]者[しゃ]です。個人[こじん]の執筆[しっぴつ]作業[さぎょう]のみを目的[もくてき]とする利用[りよう]、営利[えいり]商品[しょうひん]の販売[はんばい]を伴[ともな]う催[もよお]しは対象[たいしょう]外[がい]です。申請[しんせい]は代表[だいひょう]者[しゃ]一[いち]名[めい]が行[おこな]い、参加[さんか]者[しゃ]全員[ぜんいん]の所属[しょぞく]と研究[けんきゅう]計画[けいかく]の概要[がいよう]を添付[てんぷ]してください。申請[しんせい]期間[きかん]は利用[りよう]希[まれ]望月[もちづき]の三[さん]か月[げつ]前[まえ]の一[いち]日[にち]から末日[まつじつ]までです。期間[きかん]内[ない]の申請[しんせい]をまとめて審査[しんさ]するため、先着[せんちゃく]順[じゅん]ではありません。同[どう]一[いち]団体[だんたい]が同[おな]じ月[つき]に利用[りよう]できるのは合計[ごうけい]三[さん]日[にち]までです。連続[れんぞく]していなくても日数[にっすう]を合算[がっさん]します。採否[さいひ]は翌月[よくげつ]十[じゅう]五[ご]日[にち]までにメールで通知[つうち]します。採択[さいたく]後[ご]に参加[さんか]者[しゃ]を変更[へんこう]する場合[ばあい]は、利用[りよう]日[び]の七[なな]日[にち]前[まえ]までに届[とど]け出[で]てください。代表[だいひょう]者[しゃ]と研究[けんきゅう]課題[かだい]の変更[へんこう]は認[みと]められません。利用[りよう]料[りょう]は一[いち]日[にち]八[はち]千[せん]円[えん]です。学生[がくせい]が代表[だいひょう]者[しゃ]の場合[ばあい]は半額[はんがく]ですが、参加[さんか]者[しゃ]に学生[がくせい]が含[ふく]まれるだけでは減額[げんがく]されません。機材[きざい]使用[しよう]料[りょう]は一[いち]日[にち]二[に]千[せん]円[えん]で、減額[げんがく]対象[たいしょう]外[がい]です。料金[りょうきん]は利用[りよう]日[び]の十[じゅう]日[にち]前[まえ]までに支払[しはら]ってください。取[と]り消[け]しが利用[りよう]日[び]の七[なな]日[にち]前[まえ]までに受理[じゅり]された場合[ばあい]は全額[ぜんがく]返金[へんきん]します。それ以降[いこう]の取[と]り消[け]しには利用[りよう]料[りょう]の半額[はんがく]を返金[へんきん]しますが、機材[きざい]使用[しよう]料[りょう]は全額[ぜんがく]返金[へんきん]します。悪天候[あくてんこう]等[とう]による施設[しせつ]側[がわ]の閉鎖[へいさ]時[じ]は、時期[じき]にかかわらず全額[ぜんがく]返金[へんきん]します。審査[しんさ]に必要[ひつよう]な書類[しょるい]が欠[か]けている場合[ばあい]、補正[ほせい]を求[もと]めることがあります。指定[してい]期限[きげん]までに補正[ほせい]がなければ審査[しんさ]の対象[たいしょう]となりません。利用[りよう]後[ご]一[いち]か月[げつ]以内[いない]に、参加[さんか]人数[にんずう]と活動[かつどう]内容[ないよう]を簡潔[かんけつ]に記[しる]した報告[ほうこく]書[しょ]を提出[ていしゅつ]してください。",
        en: "Applications for short-term use of the Research Exchange Facility. Eligible applicants are researchers affiliated with domestic universities or research institutions holding joint-research discussions. Individual writing alone and events involving commercial product sales are excluded. One representative applies, attaching every participant's affiliation and an outline of the research plan. Applications are accepted from the first to the last day of the month three months before the desired month of use. All applications are reviewed together, rather than first come, first served. Each group may use the facility for a total of three days per month, including nonconsecutive days. Decisions are emailed by the fifteenth of the following month. After acceptance, participant changes must be reported at least seven days before use. The representative and research topic cannot change. The daily fee is eight thousand yen, halved if the representative is a student. Merely including students does not qualify. Equipment costs two thousand yen per day with no reduction. Pay at least ten days before use. Cancellations received at least seven days before use receive a full refund. Later cancellations receive half the use fee and all the equipment fee. Closure by the facility, for bad weather or other reasons, results in a full refund regardless of timing. Missing application documents may require correction. Failure to correct by the specified deadline makes the application ineligible for review. Submit a brief report of participant numbers and activities within one month after use."
      }
    ],
    questions: [
      {
        key: "q1",
        type: "condition",
        prompt: "学生[がくせい]が代表[だいひょう]者[しゃ]の団体[だんたい]が二[に]日間[にちかん]、機材[きざい]を使[つか]って利用[りよう]する。支払[しはら]う総額[そうがく]はいくらか。",
        options: [
          {
            jp: "二[に]万[まん]円[えん]。",
            feedback: "This ignores the student representative discount."
          },
          {
            jp: "一[いち]万[まん]二[に]千[せん]円[えん]。",
            correct: true,
            feedback: "Two days cost (8,000 ÷ 2 + 2,000) × 2 = 12,000 yen."
          },
          {
            jp: "一[いち]万[まん]円[えん]。",
            feedback: "This wrongly discounts the equipment fee."
          },
          {
            jp: "八[はち]千[せん]円[えん]。",
            feedback: "This omits the equipment fee."
          }
        ],
        proof: [
          {
            quote: "機材使用料は一日二千円で、減額対象外です"
          },
          {
            quote: "対象は、国内の大学または研究機関に所属し、共同研究の打ち合わせを行う研究者です"
          }
        ],
        explanation: "Two days cost (8,000 ÷ 2 + 2,000) × 2 = 12,000 yen."
      }
    ],
    glossary: [],
    source: {
      kind: "ai-draft",
      author: "OpenAI (AI draft)",
      drafted: "2026-11-23",
      note: "Original independent skills practice; not a published exam question. Awaiting editorial review."
    }
  }
];
