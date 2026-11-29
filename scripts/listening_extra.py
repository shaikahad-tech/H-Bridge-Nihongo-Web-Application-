# -*- coding: utf-8 -*-
"""
Additional JLPT listening exercises (8 per format per level).

Imported by build-listening.py, which passes in its own add/R/L so these share
the same corpus, validator, and output. Every kanji is furigana-annotated and
checked against its level by the build script.
"""


def add_extra(add, R, L):
    # ═══════════════════════════════ N5 ═══════════════════════════════
    # ── N5 課題理解 ──────────────────────────────────────────────────
    add(slug="n5-task-umbrella", jlpt="N5", listeningType="課題理解", minutes=2,
        title="Before Leaving", titleJa="出かける前に",
        summary="A mother tells her child what to take. What will the child take?",
        script=[
          L("母", f"{R('今日','きょう')}は {R('午後','ごご')}から {R('雨','あめ')}よ。{R('傘','かさ')}を {R('持','も')}っていって。", "It'll rain from the afternoon today. Take an umbrella."),
          L("子", f"うん。{R('帽子','ぼうし')}も いる？", "Okay. Do I need a hat too?"),
          L("母", f"{R('帽子','ぼうし')}は いらない。{R('傘','かさ')}だけで いいよ。", "You don't need a hat. Just the umbrella is fine."),
        ],
        questions=[
          {"prompt":"What will the child take?","choices":["A hat","An umbrella","A hat and an umbrella","Nothing"],
           "answerIndex":1,"explain":"帽子はいらない。傘だけ持っていく。"},
        ])

    add(slug="n5-task-cleaning", jlpt="N5", listeningType="課題理解", minutes=2,
        title="Cleaning the House", titleJa="家の掃除",
        summary="Two siblings split the cleaning. What will the younger one do?",
        script=[
          L("兄", f"{R('私','わたし')}は {R('台所','だいどころ')}を {R('掃除','そうじ')}するよ。", "I'll clean the kitchen."),
          L("弟", f"じゃあ、ぼくは {R('部屋','へや')}？", "Then, me the room?"),
          L("兄", f"ううん、{R('部屋','へや')}は あとで いい。{R('先','さき')}に {R('窓','まど')}を {R('洗','あら')}って。", "No, the room can wait. Wash the windows first."),
        ],
        questions=[
          {"prompt":"What will the younger brother do first?","choices":["Clean the kitchen","Clean the room","Wash the windows","Nothing"],
           "answerIndex":2,"explain":"部屋は後で。先に窓を洗う。"},
        ])

    add(slug="n5-task-dinner-shopping", jlpt="N5", listeningType="課題理解", minutes=2,
        title="Shopping for Dinner", titleJa="夕飯の買い物",
        summary="A couple decides what to buy for dinner. What will they buy?",
        script=[
          L("女", f"{R('今夜','こんや')}は {R('魚','さかな')}に する？{R('肉','にく')}に する？", "Fish or meat tonight?"),
          L("男", f"きのう {R('肉','にく')}を {R('食','た')}べたから、{R('魚','さかな')}が いいな。", "We had meat yesterday, so fish is good."),
          L("女", f"じゃあ、{R('魚','さかな')}と {R('野菜','やさい')}を {R('買','か')}おう。", "Then let's buy fish and vegetables."),
        ],
        questions=[
          {"prompt":"What will they buy?","choices":["Meat and vegetables","Fish and vegetables","Only fish","Only meat"],
           "answerIndex":1,"explain":"昨日肉を食べたので、魚と野菜を買う。"},
        ])

    add(slug="n5-task-station-exit", jlpt="N5", listeningType="課題理解", minutes=2,
        title="Which Exit", titleJa="どの出口",
        summary="A friend explains which station exit to use. Which exit?",
        script=[
          L("男", f"{R('駅','えき')}の {R('北口','きたぐち')}で {R('待','ま')}ってる。", "I'll wait at the north exit of the station."),
          L("女", f"{R('北口','きたぐち')}？ {R('南口','みなみぐち')}じゃ ない？", "The north exit? Not the south exit?"),
          L("男", f"うん、{R('北口','きたぐち')}。バスが あるほうだよ。", "Yes, the north exit. The side with the buses."),
        ],
        questions=[
          {"prompt":"Which exit will they meet at?","choices":["The south exit","The north exit","Inside the station","At the bus stop only"],
           "answerIndex":1,"explain":"バスがあるほうの北口。"},
        ])

    add(slug="n5-task-homework-order", jlpt="N5", listeningType="課題理解", minutes=2,
        title="What to Do First", titleJa="先に何をする",
        summary="A student plans the evening. What will the student do first?",
        script=[
          L("女", f"{R('宿題','しゅくだい')}と おふろ、どっちが {R('先','さき')}？", "Homework or a bath — which first?"),
          L("男", f"ごはんの あとで {R('宿題','しゅくだい')}を して、それから おふろ。", "After dinner I'll do homework, then a bath."),
          L("女", f"じゃあ、{R('今','いま')}は ごはんね。", "Then it's dinner now."),
        ],
        questions=[
          {"prompt":"What will they do first?","choices":["Homework","Take a bath","Eat dinner","Go to bed"],
           "answerIndex":2,"explain":"今はごはん。宿題とおふろはその後。"},
        ])

    # ── N5 ポイント理解 ─────────────────────────────────────────────
    add(slug="n5-point-price", jlpt="N5", listeningType="ポイント理解", minutes=2,
        title="How Much", titleJa="いくら",
        summary="Listen for the price of the bag.",
        script=[
          L("女", f"この かばん、いくらですか。", "How much is this bag?"),
          L("店員", f"３０００{R('円','えん')}です。{R('今','いま')}は {R('安','やす')}くて、２０００{R('円','えん')}ですよ。", "3,000 yen. Right now it's cheaper — 2,000 yen."),
        ],
        questions=[
          {"prompt":"How much is the bag now?","choices":["3,000 yen","2,000 yen","1,000 yen","5,000 yen"],
           "answerIndex":1,"explain":"今は安くて2000円。"},
        ])

    add(slug="n5-point-weather", jlpt="N5", listeningType="ポイント理解", minutes=2,
        title="Tomorrow's Weather", titleJa="明日の天気",
        summary="Listen for tomorrow's weather.",
        script=[
          L("男", f"{R('明日','あした')}は {R('晴','は')}れ？", "Will it be sunny tomorrow?"),
          L("女", f"ううん、{R('朝','あさ')}は {R('雨','あめ')}で、{R('午後','ごご')}から {R('晴','は')}れるよ。", "No, it'll rain in the morning and clear up from the afternoon."),
        ],
        questions=[
          {"prompt":"What is the weather tomorrow afternoon?","choices":["Rainy","Sunny","Cloudy","Snowy"],
           "answerIndex":1,"explain":"朝は雨、午後から晴れる。"},
        ])

    add(slug="n5-point-meeting-time", jlpt="N5", listeningType="ポイント理解", minutes=2,
        title="What Time to Meet", titleJa="何時に会う",
        summary="Listen for the new meeting time.",
        script=[
          L("女", f"{R('明日','あした')}、１０{R('時','じ')}に {R('会','あ')}おう。", "Let's meet at 10 tomorrow."),
          L("男", f"ごめん、１０{R('時','じ')}は むり。１１{R('時','じ')}は どう？", "Sorry, 10 won't work. How about 11?"),
          L("女", f"わかった、１１{R('時','じ')}ね。", "Got it, 11 then."),
        ],
        questions=[
          {"prompt":"What time will they meet?","choices":["10:00","11:00","12:00","9:00"],
           "answerIndex":1,"explain":"10時はむりで、11時にした。"},
        ])

    add(slug="n5-point-where-keys", jlpt="N5", listeningType="ポイント理解", minutes=2,
        title="Where Are the Keys", titleJa="かぎはどこ",
        summary="Listen for where the keys are.",
        script=[
          L("男", f"{R('車','くるま')}の かぎ、どこ？", "Where are the car keys?"),
          L("女", f"テーブルの {R('上','うえ')}に あったよ。あ、ちがう、かばんの {R('中','なか')}。", "They were on the table. Oh, no — in the bag."),
        ],
        questions=[
          {"prompt":"Where are the keys?","choices":["On the table","In the bag","In the car","On the chair"],
           "answerIndex":1,"explain":"テーブルではなく、かばんの中。"},
        ])

    add(slug="n5-point-why-late", jlpt="N5", listeningType="ポイント理解", minutes=2,
        title="Why Late", titleJa="どうして遅い",
        summary="Listen for why the man was late.",
        script=[
          L("女", f"どうして {R('遅','おそ')}かったの？", "Why were you late?"),
          L("男", f"バスが {R('来','こ')}なくて…。{R('雨','あめ')}で {R('遅','おく')}れたんだ。", "The bus didn't come… it was late because of the rain."),
        ],
        questions=[
          {"prompt":"Why was the man late?","choices":["An accident","The rain delayed the bus","He woke up late","He lost his way"],
           "answerIndex":1,"explain":"事故ではなく、雨でバスが遅れた。"},
        ])

    # ── N5 発話表現 ─────────────────────────────────────────────────
    add(slug="n5-utter-leave-home", jlpt="N5", listeningType="発話表現", minutes=1,
        title="Leaving Home", titleJa="家を出る",
        summary="You're leaving home in the morning. What do you say?",
        situation=L("ナレーション", f"{R('朝','あさ')}、{R('家','いえ')}を {R('出','で')}ます。{R('何','なん')}と {R('言','い')}いますか。", "You are leaving home in the morning. What do you say?"),
        script=[ L("ナレーション", f"{R('家','いえ')}を {R('出','で')}ます。", "You are leaving home.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["いってきます。","ただいま。","おかえり。"],
           "choiceFurigana":["いってきます。","ただいま。","おかえり。"],
           "choiceGloss":["I'm off.","I'm home.","Welcome back."],
           "answerIndex":0,"explain":"家を出るときは「いってきます」。"},
        ])

    add(slug="n5-utter-shop-leave", jlpt="N5", listeningType="発話表現", minutes=1,
        title="Can't Decide", titleJa="決められない",
        summary="You looked but won't buy. What do you say to the clerk?",
        situation=L("ナレーション", f"{R('店','みせ')}で {R('何','なに')}も {R('買','か')}いません。{R('店','みせ')}の {R('人','ひと')}に {R('何','なん')}と {R('言','い')}いますか。", "You won't buy anything at the shop. What do you say to the clerk?"),
        script=[ L("ナレーション", f"{R('何','なに')}も {R('買','か')}いません。", "You won't buy anything.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["また 来ます。","いただきます。","はじめまして。"],
           "choiceFurigana":[f"また {R('来','き')}ます。","いただきます。","はじめまして。"],
           "choiceGloss":["I'll come again.","(before eating)","Nice to meet you."],
           "answerIndex":0,"explain":"買わずに店を出るとき「また来ます」。"},
        ])

    add(slug="n5-utter-ask-again", jlpt="N5", listeningType="発話表現", minutes=1,
        title="Didn't Hear", titleJa="聞こえなかった",
        summary="You didn't catch what the teacher said. What do you say?",
        situation=L("ナレーション", f"{R('先生','せんせい')}の {R('話','はなし')}が {R('聞','き')}こえませんでした。{R('何','なん')}と {R('言','い')}いますか。", "You couldn't hear the teacher. What do you say?"),
        script=[ L("ナレーション", f"{R('先生','せんせい')}の {R('話','はなし')}が {R('聞','き')}こえませんでした。", "You couldn't hear the teacher.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["もう 一度 おねがいします。","さようなら。","おめでとう。"],
           "choiceFurigana":[f"もう {R('一度','いちど')} おねがいします。","さようなら。","おめでとう。"],
           "choiceGloss":["Once more, please.","Goodbye.","Congratulations."],
           "answerIndex":0,"explain":"聞こえなかったら「もう一度お願いします」。"},
        ])

    add(slug="n5-utter-borrow-pen", jlpt="N5", listeningType="発話表現", minutes=1,
        title="Borrowing a Pen", titleJa="ペンを借りる",
        summary="You want to borrow a friend's pen. What do you say?",
        situation=L("ナレーション", f"{R('友','とも')}だちの ペンを {R('借','か')}りたいです。{R('何','なん')}と {R('言','い')}いますか。", "You want to borrow a friend's pen. What do you say?"),
        script=[ L("ナレーション", f"ペンを {R('借','か')}りたいです。", "You want to borrow a pen.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["ペンを 貸して。","ペンを 返して。","ペンを すてて。"],
           "choiceFurigana":[f"ペンを {R('貸','か')}して。",f"ペンを {R('返','かえ')}して。","ペンを すてて。"],
           "choiceGloss":["Lend me a pen.","Give the pen back.","Throw the pen away."],
           "answerIndex":0,"explain":"借りたいときは「貸して」。"},
        ])

    add(slug="n5-utter-full-food", jlpt="N5", listeningType="発話表現", minutes=1,
        title="Finished Eating", titleJa="食べ終わった",
        summary="You've finished your meal. What do you say?",
        situation=L("ナレーション", f"ごはんを {R('食','た')}べ{R('終','お')}わりました。{R('何','なん')}と {R('言','い')}いますか。", "You've finished eating. What do you say?"),
        script=[ L("ナレーション", f"ごはんを {R('食','た')}べ{R('終','お')}わりました。", "You've finished eating.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["ごちそうさまでした。","いただきます。","おやすみなさい。"],
           "choiceFurigana":["ごちそうさまでした。","いただきます。","おやすみなさい。"],
           "choiceGloss":["Thanks for the meal (after).","(before eating)","Good night."],
           "answerIndex":0,"explain":"食べ終わったら「ごちそうさま」。"},
        ])

    # ── N5 即時応答 ─────────────────────────────────────────────────
    add(slug="n5-quick-weekend", jlpt="N5", listeningType="即時応答", minutes=1,
        title="What Did You Do", titleJa="何をしましたか",
        summary="Someone asks about your weekend. Choose the best response.",
        script=[ L("A", f"{R('日曜日','にちようび')}、{R('何','なに')}を しましたか。", "What did you do on Sunday?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["えいがを 見ました。","はい、そうです。","どこですか。"],
           "choiceFurigana":[f"えいがを {R('見','み')}ました。","はい、そうです。","どこですか。"],
           "choiceGloss":["I watched a movie.","Yes, that's right.","Where is it?"],
           "answerIndex":0,"explain":"「何をしましたか」には行動で答える。"},
        ])

    add(slug="n5-quick-thanks-reply", jlpt="N5", listeningType="即時応答", minutes=1,
        title="Thank You", titleJa="ありがとう",
        summary="Someone thanks you. Choose the best response.",
        script=[ L("A", f"てつだってくれて、ありがとう。", "Thanks for helping me.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["どういたしまして。","いただきます。","はじめまして。"],
           "choiceFurigana":["どういたしまして。","いただきます。","はじめまして。"],
           "choiceGloss":["You're welcome.","(before eating)","Nice to meet you."],
           "answerIndex":0,"explain":"お礼には「どういたしまして」。"},
        ])

    add(slug="n5-quick-invite-tea", jlpt="N5", listeningType="即時応答", minutes=1,
        title="Shall We Go", titleJa="行きませんか",
        summary="A friend invites you out. Choose the best response.",
        script=[ L("A", f"いっしょに お{R('茶','ちゃ')}を {R('飲','の')}みに {R('行','い')}きませんか。", "Shall we go for tea together?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["いいですね、行きましょう。","いいえ、ちがいます。","ここです。"],
           "choiceFurigana":[f"いいですね、{R('行','い')}きましょう。","いいえ、ちがいます。","ここです。"],
           "choiceGloss":["Sounds good, let's go.","No, that's wrong.","It's here."],
           "answerIndex":0,"explain":"さそいには「いいですね、行きましょう」。"},
        ])

    add(slug="n5-quick-where-from", jlpt="N5", listeningType="即時応答", minutes=1,
        title="Where Are You From", titleJa="どこから",
        summary="Someone asks where you're from. Choose the best response.",
        script=[ L("A", f"お{R('国','くに')}は どちらですか。", "Where are you from?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["インドです。","３時です。","５００円です。"],
           "choiceFurigana":["インドです。",f"３{R('時','じ')}です。",f"５００{R('円','えん')}です。"],
           "choiceGloss":["India.","It's 3 o'clock.","It's 500 yen."],
           "answerIndex":0,"explain":"「お国は」には国で答える。"},
        ])

    add(slug="n5-quick-help-offer", jlpt="N5", listeningType="即時応答", minutes=1,
        title="Shall I Help", titleJa="持ちましょうか",
        summary="Someone offers to help. Choose the best response.",
        script=[ L("A", f"{R('荷物','にもつ')}、{R('持','も')}ちましょうか。", "Shall I carry your bag?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ありがとう、おねがいします。","いってきます。","おやすみなさい。"],
           "choiceFurigana":["ありがとう、おねがいします。","いってきます。","おやすみなさい。"],
           "choiceGloss":["Thanks, please do.","I'm off.","Good night."],
           "answerIndex":0,"explain":"申し出を受けるなら「お願いします」。"},
        ])

    # ═══════════════════════════════ N4 ═══════════════════════════════
    # ── N4 課題理解 ──────────────────────────────────────────────────
    add(slug="n4-task-trip-pack", jlpt="N4", listeningType="課題理解", minutes=2,
        title="Packing for a Trip", titleJa="旅行の準備",
        summary="A couple packs for a trip. What will the man bring?",
        script=[
          L("女", f"{R('旅行','りょこう')}の {R('準備','じゅんび')}、できた？カメラは {R('持','も')}った？", "Ready for the trip? Did you bring the camera?"),
          L("男", f"うん。でも {R('傘','かさ')}は いる？", "Yeah. But do we need an umbrella?"),
          L("女", f"{R('天気','てんき')}は いいから いらない。カメラと {R('地図','ちず')}だけで {R('大丈夫','だいじょうぶ')}。", "The weather's good, so no. Just the camera and the map are enough."),
        ],
        questions=[
          {"prompt":"What will the man bring?","choices":["Camera and umbrella","Camera and map","Only the umbrella","Map and umbrella"],
           "answerIndex":1,"explain":"天気がいいので傘はいらない。カメラと地図。"},
        ])

    add(slug="n4-task-party-prep", jlpt="N4", listeningType="課題理解", minutes=2,
        title="Preparing a Party", titleJa="パーティーの用意",
        summary="Two friends split party tasks. What will the woman do?",
        script=[
          L("男", f"{R('飲','の')}み{R('物','もの')}は {R('僕','ぼく')}が {R('買','か')}うよ。", "I'll buy the drinks."),
          L("女", f"じゃあ、{R('私','わたし')}は {R('料理','りょうり')}を {R('作','つく')}る？", "Then shall I make the food?"),
          L("男", f"{R('料理','りょうり')}は {R('母','はは')}が {R('作','つく')}るから、{R('部屋','へや')}の {R('用意','ようい')}を おねがい。", "My mother will cook, so please get the room ready."),
        ],
        questions=[
          {"prompt":"What will the woman do?","choices":["Buy drinks","Cook the food","Prepare the room","Nothing"],
           "answerIndex":2,"explain":"料理は母が作る。彼女は部屋の用意。"},
        ])

    add(slug="n4-task-which-train", jlpt="N4", listeningType="課題理解", minutes=2,
        title="Which Train", titleJa="どの電車",
        summary="A station worker explains. Which train should she take?",
        script=[
          L("女", f"{R('空港','くうこう')}に {R('行','い')}きたいんですが。", "I'd like to go to the airport."),
          L("駅員", f"{R('急行','きゅうこう')}は {R('止','と')}まりません。{R('普通','ふつう')}に {R('乗','の')}ってください。", "The express doesn't stop there. Please take the local."),
          L("女", f"わかりました。{R('普通','ふつう')}ですね。", "I see. The local, then."),
        ],
        questions=[
          {"prompt":"Which train should she take?","choices":["The express","The local","A taxi","A bus"],
           "answerIndex":1,"explain":"急行は止まらないので各駅に乗る。"},
        ])

    add(slug="n4-task-report-fix", jlpt="N4", listeningType="課題理解", minutes=2,
        title="Fixing a Report", titleJa="レポートの直し",
        summary="A teacher gives feedback. What must the student fix?",
        script=[
          L("先生", f"この レポート、{R('内容','ないよう')}は いいですよ。", "This report — the content is good."),
          L("学生", f"ありがとうございます。{R('直','なお')}す ところは ありますか。", "Thank you. Is there anything to fix?"),
          L("先生", f"{R('最後','さいご')}の ところが {R('短','みじか')}いですね。そこを もっと {R('書','か')}いてください。", "The last part is short. Please write more there."),
        ],
        questions=[
          {"prompt":"What must the student fix?","choices":["The whole content","Make the last part longer","The title","Nothing"],
           "answerIndex":1,"explain":"最後が短いので、そこをもっと書く。"},
        ])

    add(slug="n4-task-move-furniture", jlpt="N4", listeningType="課題理解", minutes=2,
        title="Moving Furniture", titleJa="家具を動かす",
        summary="A couple rearranges a room. Where will the table go?",
        script=[
          L("男", f"この テーブル、{R('窓','まど')}の {R('近','ちか')}くに {R('置','お')}こうか。", "Shall we put this table near the window?"),
          L("女", f"{R('窓','まど')}の {R('近','ちか')}くは {R('暑','あつ')}いよ。{R('壁','かべ')}の {R('前','まえ')}が いいんじゃない？", "Near the window gets hot. Isn't in front of the wall better?"),
          L("男", f"そうだね。じゃあ {R('壁','かべ')}の {R('前','まえ')}に {R('置','お')}こう。", "You're right. Let's put it in front of the wall."),
        ],
        questions=[
          {"prompt":"Where will the table go?","choices":["Near the window","In front of the wall","By the door","In the center"],
           "answerIndex":1,"explain":"窓の近くは暑いので、壁の前に置く。"},
        ])

    # ── N4 ポイント理解 ─────────────────────────────────────────────
    add(slug="n4-point-why-absent", jlpt="N4", listeningType="ポイント理解", minutes=2,
        title="Why Absent", titleJa="どうして休んだ",
        summary="Listen for why the man was absent.",
        script=[
          L("女", f"きのう、どうして {R('休','やす')}んだの？", "Why were you absent yesterday?"),
          L("男", f"{R('頭','あたま')}が {R('痛','いた')}くて…。{R('熱','ねつ')}は なかったけど、{R('病院','びょういん')}に {R('行','い')}ったんだ。", "I had a headache… No fever, but I went to the hospital."),
        ],
        questions=[
          {"prompt":"Why was the man absent?","choices":["He had a fever","He had a headache","He overslept","He was busy"],
           "answerIndex":1,"explain":"熱はなく、頭が痛かった。"},
        ])

    add(slug="n4-point-how-much-saved", jlpt="N4", listeningType="ポイント理解", minutes=2,
        title="The Discount", titleJa="割引",
        summary="Listen for the final price after the discount.",
        script=[
          L("客", f"この {R('靴','くつ')}、いくらですか。", "How much are these shoes?"),
          L("店員", f"５０００{R('円','えん')}ですが、{R('今日','きょう')}は {R('半分','はんぶん')}の ねだんです。", "5,000 yen, but today they're half price."),
        ],
        questions=[
          {"prompt":"How much are the shoes today?","choices":["5,000 yen","2,500 yen","1,000 yen","4,000 yen"],
           "answerIndex":1,"explain":"半分の値段なので2500円。"},
        ])

    add(slug="n4-point-meeting-place-change", jlpt="N4", listeningType="ポイント理解", minutes=2,
        title="Change of Place", titleJa="場所の変更",
        summary="Listen for where they will now meet.",
        script=[
          L("男", f"{R('会議','かいぎ')}は ３{R('階','かい')}の {R('部屋','へや')}だったよね。", "The meeting was in the room on the 3rd floor, right?"),
          L("女", f"{R('変','か')}わったの。{R('人','ひと')}が {R('多','おお')}いから、５{R('階','かい')}の {R('広','ひろ')}い {R('部屋','へや')}に なった。", "It changed. There are many people, so it's now the big room on the 5th floor."),
        ],
        questions=[
          {"prompt":"Where is the meeting now?","choices":["3rd floor","5th floor","4th floor","1st floor"],
           "answerIndex":1,"explain":"人が多いので5階の広い部屋に変わった。"},
        ])

    add(slug="n4-point-favorite-season", jlpt="N4", listeningType="ポイント理解", minutes=2,
        title="Favorite Season", titleJa="好きな季節",
        summary="Listen for which season the woman likes best.",
        script=[
          L("男", f"{R('夏','なつ')}と {R('秋','あき')}、どっちが {R('好','す')}き？", "Which do you like, summer or autumn?"),
          L("女", f"{R('夏','なつ')}は {R('暑','あつ')}すぎる。{R('涼','すず')}しい {R('秋','あき')}が いちばん {R('好','す')}き。", "Summer's too hot. I like cool autumn best."),
        ],
        questions=[
          {"prompt":"Which season does she like best?","choices":["Summer","Autumn","Winter","Spring"],
           "answerIndex":1,"explain":"夏は暑すぎる。涼しい秋がいちばん。"},
        ])

    add(slug="n4-point-lost-item", jlpt="N4", listeningType="ポイント理解", minutes=2,
        title="Lost and Found", titleJa="わすれ物",
        summary="Listen for what the man forgot on the train.",
        script=[
          L("男", f"すみません、{R('電車','でんしゃ')}に {R('忘','わす')}れ{R('物','もの')}を しました。", "Excuse me, I left something on the train."),
          L("駅員", f"{R('何','なに')}ですか。かさですか、かばんですか。", "What is it? An umbrella or a bag?"),
          L("男", f"{R('黒','くろ')}い かばんです。{R('中','なか')}に {R('本','ほん')}が {R('入','はい')}っています。", "A black bag. There are books inside."),
        ],
        questions=[
          {"prompt":"What did the man forget?","choices":["An umbrella","A black bag","A book only","A wallet"],
           "answerIndex":1,"explain":"本の入った黒いかばん。"},
        ])

    # ── N4 発話表現 ─────────────────────────────────────────────────
    add(slug="n4-utter-apologize-late", jlpt="N4", listeningType="発話表現", minutes=1,
        title="Arriving Late", titleJa="遅れて着く",
        summary="You arrive late to meet a friend. What do you say?",
        situation=L("ナレーション", f"{R('約束','やくそく')}の {R('時間','じかん')}に {R('遅','おく')}れました。{R('友','とも')}だちに {R('何','なん')}と {R('言','い')}いますか。", "You're late for the appointed time. What do you say to your friend?"),
        script=[ L("ナレーション", f"{R('約束','やくそく')}に {R('遅','おく')}れました。", "You're late for the appointment.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["おまたせして ごめん。","おめでとう。","いってらっしゃい。"],
           "choiceFurigana":["おまたせして ごめん。","おめでとう。","いってらっしゃい。"],
           "choiceGloss":["Sorry to keep you waiting.","Congratulations.","See you (to someone leaving)."],
           "answerIndex":0,"explain":"遅れたら「おまたせしてごめん」。"},
        ])

    add(slug="n4-utter-refuse-politely", jlpt="N4", listeningType="発話表現", minutes=1,
        title="Declining More Food", titleJa="ことわる",
        summary="You're full and offered more food. What do you say?",
        situation=L("ナレーション", f"おなかが いっぱいです。もっと {R('食','た')}べますかと {R('聞','き')}かれました。{R('何','なん')}と {R('言','い')}いますか。", "You're full. You've been asked if you'll eat more. What do you say?"),
        script=[ L("ナレーション", f"おなかが いっぱいです。", "You're full.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["もう けっこうです。","もっと ください。","はじめまして。"],
           "choiceFurigana":["もう けっこうです。","もっと ください。","はじめまして。"],
           "choiceGloss":["I've had enough, thank you.","More, please.","Nice to meet you."],
           "answerIndex":0,"explain":"いっぱいのとき「もうけっこうです」。"},
        ])

    add(slug="n4-utter-ask-permission", jlpt="N4", listeningType="発話表現", minutes=1,
        title="Opening a Window", titleJa="窓を開ける",
        summary="The room is hot; you want to open the window. What do you say?",
        situation=L("ナレーション", f"{R('部屋','へや')}が {R('暑','あつ')}いです。{R('窓','まど')}を {R('開','あ')}けたいです。{R('何','なん')}と {R('言','い')}いますか。", "The room is hot. You want to open the window. What do you say?"),
        script=[ L("ナレーション", f"{R('窓','まど')}を {R('開','あ')}けたいです。", "You want to open the window.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["窓を 開けても いいですか。","窓を 開けて ください。","窓は どこですか。"],
           "choiceFurigana":[f"{R('窓','まど')}を {R('開','あ')}けても いいですか。",f"{R('窓','まど')}を {R('開','あ')}けて ください。",f"{R('窓','まど')}は どこですか。"],
           "choiceGloss":["May I open the window?","Please open the window.","Where is the window?"],
           "answerIndex":0,"explain":"許可を求めるとき「〜てもいいですか」。"},
        ])

    add(slug="n4-utter-congratulate", jlpt="N4", listeningType="発話表現", minutes=1,
        title="A Friend Passed", titleJa="試験に受かった友だち",
        summary="Your friend passed the exam. What do you say?",
        situation=L("ナレーション", f"{R('友','とも')}だちが {R('試験','しけん')}に {R('受','う')}かりました。{R('何','なん')}と {R('言','い')}いますか。", "Your friend passed the exam. What do you say?"),
        script=[ L("ナレーション", f"{R('友','とも')}だちが {R('試験','しけん')}に {R('受','う')}かりました。", "Your friend passed.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["おめでとう！","おだいじに。","おつかれさま。"],
           "choiceFurigana":["おめでとう！","おだいじに。","おつかれさま。"],
           "choiceGloss":["Congratulations!","Take care (when ill).","Good work."],
           "answerIndex":0,"explain":"合格には「おめでとう」。"},
        ])

    add(slug="n4-utter-visit-sick", jlpt="N4", listeningType="発話表現", minutes=1,
        title="Visiting a Sick Friend", titleJa="お見舞い",
        summary="You visit a sick friend. What do you say when leaving?",
        situation=L("ナレーション", f"{R('病気','びょうき')}の {R('友','とも')}だちの ところから {R('帰','かえ')}ります。{R('何','なん')}と {R('言','い')}いますか。", "You're leaving a sick friend. What do you say?"),
        script=[ L("ナレーション", f"{R('病気','びょうき')}の {R('友','とも')}だちに {R('会','あ')}いました。", "You visited a sick friend.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["おだいじに。","おめでとう。","いただきます。"],
           "choiceFurigana":["おだいじに。","おめでとう。","いただきます。"],
           "choiceGloss":["Take care / get well.","Congratulations.","(before eating)."],
           "answerIndex":0,"explain":"病気の人には「おだいじに」。"},
        ])

    # ── N4 即時応答 ─────────────────────────────────────────────────
    add(slug="n4-quick-how-was-trip", jlpt="N4", listeningType="即時応答", minutes=1,
        title="How Was the Trip", titleJa="旅行はどうだった",
        summary="A friend asks about your trip. Choose the best response.",
        script=[ L("A", f"{R('旅行','りょこう')}は どうだった？", "How was the trip?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["とても 楽しかったよ。","３時からです。","はい、行きます。"],
           "choiceFurigana":[f"とても {R('楽','たの')}しかったよ。",f"３{R('時','じ')}からです。",f"はい、{R('行','い')}きます。"],
           "choiceGloss":["It was a lot of fun.","It's from 3 o'clock.","Yes, I'll go."],
           "answerIndex":0,"explain":"感想を聞かれたので「楽しかった」。"},
        ])

    add(slug="n4-quick-can-you", jlpt="N4", listeningType="即時応答", minutes=1,
        title="Could You Help", titleJa="手伝ってくれる",
        summary="Someone asks a favor. Choose the best response.",
        script=[ L("A", f"ちょっと {R('手','て')}を {R('貸','か')}してくれる？", "Could you give me a hand?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["いいよ、何をすればいい？","どういたしまして。","おやすみ。"],
           "choiceFurigana":[f"いいよ、{R('何','なに')}をすればいい？","どういたしまして。","おやすみ。"],
           "choiceGloss":["Sure, what should I do?","You're welcome.","Good night."],
           "answerIndex":0,"explain":"手伝いを頼まれたら「いいよ、何をすればいい？」。"},
        ])

    add(slug="n4-quick-sounds-good", jlpt="N4", listeningType="即時応答", minutes=1,
        title="A Suggestion", titleJa="ていあん",
        summary="A friend suggests a plan. Choose the best response.",
        script=[ L("A", f"{R('映画','えいが')}の あとで ごはんを {R('食','た')}べない？", "Shall we eat after the movie?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["いいね、そうしよう。","いいえ、ちがいます。","ここです。"],
           "choiceFurigana":["いいね、そうしよう。","いいえ、ちがいます。","ここです。"],
           "choiceGloss":["Good idea, let's do that.","No, that's wrong.","It's here."],
           "answerIndex":0,"explain":"提案には「いいね、そうしよう」。"},
        ])

    add(slug="n4-quick-apology-reply", jlpt="N4", listeningType="即時応答", minutes=1,
        title="Accepting an Apology", titleJa="あやまられて",
        summary="Someone apologizes. Choose the best response.",
        script=[ L("A", f"{R('遅','おく')}れて ごめんなさい。", "Sorry I'm late.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["だいじょうぶ、気にしないで。","おめでとう。","いってきます。"],
           "choiceFurigana":[f"だいじょうぶ、{R('気','き')}にしないで。","おめでとう。","いってきます。"],
           "choiceGloss":["It's fine, don't worry.","Congratulations.","I'm off."],
           "answerIndex":0,"explain":"あやまられたら「気にしないで」。"},
        ])

    add(slug="n4-quick-offer-ride", jlpt="N4", listeningType="即時応答", minutes=1,
        title="A Ride Home", titleJa="送りましょうか",
        summary="Someone offers a ride. Choose the best response.",
        script=[ L("A", f"{R('駅','えき')}まで {R('車','くるま')}で {R('送','おく')}りましょうか。", "Shall I drive you to the station?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ありがとう、助かります。","いただきます。","はじめまして。"],
           "choiceFurigana":[f"ありがとう、{R('助','たす')}かります。","いただきます。","はじめまして。"],
           "choiceGloss":["Thanks, that helps.","(before eating).","Nice to meet you."],
           "answerIndex":0,"explain":"申し出に「ありがとう、助かります」。"},
        ])

    # ═══════════════════════════════ N3 ═══════════════════════════════
    # ── N3 課題理解 ──────────────────────────────────────────────────
    add(slug="n3-task-event-signup", jlpt="N3", listeningType="課題理解", minutes=3,
        title="Signing Up for an Event", titleJa="イベントの申し込み",
        summary="A staff member explains the steps. What must the man do first?",
        script=[
          L("男", f"この イベントに {R('参加','さんか')}したいんですが。", "I'd like to take part in this event."),
          L("係", f"では、まず この {R('用紙','ようし')}に {R('名前','なまえ')}を {R('書','か')}いてください。お{R('金','かね')}は あとで {R('大丈夫','だいじょうぶ')}です。", "First, please write your name on this form. The payment can come later."),
          L("男", f"わかりました。{R('書','か')}いたら どう しますか。", "I see. What do I do after writing it?"),
          L("係", f"{R('受付','うけつけ')}に {R('出','だ')}してください。", "Please submit it at the reception."),
        ],
        questions=[
          {"prompt":"What must the man do first?","choices":["Pay the fee","Write his name on the form","Go to the reception","Wait outside"],
           "answerIndex":1,"explain":"まず用紙に名前を書く。お金は後。"},
        ])

    add(slug="n3-task-recipe-step", jlpt="N3", listeningType="課題理解", minutes=3,
        title="Following a Recipe", titleJa="料理の手順",
        summary="A cook explains the order. What to do after cutting the vegetables?",
        script=[
          L("先生", f"{R('野菜','やさい')}を {R('切','き')}ったら、すぐに {R('焼','や')}かないで ください。", "After cutting the vegetables, don't fry them right away."),
          L("学生", f"え、{R('先','さき')}に {R('何','なに')}を しますか。", "Oh, what do I do first?"),
          L("先生", f"{R('塩','しお')}を {R('少','すこ')}し {R('入','い')}れて、５{R('分','ふん')}ほど {R('置','お')}いて ください。それから {R('焼','や')}きます。", "Add a little salt and leave it for about 5 minutes. Then fry."),
        ],
        questions=[
          {"prompt":"What to do after cutting the vegetables?","choices":["Fry immediately","Add salt and wait 5 minutes","Add water","Serve them"],
           "answerIndex":1,"explain":"すぐ焼かず、塩を入れて5分置く。"},
        ])

    add(slug="n3-task-ticket-choice", jlpt="N3", listeningType="課題理解", minutes=3,
        title="Buying Tickets", titleJa="チケットを買う",
        summary="A couple chooses seats. Which tickets will they buy?",
        script=[
          L("女", f"{R('前','まえ')}の {R('席','せき')}は {R('高','たか')}いね。{R('後','うし')}ろなら {R('半分','はんぶん')}の ねだんだよ。", "The front seats are expensive. The back is half the price."),
          L("男", f"でも {R('後','うし')}ろは {R('見','み')}えにくいよ。{R('真','ま')}ん{R('中','なか')}は どう？", "But it's hard to see from the back. How about the middle?"),
          L("女", f"{R('真','ま')}ん{R('中','なか')}なら ちょうど いいね。それに しよう。", "The middle is just right. Let's go with that."),
        ],
        questions=[
          {"prompt":"Which seats will they buy?","choices":["Front","Back","Middle","They won't buy"],
           "answerIndex":2,"explain":"前は高い、後ろは見えにくい。真ん中にする。"},
        ])

    add(slug="n3-task-delivery-time", jlpt="N3", listeningType="課題理解", minutes=3,
        title="Choosing a Delivery Time", titleJa="配達の時間",
        summary="A customer arranges a delivery. When will it arrive?",
        script=[
          L("店員", f"お{R('届','とど')}けは {R('午前','ごぜん')}と {R('午後','ごご')}、どちらが いいですか。", "Would you prefer morning or afternoon delivery?"),
          L("客", f"{R('午前','ごぜん')}は {R('仕事','しごと')}なので…。{R('夕方','ゆうがた')}は できますか。", "I work in the morning… Is evening possible?"),
          L("店員", f"はい、{R('夕方','ゆうがた')}６{R('時','じ')}までに お{R('届','とど')}けします。", "Yes, we'll deliver by 6 in the evening."),
        ],
        questions=[
          {"prompt":"When will the delivery arrive?","choices":["Morning","Afternoon, by noon","By 6 in the evening","Next day"],
           "answerIndex":2,"explain":"午前は仕事。夕方6時までに届く。"},
        ])

    add(slug="n3-task-club-decide", jlpt="N3", listeningType="課題理解", minutes=3,
        title="Choosing a Club", titleJa="部活を決める",
        summary="A student picks a club. Which club will the student join?",
        script=[
          L("先生", f"テニス{R('部','ぶ')}と {R('音楽','おんがく')}{R('部','ぶ')}、どちらに {R('興味','きょうみ')}が ありますか。", "Are you interested in the tennis club or the music club?"),
          L("学生", f"{R('体','からだ')}を {R('動','うご')}かすのは {R('苦手','にがて')}で…。でも ギターは {R('好','す')}きです。", "I'm not good at physical activity… but I like the guitar."),
          L("先生", f"では {R('音楽','おんがく')}{R('部','ぶ')}が いいですね。", "Then the music club suits you."),
        ],
        questions=[
          {"prompt":"Which club will the student join?","choices":["Tennis club","Music club","Both","Neither"],
           "answerIndex":1,"explain":"運動は苦手でギターが好き。音楽部。"},
        ])

    # ── N3 ポイント理解 ─────────────────────────────────────────────
    add(slug="n3-point-reason-move", jlpt="N3", listeningType="ポイント理解", minutes=3,
        title="Why Move", titleJa="引っ越しの理由",
        summary="Listen for the main reason the woman is moving.",
        script=[
          L("男", f"どうして {R('引','ひ')}っ{R('越','こ')}すの？{R('部屋','へや')}が {R('狭','せま')}いから？", "Why are you moving? Because the room's small?"),
          L("女", f"それも あるけど、{R('会社','かいしゃ')}が {R('遠','とお')}くて {R('通勤','つうきん')}が {R('大変','たいへん')}なの。{R('近','ちか')}い {R('所','ところ')}に したい。", "That too, but the office is far and commuting is hard. I want somewhere closer."),
        ],
        questions=[
          {"prompt":"Main reason she is moving?","choices":["The room is small","The commute is hard","The rent is high","Noisy neighbors"],
           "answerIndex":1,"explain":"狭さもあるが、主な理由は通勤が大変だから。"},
        ])

    add(slug="n3-point-plan-switch", jlpt="N3", listeningType="ポイント理解", minutes=3,
        title="A Changed Plan", titleJa="予定の変更",
        summary="Listen for what they will do instead.",
        script=[
          L("女", f"{R('明日','あした')}、{R('海','うみ')}に {R('行','い')}く {R('予定','よてい')}だったよね。", "We were planning to go to the sea tomorrow, right?"),
          L("男", f"うん。でも {R('天気','てんき')}が {R('悪','わる')}いから、{R('映画','えいが')}に {R('変','か')}えようか。", "Yeah. But the weather's bad, so shall we switch to a movie?"),
          L("女", f"そうだね。{R('海','うみ')}は また {R('今度','こんど')}。", "Sure. The sea another time."),
        ],
        questions=[
          {"prompt":"What will they do tomorrow?","choices":["Go to the sea","Watch a movie","Stay home","Go shopping"],
           "answerIndex":1,"explain":"天気が悪いので映画に変える。"},
        ])

    add(slug="n3-point-complaint", jlpt="N3", listeningType="ポイント理解", minutes=3,
        title="A Problem with the Room", titleJa="部屋の問題",
        summary="Listen for the guest's main complaint.",
        script=[
          L("客", f"すみません、{R('部屋','へや')}の ことで…。", "Excuse me, about the room…"),
          L("係", f"いかが なさいましたか。", "What seems to be the matter?"),
          L("客", f"エアコンは {R('動','うご')}くんですが、となりの {R('音','おと')}が うるさくて {R('眠','ねむ')}れないんです。", "The air conditioner works, but the noise from next door is loud and I can't sleep."),
        ],
        questions=[
          {"prompt":"What is the guest's main complaint?","choices":["The air conditioner is broken","Noise from next door","The room is dirty","The room is cold"],
           "answerIndex":1,"explain":"エアコンは動く。問題はとなりの音。"},
        ])

    add(slug="n3-point-recommend", jlpt="N3", listeningType="ポイント理解", minutes=3,
        title="A Recommendation", titleJa="おすすめ",
        summary="Listen for which dish the waiter recommends.",
        script=[
          L("客", f"おすすめは {R('何','なん')}ですか。", "What do you recommend?"),
          L("店員", f"{R('魚','さかな')}も いいですが、{R('今日','きょう')}は {R('肉','にく')}が とくに {R('新鮮','しんせん')}です。", "The fish is good too, but today the meat is especially fresh."),
          L("客", f"じゃあ、それを おねがいします。", "Then I'll have that."),
        ],
        questions=[
          {"prompt":"What does the waiter especially recommend today?","choices":["The fish","The meat","The soup","The dessert"],
           "answerIndex":1,"explain":"今日は肉がとくに新鮮。"},
        ])

    add(slug="n3-point-deadline", jlpt="N3", listeningType="ポイント理解", minutes=3,
        title="The Real Deadline", titleJa="締め切り",
        summary="Listen for the actual deadline.",
        script=[
          L("男", f"レポートの {R('締','し')}め{R('切','き')}りは {R('金曜日','きんようび')}ですよね。", "The report deadline is Friday, right?"),
          L("先生", f"ああ、{R('変','か')}わりました。{R('来週','らいしゅう')}の {R('月曜日','げつようび')}までに {R('出','だ')}してください。", "Ah, it changed. Please submit by Monday next week."),
        ],
        questions=[
          {"prompt":"When is the report due?","choices":["This Friday","Next Monday","Today","Next Friday"],
           "answerIndex":1,"explain":"締め切りは来週の月曜日に変わった。"},
        ])

    # ── N3 概要理解 ──────────────────────────────────────────────────
    add(slug="n3-gist-library-rule", jlpt="N3", listeningType="概要理解", minutes=3,
        title="A Library Announcement", titleJa="図書館のお知らせ",
        summary="A monologue. What is the announcement mainly about?",
        script=[
          L("アナウンス", f"{R('本日','ほんじつ')}は ご{R('利用','りよう')}ありがとうございます。{R('来月','らいげつ')}から、{R('本','ほん')}を {R('借','か')}りられる {R('期間','きかん')}が ２{R('週間','しゅうかん')}に {R('変','か')}わります。また、{R('飲','の')}み{R('物','もの')}は {R('入口','いりぐち')}の {R('前','まえ')}で おねがいします。", "Thank you for visiting today. From next month, the borrowing period will change to two weeks. Also, please keep drinks in front of the entrance."),
        ],
        questions=[
          {"prompt":"What is the announcement mainly about?","choices":["A change to the borrowing period","A new library building","Closing for holidays","A book sale"],
           "answerIndex":0,"explain":"主な内容は、借りられる期間が2週間に変わること。"},
        ])

    add(slug="n3-gist-weather-talk", jlpt="N3", listeningType="概要理解", minutes=3,
        title="A Weather Report", titleJa="天気予報",
        summary="A monologue. What is the main message?",
        script=[
          L("アナウンス", f"{R('週末','しゅうまつ')}の {R('天気','てんき')}を お{R('伝','つた')}えします。{R('土曜日','どようび')}は {R('晴','は')}れますが、{R('日曜日','にちようび')}は {R('朝','あさ')}から {R('雨','あめ')}が {R('強','つよ')}く {R('降','ふ')}るでしょう。おでかけは {R('土曜日','どようび')}が おすすめです。", "Here's the weekend weather. Saturday will be sunny, but Sunday it will rain heavily from the morning. We recommend going out on Saturday."),
        ],
        questions=[
          {"prompt":"What is the main message?","choices":["Sunny all weekend","Saturday is the better day to go out","It will rain on Saturday","A storm comes Monday"],
           "answerIndex":1,"explain":"日曜は雨。外出は土曜がおすすめ、が要点。"},
        ])

    add(slug="n3-gist-store-open", jlpt="N3", listeningType="概要理解", minutes=3,
        title="A Shop's New Hours", titleJa="店の新しい時間",
        summary="A monologue. What changed?",
        script=[
          L("アナウンス", f"いつも ありがとうございます。{R('来週','らいしゅう')}から、{R('店','みせ')}を {R('開','あ')}ける {R('時間','じかん')}が {R('朝','あさ')}９{R('時','じ')}から ８{R('時','じ')}に {R('変','か')}わります。{R('閉','し')}める {R('時間','じかん')}は {R('同','おな')}じです。", "Thank you as always. From next week, opening time changes from 9 to 8 in the morning. Closing time stays the same."),
        ],
        questions=[
          {"prompt":"What is changing?","choices":["Opens an hour earlier","Closes earlier","The shop is moving","New products arrive"],
           "answerIndex":0,"explain":"開店が9時から8時に。閉店は同じ。"},
        ])

    add(slug="n3-gist-health-tip", jlpt="N3", listeningType="概要理解", minutes=3,
        title="A Health Tip", titleJa="健康の話",
        summary="A monologue. What is the speaker mainly saying?",
        script=[
          L("先生", f"{R('健康','けんこう')}の ために {R('運動','うんどう')}も {R('大事','だいじ')}ですが、いちばん {R('大切','たいせつ')}なのは {R('毎日','まいにち')}の {R('食事','しょくじ')}です。{R('野菜','やさい')}を たくさん {R('食','た')}べて、{R('朝','あさ')}ごはんを {R('必','かなら')}ず {R('食','た')}べましょう。", "Exercise matters for health, but the most important thing is daily meals. Eat lots of vegetables and always have breakfast."),
        ],
        questions=[
          {"prompt":"What is the speaker mainly saying?","choices":["Exercise matters most","Daily meals matter most","Skip breakfast to lose weight","Sleep is the key"],
           "answerIndex":1,"explain":"いちばん大切なのは毎日の食事、が要点。"},
        ])

    add(slug="n3-gist-volunteer", jlpt="N3", listeningType="概要理解", minutes=3,
        title="A Call for Volunteers", titleJa="ボランティア募集",
        summary="A monologue. What is being asked?",
        script=[
          L("アナウンス", f"{R('来月','らいげつ')}、{R('町','まち')}の {R('公園','こうえん')}を きれいに する {R('活動','かつどう')}が あります。{R('朝','あさ')}の ２{R('時間','じかん')}だけです。{R('手伝','てつだ')}って くださる {R('方','かた')}は、{R('受付','うけつけ')}に {R('名前','なまえ')}を {R('書','か')}いて ください。", "Next month there's an activity to clean the town park. It's just two hours in the morning. If you can help, please write your name at the reception."),
        ],
        questions=[
          {"prompt":"What is being asked?","choices":["Donations of money","Volunteers to clean the park","People to plant trees","Visitors to an event"],
           "answerIndex":1,"explain":"公園をきれいにする活動の手伝いを募集。"},
        ])

    # ── N3 発話表現 ─────────────────────────────────────────────────
    add(slug="n3-utter-interrupt", jlpt="N3", listeningType="発話表現", minutes=1,
        title="Asking a Busy Person", titleJa="忙しい人に聞く",
        summary="Your boss looks busy but you must ask something. What do you say?",
        situation=L("ナレーション", f"{R('部長','ぶちょう')}は {R('忙','いそが')}しそうですが、{R('聞','き')}きたい ことが あります。{R('何','なん')}と {R('言','い')}いますか。", "Your boss looks busy, but you have something to ask. What do you say?"),
        script=[ L("ナレーション", f"{R('忙','いそが')}しそうな {R('部長','ぶちょう')}に {R('聞','き')}きます。", "You will ask your busy boss.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["お忙しいところ、すみません。","おつかれさまでした。","いってらっしゃい。"],
           "choiceFurigana":[f"お{R('忙','いそが')}しいところ、すみません。","おつかれさまでした。","いってらっしゃい。"],
           "choiceGloss":["Sorry to bother you when busy.","Good work (leaving).","See you (to someone leaving)."],
           "answerIndex":0,"explain":"忙しい人に「お忙しいところすみません」。"},
        ])

    add(slug="n3-utter-decline-invite", jlpt="N3", listeningType="発話表現", minutes=1,
        title="Turning Down an Invitation", titleJa="さそいをことわる",
        summary="You can't join tonight. What do you say politely?",
        situation=L("ナレーション", f"{R('今夜','こんや')}の {R('食事','しょくじ')}の さそいを ことわります。{R('何','なん')}と {R('言','い')}いますか。", "You're declining tonight's dinner invitation. What do you say?"),
        script=[ L("ナレーション", f"さそいを ことわります。", "You decline the invitation.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["せっかくですが、今日はちょっと…。","はい、よろこんで。","どういたしまして。"],
           "choiceFurigana":[f"せっかくですが、{R('今日','きょう')}はちょっと…。","はい、よろこんで。","どういたしまして。"],
           "choiceGloss":["I'd love to, but today's a bit…","Yes, gladly.","You're welcome."],
           "answerIndex":0,"explain":"やわらかく断る「せっかくですが…ちょっと」。"},
        ])

    add(slug="n3-utter-slow-down", jlpt="N3", listeningType="発話表現", minutes=1,
        title="Asking Someone to Slow Down", titleJa="ゆっくり話してもらう",
        summary="The speaker talks fast. What do you say?",
        situation=L("ナレーション", f"{R('相手','あいて')}の {R('話','はなし')}が {R('速','はや')}くて わかりません。{R('何','なん')}と {R('言','い')}いますか。", "The other person speaks too fast to follow. What do you say?"),
        script=[ L("ナレーション", f"{R('話','はなし')}が {R('速','はや')}くて わかりません。", "The talk is too fast to follow.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["もう少しゆっくり話していただけますか。","早くしてください。","さようなら。"],
           "choiceFurigana":[f"もう{R('少','すこ')}しゆっくり{R('話','はな')}していただけますか。",f"{R('早','はや')}くしてください。","さようなら。"],
           "choiceGloss":["Could you speak a little more slowly?","Please hurry.","Goodbye."],
           "answerIndex":0,"explain":"「もう少しゆっくり話していただけますか」。"},
        ])

    add(slug="n3-utter-offer-seat", jlpt="N3", listeningType="発話表現", minutes=1,
        title="Offering a Seat", titleJa="席をゆずる",
        summary="An elderly person is standing on the train. What do you say?",
        situation=L("ナレーション", f"{R('電車','でんしゃ')}で お{R('年寄','としよ')}りが {R('立','た')}っています。{R('席','せき')}を ゆずります。{R('何','なん')}と {R('言','い')}いますか。", "An elderly person is standing on the train. You offer your seat. What do you say?"),
        script=[ L("ナレーション", f"{R('席','せき')}を ゆずります。", "You offer your seat.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["どうぞ、お座りください。","おだいじに。","いただきます。"],
           "choiceFurigana":[f"どうぞ、お{R('座','すわ')}りください。","おだいじに。","いただきます。"],
           "choiceGloss":["Please, have a seat.","Take care.","(before eating)."],
           "answerIndex":0,"explain":"席をゆずるとき「どうぞ、お座りください」。"},
        ])

    add(slug="n3-utter-ask-way", jlpt="N3", listeningType="発話表現", minutes=1,
        title="Asking Directions", titleJa="道をたずねる",
        summary="You're lost and stop a stranger. What do you say?",
        situation=L("ナレーション", f"{R('道','みち')}に {R('迷','まよ')}いました。{R('知','し')}らない {R('人','ひと')}に {R('聞','き')}きます。{R('何','なん')}と {R('言','い')}いますか。", "You're lost and ask a stranger. What do you say?"),
        script=[ L("ナレーション", f"{R('道','みち')}に {R('迷','まよ')}いました。", "You're lost.") ],
        questions=[
          {"prompt":"What do you say?",
           "choices":["すみません、駅はどちらですか。","いってきます。","おつかれさまです。"],
           "choiceFurigana":[f"すみません、{R('駅','えき')}はどちらですか。","いってきます。","おつかれさまです。"],
           "choiceGloss":["Excuse me, which way is the station?","I'm off.","Good work."],
           "answerIndex":0,"explain":"道をたずねる「〜はどちらですか」。"},
        ])

    # ── N3 即時応答 ─────────────────────────────────────────────────
    add(slug="n3-quick-offer-help2", jlpt="N3", listeningType="即時応答", minutes=1,
        title="That Looks Heavy", titleJa="重そう",
        summary="A coworker is struggling. Choose the best response.",
        script=[ L("A", f"その {R('荷物','にもつ')}、{R('重','おも')}そうですね。{R('持','も')}ちましょうか。", "That luggage looks heavy. Shall I carry it?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ありがとう、助かります。","いいえ、こちらこそ。","はじめまして。"],
           "choiceFurigana":[f"ありがとう、{R('助','たす')}かります。","いいえ、こちらこそ。","はじめまして。"],
           "choiceGloss":["Thanks, that helps.","No, likewise.","Nice to meet you."],
           "answerIndex":0,"explain":"申し出に「ありがとう、助かります」。"},
        ])

    add(slug="n3-quick-confirm", jlpt="N3", listeningType="即時応答", minutes=1,
        title="Is This Right", titleJa="これでいい？",
        summary="A colleague checks their work. Choose the best response.",
        script=[ L("A", f"この やり{R('方','かた')}で {R('合','あ')}っていますか。", "Am I doing this the right way?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["はい、それで大丈夫です。","いってらっしゃい。","ごちそうさま。"],
           "choiceFurigana":[f"はい、それで{R('大丈夫','だいじょうぶ')}です。","いってらっしゃい。","ごちそうさま。"],
           "choiceGloss":["Yes, that's fine.","See you (leaving).","Thanks for the meal."],
           "answerIndex":0,"explain":"確認に「はい、それで大丈夫です」。"},
        ])

    add(slug="n3-quick-surprise", jlpt="N3", listeningType="即時応答", minutes=1,
        title="Surprising News", titleJa="おどろく知らせ",
        summary="A friend shares big news. Choose the best response.",
        script=[ L("A", f"じつは、{R('来月','らいげつ')} {R('結婚','けっこん')}するんだ。", "Actually, I'm getting married next month.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ええ、本当に？おめでとう！","おだいじに。","また来ます。"],
           "choiceFurigana":[f"ええ、{R('本当','ほんとう')}に？おめでとう！","おだいじに。",f"また{R('来','き')}ます。"],
           "choiceGloss":["Really? Congratulations!","Take care.","I'll come again."],
           "answerIndex":0,"explain":"うれしい知らせに「おめでとう」。"},
        ])

    add(slug="n3-quick-cant-today", jlpt="N3", listeningType="即時応答", minutes=1,
        title="Maybe Another Time", titleJa="また今度",
        summary="You're invited but busy. Choose the best response.",
        script=[ L("A", f"この あと、お{R('茶','ちゃ')}でも どうですか。", "How about tea after this?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["すみません、今日は約束があって。","どういたしまして。","おめでとう。"],
           "choiceFurigana":[f"すみません、{R('今日','きょう')}は{R('約束','やくそく')}があって。","どういたしまして。","おめでとう。"],
           "choiceGloss":["Sorry, I have plans today.","You're welcome.","Congratulations."],
           "answerIndex":0,"explain":"やわらかく断る「今日は約束があって」。"},
        ])

    add(slug="n3-quick-praise-work", jlpt="N3", listeningType="即時応答", minutes=1,
        title="Nice Work", titleJa="よくできた",
        summary="Your boss praises you. Choose the best response.",
        script=[ L("A", f"この {R('仕事','しごと')}、よく できましたね。", "You did this job well.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ありがとうございます。がんばります。","いただきます。","おやすみなさい。"],
           "choiceFurigana":["ありがとうございます。がんばります。","いただきます。","おやすみなさい。"],
           "choiceGloss":["Thank you. I'll keep it up.","(before eating).","Good night."],
           "answerIndex":0,"explain":"ほめられたら「ありがとうございます」。"},
        ])

    # ═══════════════════════════════ N2 ═══════════════════════════════
    # ── N2 課題理解 ──────────────────────────────────────────────────
    add(slug="n2-task-project-split", jlpt="N2", listeningType="課題理解", minutes=3,
        title="Dividing Project Work", titleJa="仕事の分担",
        summary="A team splits tasks. What will the woman handle?",
        script=[
          L("男", f"{R('資料','しりょう')}の {R('作成','さくせい')}は {R('私','わたし')}が やります。", "I'll handle preparing the materials."),
          L("女", f"では、{R('私','わたし')}は お{R('客様','きゃくさま')}への {R('連絡','れんらく')}を？", "Then shall I take contacting the clients?"),
          L("男", f"{R('連絡','れんらく')}は {R('田中','たなか')}さんが やるので、{R('会場','かいじょう')}の {R('予約','よやく')}を おねがいできますか。", "Tanaka will do the contacting, so could you handle booking the venue?"),
          L("女", f"わかりました。{R('会場','かいじょう')}ですね。", "Understood. The venue, then."),
        ],
        questions=[
          {"prompt":"What will the woman handle?","choices":["Preparing materials","Contacting clients","Booking the venue","Nothing"],
           "answerIndex":2,"explain":"連絡は田中さん。彼女は会場の予約。"},
        ])

    add(slug="n2-task-apartment-pick", jlpt="N2", listeningType="課題理解", minutes=3,
        title="Choosing an Apartment", titleJa="部屋選び",
        summary="A couple compares two apartments. Which will they choose?",
        script=[
          L("女", f"{R('駅','えき')}から{R('近','ちか')}い{R('方','ほう')}は {R('家賃','やちん')}が {R('高','たか')}いね。", "The one close to the station has high rent."),
          L("男", f"でも {R('遠','とお')}い{R('方','ほう')}は {R('買','か')}い{R('物','もの')}が {R('不便','ふべん')}だよ。", "But the far one is inconvenient for shopping."),
          L("女", f"{R('毎日','まいにち')}の ことだから、{R('多少','たしょう')}{R('高','たか')}くても {R('近','ちか')}い{R('方','ほう')}に しましょう。", "It's an everyday thing, so let's take the closer one even if it's a bit pricey."),
        ],
        questions=[
          {"prompt":"Which apartment will they choose?","choices":["The far, cheaper one","The close, pricier one","Neither","They postpone"],
           "answerIndex":1,"explain":"毎日のことなので、多少高くても駅に近い方。"},
        ])

    add(slug="n2-task-gift-choose", jlpt="N2", listeningType="課題理解", minutes=3,
        title="Choosing a Gift", titleJa="贈り物を選ぶ",
        summary="Two coworkers pick a retirement gift. What will they give?",
        script=[
          L("男", f"{R('部長','ぶちょう')}の {R('退職','たいしょく')}の {R('贈','おく')}り{R('物','もの')}、{R('何','なに')}が いいかな。", "What would be good for the department head's retirement gift?"),
          L("女", f"お{R('酒','さけ')}が {R('好','す')}きだけど、{R('健康','けんこう')}の ことも あるし…。{R('趣味','しゅみ')}の {R('花','はな')}は どう？", "He likes alcohol, but there's his health too… How about flowers, his hobby?"),
          L("男", f"いいね。じゃあ {R('花','はな')}に しよう。", "Nice. Let's go with flowers."),
        ],
        questions=[
          {"prompt":"What will they give?","choices":["Alcohol","Flowers","A watch","Money"],
           "answerIndex":1,"explain":"健康を考え、趣味の花にする。"},
        ])

    add(slug="n2-task-schedule-fix", jlpt="N2", listeningType="課題理解", minutes=3,
        title="Rearranging a Schedule", titleJa="予定の調整",
        summary="Colleagues reschedule a meeting. When will it be held?",
        script=[
          L("女", f"{R('会議','かいぎ')}、{R('水曜日','すいようび')}は {R('出張','しゅっちょう')}で むりなんです。", "I can't do Wednesday — I'll be on a business trip."),
          L("男", f"では {R('木曜日','もくようび')}は？{R('午前','ごぜん')}なら {R('空','あ')}いています。", "Then Thursday? I'm free in the morning."),
          L("女", f"{R('午前','ごぜん')}は {R('別','べつ')}の {R('予定','よてい')}が…。{R('午後','ごご')}なら {R('大丈夫','だいじょうぶ')}です。", "I have another plan in the morning… the afternoon is fine."),
          L("男", f"では {R('木曜日','もくようび')}の {R('午後','ごご')}に しましょう。", "Then let's make it Thursday afternoon."),
        ],
        questions=[
          {"prompt":"When will the meeting be held?","choices":["Wednesday","Thursday morning","Thursday afternoon","Friday"],
           "answerIndex":2,"explain":"水曜は出張、木曜午前は別の予定。木曜午後。"},
        ])

    add(slug="n2-task-form-submit", jlpt="N2", listeningType="課題理解", minutes=3,
        title="Submitting an Application", titleJa="申請の手続き",
        summary="A clerk explains what's missing. What must the man do?",
        script=[
          L("男", f"この {R('申請書','しんせいしょ')}、これで いいですか。", "Is this application all right?"),
          L("係", f"{R('記入','きにゅう')}は {R('大丈夫','だいじょうぶ')}ですが、{R('印鑑','いんかん')}が {R('押','お')}されていません。", "The entries are fine, but the seal hasn't been stamped."),
          L("男", f"あ、{R('印鑑','いんかん')}ですね。{R('今','いま')}、{R('押','お')}します。", "Ah, the seal. I'll stamp it now."),
        ],
        questions=[
          {"prompt":"What must the man do?","choices":["Rewrite the whole form","Stamp his seal","Pay a fee","Come back tomorrow"],
           "answerIndex":1,"explain":"記入は問題なし。印鑑を押す必要がある。"},
        ])

    # ── N2 ポイント理解 ─────────────────────────────────────────────
    add(slug="n2-point-why-popular", jlpt="N2", listeningType="ポイント理解", minutes=3,
        title="Why the Shop Is Popular", titleJa="人気の理由",
        summary="Listen for the main reason the shop is popular.",
        script=[
          L("女", f"あの {R('店','みせ')}、いつも {R('並','なら')}んでいるね。{R('安','やす')}いから？", "That shop always has a line. Because it's cheap?"),
          L("男", f"{R('値段','ねだん')}は {R('普通','ふつう')}だよ。でも {R('店員','てんいん')}の {R('対応','たいおう')}が とても {R('丁寧','ていねい')}で {R('評判','ひょうばん')}なんだ。", "The prices are average. But the staff's service is very polite — that's its reputation."),
        ],
        questions=[
          {"prompt":"Why is the shop popular?","choices":["Low prices","Polite service","Good location","Rare products"],
           "answerIndex":1,"explain":"値段は普通。丁寧な接客で評判。"},
        ])

    add(slug="n2-point-cancel-reason", jlpt="N2", listeningType="ポイント理解", minutes=3,
        title="Why the Event Was Canceled", titleJa="中止の理由",
        summary="Listen for why the event was canceled.",
        script=[
          L("男", f"{R('週末','しゅうまつ')}の {R('祭','まつ')}り、{R('中止','ちゅうし')}に なったって。", "They say the weekend festival was canceled."),
          L("女", f"{R('台風','たいふう')}？", "A typhoon?"),
          L("男", f"ううん、{R('天気','てんき')}は {R('問題','もんだい')}ない。{R('準備','じゅんび')}の {R('人','ひと')}が {R('足','た')}りなかったらしい。", "No, the weather's fine. Apparently they didn't have enough people to prepare."),
        ],
        questions=[
          {"prompt":"Why was the festival canceled?","choices":["A typhoon","Not enough staff to prepare","Lack of money","Low ticket sales"],
           "answerIndex":1,"explain":"天気は問題なし。準備の人手不足。"},
        ])

    add(slug="n2-point-what-improved", jlpt="N2", listeningType="ポイント理解", minutes=3,
        title="What Got Better", titleJa="よくなった点",
        summary="Listen for what improved in the new model.",
        script=[
          L("客", f"この {R('新','あたら')}しい モデル、{R('前','まえ')}のと {R('何','なに')}が {R('違','ちが')}うんですか。", "What's different about this new model from the old one?"),
          L("店員", f"{R('値段','ねだん')}も {R('大','おお')}きさも {R('同','おな')}じですが、{R('電池','でんち')}が {R('長','なが')}く {R('持','も')}つように なりました。", "The price and size are the same, but the battery now lasts longer."),
        ],
        questions=[
          {"prompt":"What improved in the new model?","choices":["The price","The size","The battery life","The color"],
           "answerIndex":2,"explain":"値段も大きさも同じ。電池が長持ちするように。"},
        ])

    add(slug="n2-point-main-worry", jlpt="N2", listeningType="ポイント理解", minutes=3,
        title="The Main Worry", titleJa="いちばんの心配",
        summary="Listen for the woman's biggest concern about studying abroad.",
        script=[
          L("男", f"{R('留学','りゅうがく')}、{R('決','き')}めた？お{R('金','かね')}が {R('心配','しんぱい')}？", "Have you decided on studying abroad? Worried about money?"),
          L("女", f"お{R('金','かね')}は {R('奨学金','しょうがくきん')}が あるから {R('大丈夫','だいじょうぶ')}。それより、{R('言葉','ことば')}が ちゃんと {R('通','つう')}じるか {R('不安','ふあん')}なの。", "Money's fine thanks to a scholarship. More than that, I'm anxious whether I'll be understood."),
        ],
        questions=[
          {"prompt":"What is her biggest concern?","choices":["Money","Whether her language will be understood","The weather","Making friends"],
           "answerIndex":1,"explain":"お金は奨学金で安心。不安は言葉が通じるか。"},
        ])

    add(slug="n2-point-decision-basis", jlpt="N2", listeningType="ポイント理解", minutes=3,
        title="The Deciding Factor", titleJa="決め手",
        summary="Listen for what decided the man's choice of job.",
        script=[
          L("女", f"その {R('会社','かいしゃ')}に {R('決','き')}めたの？{R('給料','きゅうりょう')}が いいから？", "You chose that company? Because the pay is good?"),
          L("男", f"{R('給料','きゅうりょう')}は {R('他','ほか')}と {R('変','か')}わらないよ。{R('家','いえ')}から {R('近','ちか')}くて、{R('残業','ざんぎょう')}が {R('少','すく')}ないのが {R('決','き')}め{R('手','て')}。", "The pay's the same as others. What decided it was that it's close to home with little overtime."),
        ],
        questions=[
          {"prompt":"What decided his choice?","choices":["High pay","Close to home with little overtime","Famous company","Friendly coworkers"],
           "answerIndex":1,"explain":"給料は同じ。近くて残業が少ないのが決め手。"},
        ])

    # ── N2 概要理解 ──────────────────────────────────────────────────
    add(slug="n2-gist-recycling", jlpt="N2", listeningType="概要理解", minutes=3,
        title="New Recycling Rules", titleJa="ごみの新ルール",
        summary="A monologue. What is mainly being announced?",
        script=[
          L("アナウンス", f"{R('住民','じゅうみん')}の {R('皆様','みなさま')}に お{R('知','し')}らせです。{R('来月','らいげつ')}より、プラスチックごみの {R('出','だ')}し{R('方','かた')}が {R('変','か')}わります。これまでは {R('週','しゅう')}１{R('回','かい')}でしたが、{R('週','しゅう')}２{R('回','かい')}{R('集','あつ')}めます。{R('分','わ')}け{R('方','かた')}は {R('変','か')}わりません。", "A notice to all residents. From next month, the way to put out plastic waste changes. It was once a week, but will now be collected twice a week. The way to sort it stays the same."),
        ],
        questions=[
          {"prompt":"What is mainly announced?","choices":["Plastic will be collected more often","A new sorting method","A collection fee","A new recycling center"],
           "answerIndex":0,"explain":"回数が週1回から週2回に。分け方は同じ。"},
        ])

    add(slug="n2-gist-lecture-topic", jlpt="N2", listeningType="概要理解", minutes=3,
        title="A Professor's Point", titleJa="先生の話",
        summary="A monologue. What is the professor mainly saying?",
        script=[
          L("先生", f"{R('外国語','がいこくご')}を {R('学','まな')}ぶとき、{R('文法','ぶんぽう')}を {R('覚','おぼ')}えることも {R('大切','たいせつ')}ですが、それ{R('以上','いじょう')}に {R('間違','まちが')}いを {R('恐','おそ')}れず {R('話','はな')}すことが {R('上達','じょうたつ')}の {R('近道','ちかみち')}です。", "When learning a foreign language, memorizing grammar matters, but even more, speaking without fearing mistakes is the shortcut to improvement."),
        ],
        questions=[
          {"prompt":"What is the professor mainly saying?","choices":["Grammar is everything","Speaking without fear of mistakes aids improvement","Reading is the best method","Mistakes should be avoided"],
           "answerIndex":1,"explain":"文法以上に、間違いを恐れず話すことが近道。"},
        ])

    add(slug="n2-gist-product-news", jlpt="N2", listeningType="概要理解", minutes=3,
        title="A Product Announcement", titleJa="商品のお知らせ",
        summary="A monologue. What is the main news?",
        script=[
          L("アナウンス", f"{R('長年','ながねん')}ご{R('愛用','あいよう')}いただいた この{R('商品','しょうひん')}ですが、{R('材料','ざいりょう')}の {R('値上','ねあ')}がりにより、{R('来月','らいげつ')}から {R('価格','かかく')}を {R('改定','かいてい')}させて いただきます。{R('品質','ひんしつ')}は これまで{R('通','どお')}りです。", "This product, long loved by customers, will have its price revised from next month due to rising material costs. The quality remains as before."),
        ],
        questions=[
          {"prompt":"What is the main news?","choices":["The product is discontinued","The price will go up","The quality will change","A new version launches"],
           "answerIndex":1,"explain":"材料の値上がりで価格を改定(値上げ)。品質は同じ。"},
        ])

    add(slug="n2-gist-survey-result", jlpt="N2", listeningType="概要理解", minutes=3,
        title="Survey Results", titleJa="アンケートの結果",
        summary="A monologue. What do the results mainly show?",
        script=[
          L("男", f"{R('社員','しゃいん')}への アンケートの {R('結果','けっか')}です。{R('給料','きゅうりょう')}への {R('不満','ふまん')}より、{R('休','やす')}みの {R('取','と')}りにくさを {R('問題','もんだい')}に する {R('声','こえ')}が {R('多','おお')}く {R('見','み')}られました。", "These are the employee survey results. Rather than dissatisfaction with pay, many voices raised the difficulty of taking time off as the problem."),
        ],
        questions=[
          {"prompt":"What do the results mainly show?","choices":["Pay is the top complaint","Difficulty taking time off is a bigger issue","Workers are fully satisfied","Overtime is the main issue"],
           "answerIndex":1,"explain":"給料への不満より、休みの取りにくさの声が多い。"},
        ])

    add(slug="n2-gist-train-delay", jlpt="N2", listeningType="概要理解", minutes=3,
        title="A Train Delay Announcement", titleJa="遅延のお知らせ",
        summary="A monologue. What should passengers do?",
        script=[
          L("アナウンス", f"ただ{R('今','いま')}、{R('事故','じこ')}の {R('影響','えいきょう')}で {R('電車','でんしゃ')}が {R('遅','おく')}れております。{R('復旧','ふっきゅう')}の {R('見','み')}こみは {R('立','た')}っておりません。お{R('急','いそ')}ぎの {R('方','かた')}は、{R('地下鉄','ちかてつ')}を ご{R('利用','りよう')}ください。", "Trains are currently delayed due to an accident. There's no estimate for recovery. Passengers in a hurry are asked to use the subway."),
        ],
        questions=[
          {"prompt":"What should passengers in a hurry do?","choices":["Wait for recovery","Use the subway","Take a taxi","Get a refund"],
           "answerIndex":1,"explain":"復旧の見こみなし。急ぐ人は地下鉄を利用。"},
        ])

    # ── N2 即時応答 ──────────────────────────────────────────────────
    add(slug="n2-quick-favor-ask", jlpt="N2", listeningType="即時応答", minutes=1,
        title="A Small Favor", titleJa="ちょっとした頼み",
        summary="A colleague asks a favor. Choose the best response.",
        script=[ L("A", f"{R('悪','わる')}いけど、この {R('書類','しょるい')}、{R('部長','ぶちょう')}に {R('渡','わた')}しておいてくれる？", "Sorry, but could you pass these documents to the boss for me?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["はい、承知しました。","どういたしまして。","おめでとうございます。"],
           "choiceFurigana":[f"はい、{R('承知','しょうち')}しました。","どういたしまして。","おめでとうございます。"],
           "choiceGloss":["Yes, understood.","You're welcome.","Congratulations."],
           "answerIndex":0,"explain":"頼まれごとを引き受ける「承知しました」。"},
        ])

    add(slug="n2-quick-apology-work", jlpt="N2", listeningType="即時応答", minutes=1,
        title="An Apology at Work", titleJa="仕事でのおわび",
        summary="A coworker apologizes for a mistake. Choose the best response.",
        script=[ L("A", f"{R('先日','せんじつ')}は {R('私','わたし')}の ミスで ご{R('迷惑','めいわく')}を おかけしました。", "I caused you trouble the other day with my mistake.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["いえ、気にしないでください。","はじめまして。","いってらっしゃい。"],
           "choiceFurigana":[f"いえ、{R('気','き')}にしないでください。","はじめまして。","いってらっしゃい。"],
           "choiceGloss":["No, please don't worry about it.","Nice to meet you.","See you (to someone leaving)."],
           "answerIndex":0,"explain":"おわびに「気にしないでください」。"},
        ])

    add(slug="n2-quick-decline-help", jlpt="N2", listeningType="即時応答", minutes=1,
        title="Declining Extra Help", titleJa="申し出をことわる",
        summary="Someone offers to stay and help. Choose the best response.",
        script=[ L("A", f"{R('手伝','てつだ')}いましょうか。{R('残','のこ')}って いられますよ。", "Shall I help? I can stay behind.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["お気持ちだけで十分です。ありがとう。","いただきます。","おだいじに。"],
           "choiceFurigana":[f"お{R('気持','きも')}ちだけで{R('十分','じゅうぶん')}です。ありがとう。","いただきます。","おだいじに。"],
           "choiceGloss":["The thought alone is enough. Thank you.","(before eating).","Take care."],
           "answerIndex":0,"explain":"やんわり断る「お気持ちだけで十分です」。"},
        ])

    add(slug="n2-quick-reminder", jlpt="N2", listeningType="即時応答", minutes=1,
        title="A Gentle Reminder", titleJa="念のため",
        summary="A colleague reminds you of a deadline. Choose the best response.",
        script=[ L("A", f"{R('念','ねん')}のため ですが、{R('報告書','ほうこくしょ')}の {R('提出','ていしゅつ')}は {R('明日','あす')}までですよ。", "Just a reminder — the report is due by tomorrow.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["ありがとうございます。忘れていました。","どういたしまして。","ごちそうさまでした。"],
           "choiceFurigana":[f"ありがとうございます。{R('忘','わす')}れていました。","どういたしまして。","ごちそうさまでした。"],
           "choiceGloss":["Thank you, I'd forgotten.","You're welcome.","Thanks for the meal."],
           "answerIndex":0,"explain":"注意してくれたお礼。「ありがとうございます」。"},
        ])

    add(slug="n2-quick-congrats-promo", jlpt="N2", listeningType="即時応答", minutes=1,
        title="A Promotion", titleJa="昇進",
        summary="A colleague shares good news. Choose the best response.",
        script=[ L("A", f"{R('来月','らいげつ')}から {R('課長','かちょう')}に {R('昇進','しょうしん')}することに なりました。", "I'll be promoted to section chief from next month.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["おめでとうございます。さすがですね。","おだいじに。","また来ます。"],
           "choiceFurigana":["おめでとうございます。さすがですね。","おだいじに。",f"また{R('来','き')}ます。"],
           "choiceGloss":["Congratulations. Impressive as always.","Take care.","I'll come again."],
           "answerIndex":0,"explain":"昇進には「おめでとうございます」。"},
        ])

    # ── N2 統合理解 ──────────────────────────────────────────────────
    add(slug="n2-togo-travel-plan", jlpt="N2", listeningType="統合理解", minutes=4,
        title="Planning a Group Trip", titleJa="旅行の計画",
        summary="Three friends plan a trip. Answer about their decisions.",
        script=[
          L("男A", f"{R('旅行','りょこう')}、{R('海','うみ')}と {R('山','やま')}、どっちが いい？", "For the trip, sea or mountains?"),
          L("女", f"{R('夏','なつ')}だから {R('海','うみ')}が いいな。でも {R('人','ひと')}が {R('多','おお')}いかも。", "It's summer, so the sea. But it might be crowded."),
          L("男B", f"{R('山','やま')}は {R('涼','すず')}しいし、{R('温泉','おんせん')}も ある。{R('混','こ')}まないしね。", "The mountains are cool, with hot springs. And not crowded."),
          L("女", f"たしかに。じゃあ {R('山','やま')}に して、{R('温泉','おんせん')}に {R('泊','と')}まろう。", "True. Let's go to the mountains and stay at a hot spring."),
          L("男A", f"{R('賛成','さんせい')}。{R('予約','よやく')}は {R('僕','ぼく')}が するよ。", "Agreed. I'll make the booking."),
        ],
        questions=[
          {"prompt":"Where will they go?","choices":["The sea","The mountains","Both","Undecided"],
           "answerIndex":1,"explain":"涼しく混まない山にする。"},
          {"prompt":"Who will make the booking?","choices":["The woman","Man A","Man B","A travel agent"],
           "answerIndex":1,"explain":"「予約は僕がする」と男Aが言った。"},
        ])

    add(slug="n2-togo-buy-laptop", jlpt="N2", listeningType="統合理解", minutes=4,
        title="Choosing a Laptop", titleJa="パソコン選び",
        summary="A customer and two staff discuss. Answer about the choice.",
        script=[
          L("客", f"{R('持','も')}ち{R('運','はこ')}びやすい パソコンが {R('欲','ほ')}しいんですが。", "I'd like a laptop that's easy to carry."),
          L("店員", f"こちらは {R('軽','かる')}いですが、{R('画面','がめん')}が {R('小','ちい')}さめです。そちらは {R('重','おも')}いですが {R('画面','がめん')}が {R('大','おお')}きいです。", "This one is light but the screen is small. That one is heavy but the screen is large."),
          L("客", f"{R('外','そと')}で {R('使','つか')}うことが {R('多','おお')}いので…。", "I use it outside a lot…"),
          L("店員", f"でしたら、{R('軽','かる')}い{R('方','ほう')}が おすすめです。", "In that case, the lighter one is recommended."),
          L("客", f"そうですね、{R('軽','かる')}い{R('方','ほう')}に します。", "Right, I'll take the lighter one."),
        ],
        questions=[
          {"prompt":"Which laptop does the customer choose?","choices":["The light one with a small screen","The heavy one with a large screen","Neither","Both"],
           "answerIndex":0,"explain":"外で使うことが多いので、軽い方。"},
          {"prompt":"Why does that one suit the customer?","choices":["Bigger screen","Easy to carry outside","Cheaper price","Longer battery"],
           "answerIndex":1,"explain":"持ち運びやすさを重視。"},
        ])

    add(slug="n2-togo-restaurant-pick", jlpt="N2", listeningType="統合理解", minutes=4,
        title="Picking a Restaurant", titleJa="店選び",
        summary="A couple weighs options for an anniversary. Answer about the choice.",
        script=[
          L("女", f"{R('記念日','きねんび')}の {R('食事','しょくじ')}、{R('和食','わしょく')}と フレンチ、どっちが いい？", "For our anniversary meal, Japanese or French?"),
          L("男", f"フレンチは {R('高','たか')}いけど、{R('雰囲気','ふんいき')}が いいよね。", "French is expensive, but the atmosphere is nice."),
          L("女", f"{R('予算','よさん')}が {R('気','き')}に なるな。{R('和食','わしょく')}なら {R('半分','はんぶん')}くらい。", "I'm worried about the budget. Japanese would be about half."),
          L("男", f"{R('記念日','きねんび')}だし、{R('今回','こんかい')}は フレンチに しよう。{R('次','つぎ')}は {R('和食','わしょく')}で。", "It's our anniversary, so let's do French this time. Japanese next time."),
          L("女", f"わかった、そうしましょう。", "All right, let's do that."),
        ],
        questions=[
          {"prompt":"Which restaurant will they choose this time?","choices":["Japanese","French","Neither","A buffet"],
           "answerIndex":1,"explain":"記念日なので今回はフレンチ。"},
          {"prompt":"What was the woman's concern?","choices":["The atmosphere","The budget","The distance","The waiting time"],
           "answerIndex":1,"explain":"予算を気にしていた。"},
        ])

    add(slug="n2-togo-course-choose", jlpt="N2", listeningType="統合理解", minutes=4,
        title="Choosing a Course", titleJa="講座を選ぶ",
        summary="An advisor and student discuss. Answer about the choice.",
        script=[
          L("先生", f"{R('会話','かいわ')}の クラスと {R('文章','ぶんしょう')}の クラス、どちらを {R('取','と')}りますか。", "The conversation class or the writing class — which will you take?"),
          L("学生", f"{R('将来','しょうらい')}、{R('日本','にほん')}で {R('働','はたら')}きたいので、どちらも {R('必要','ひつよう')}ですが…。", "I want to work in Japan in the future, so I need both…"),
          L("先生", f"{R('今','いま')}は {R('話','はな')}す {R('力','ちから')}が {R('弱','よわ')}いので、まず {R('会話','かいわ')}を {R('勧','すす')}めます。", "Your speaking is weak now, so I'd recommend conversation first."),
          L("学生", f"わかりました。{R('会話','かいわ')}から {R('始','はじ')}めます。", "I see. I'll start with conversation."),
        ],
        questions=[
          {"prompt":"Which class will the student take first?","choices":["Writing","Conversation","Both at once","Neither"],
           "answerIndex":1,"explain":"話す力が弱いので、まず会話から。"},
          {"prompt":"Why does the student want both eventually?","choices":["To pass a test","To work in Japan","To teach","To travel"],
           "answerIndex":1,"explain":"将来、日本で働きたいから。"},
        ])

    add(slug="n2-togo-pet-decide", jlpt="N2", listeningType="統合理解", minutes=4,
        title="Deciding on a Pet", titleJa="ペットを決める",
        summary="A family discusses getting a pet. Answer about the decision.",
        script=[
          L("子", f"{R('犬','いぬ')}を {R('飼','か')}いたい！", "I want to get a dog!"),
          L("母", f"{R('犬','いぬ')}は {R('毎日','まいにち')}の {R('散歩','さんぽ')}が {R('必要','ひつよう')}よ。だれが やるの？", "A dog needs a daily walk. Who'll do it?"),
          L("子", f"ぼくが やる！…でも {R('朝','あさ')}は {R('学校','がっこう')}が…。", "I will! …but in the mornings there's school…"),
          L("父", f"それなら {R('猫','ねこ')}の{R('方','ほう')}が {R('世話','せわ')}が {R('楽','らく')}だよ。{R('留守','るす')}でも {R('大丈夫','だいじょうぶ')}だし。", "Then a cat is easier to care for. It's fine when no one's home."),
          L("子", f"じゃあ、{R('猫','ねこ')}に する。", "Okay, let's get a cat."),
        ],
        questions=[
          {"prompt":"What pet will the family get?","choices":["A dog","A cat","A bird","No pet"],
           "answerIndex":1,"explain":"散歩の世話が難しく、世話が楽な猫に。"},
          {"prompt":"Why not a dog?","choices":["Too expensive","Needs daily walks the child can't manage","Allergies","No space"],
           "answerIndex":1,"explain":"毎日の散歩が必要だが、朝は学校。"},
        ])

    # ═══════════════════════════════ N1 ═══════════════════════════════
    # ── N1 課題理解 ──────────────────────────────────────────────────
    add(slug="n1-task-launch-prep", jlpt="N1", listeningType="課題理解", minutes=4,
        title="Preparing a Product Launch", titleJa="発表会の準備",
        summary="A manager assigns the final task. What must the man do today?",
        script=[
          L("女", f"{R('発表会','はっぴょうかい')}の {R('資料','しりょう')}は もう {R('完成','かんせい')}しましたか。", "Are the materials for the launch finished?"),
          L("男", f"はい。{R('印刷','いんさつ')}も {R('済','す')}んでいます。", "Yes. The printing is done too."),
          L("女", f"では、あとは {R('会場','かいじょう')}の {R('設営','せつえい')}ですね。{R('機材','きざい')}の {R('動作','どうさ')}{R('確認','かくにん')}だけは {R('今日','きょう')}{R('中','じゅう')}に おねがいします。", "Then all that's left is the venue setup. Please at least check the equipment works today."),
          L("男", f"{R('承知','しょうち')}しました。すぐ {R('確認','かくにん')}します。", "Understood. I'll check right away."),
        ],
        questions=[
          {"prompt":"What must the man do today?","choices":["Finish the materials","Print the handouts","Check the equipment works","Book the venue"],
           "answerIndex":2,"explain":"資料も印刷も済み。今日中に機材の動作確認。"},
        ])

    add(slug="n1-task-contract-fix", jlpt="N1", listeningType="課題理解", minutes=4,
        title="Revising a Contract", titleJa="契約書の修正",
        summary="A lawyer points out an issue. What must be changed?",
        script=[
          L("男", f"この {R('契約書','けいやくしょ')}、{R('内容','ないよう')}に {R('問題','もんだい')}は ありますか。", "Are there any problems with this contract's content?"),
          L("女", f"{R('条件','じょうけん')}は {R('妥当','だとう')}です。ただ、{R('支払','しはら')}いの {R('期限','きげん')}が あいまいなので、{R('具体的','ぐたいてき')}な {R('日付','ひづけ')}を {R('明記','めいき')}して ください。", "The terms are reasonable. But the payment deadline is vague, so please clearly state a concrete date."),
          L("男", f"わかりました。{R('日付','ひづけ')}を {R('入','い')}れます。", "Understood. I'll put in a date."),
        ],
        questions=[
          {"prompt":"What must be changed?","choices":["The overall terms","State a concrete payment date","The company name","The signature"],
           "answerIndex":1,"explain":"条件は妥当。支払期限に具体的な日付を明記。"},
        ])

    add(slug="n1-task-research-next", jlpt="N1", listeningType="課題理解", minutes=4,
        title="Next Step in Research", titleJa="研究の次の段階",
        summary="A professor advises a student. What will the student do next?",
        script=[
          L("学生", f"データは {R('集','あつ')}まりました。{R('次','つぎ')}は {R('論文','ろんぶん')}を {R('書','か')}き{R('始','はじ')}めても いいですか。", "I've gathered the data. May I start writing the paper next?"),
          L("先生", f"データの {R('量','りょう')}は {R('十分','じゅうぶん')}ですが、{R('分析','ぶんせき')}が まだ {R('浅','あさ')}い。まず {R('結果','けっか')}を もう{R('一度','いちど')} {R('整理','せいり')}しましょう。", "The data amount is enough, but the analysis is still shallow. First, let's organize the results once more."),
          L("学生", f"わかりました。{R('分析','ぶんせき')}を {R('深','ふか')}めます。", "Understood. I'll deepen the analysis."),
        ],
        questions=[
          {"prompt":"What will the student do next?","choices":["Start writing the paper","Gather more data","Deepen the analysis of results","Submit the thesis"],
           "answerIndex":2,"explain":"データは十分だが分析が浅い。まず結果を整理・分析。"},
        ])

    add(slug="n1-task-budget-cut", jlpt="N1", listeningType="課題理解", minutes=4,
        title="Where to Cut the Budget", titleJa="予算の削減",
        summary="Managers decide where to cut. What will be reduced?",
        script=[
          L("男", f"{R('来年度','らいねんど')}の {R('予算','よさん')}を １{R('割','わり')} {R('削','けず')}る {R('必要','ひつよう')}が あります。", "We need to cut next year's budget by 10%."),
          L("女", f"{R('人件費','じんけんひ')}は {R('削','けず')}りたくないですね。{R('広告費','こうこくひ')}は どうでしょう。", "I don't want to cut labor costs. How about advertising?"),
          L("男", f"{R('広告','こうこく')}は {R('売','う')}り{R('上','あ')}げに {R('直結','ちょっけつ')}します。{R('出張費','しゅっちょうひ')}を {R('見直','みなお')}す{R('方','ほう')}が {R('現実的','げんじつてき')}です。", "Advertising directly affects sales. Reviewing travel expenses is more realistic."),
          L("女", f"では {R('出張費','しゅっちょうひ')}を {R('中心','ちゅうしん')}に {R('削減','さくげん')}しましょう。", "Then let's focus the cuts on travel expenses."),
        ],
        questions=[
          {"prompt":"What will be reduced?","choices":["Labor costs","Advertising costs","Travel expenses","Research costs"],
           "answerIndex":2,"explain":"人件費・広告費は避け、出張費を中心に削減。"},
        ])

    add(slug="n1-task-event-venue", jlpt="N1", listeningType="課題理解", minutes=4,
        title="Finalizing a Venue", titleJa="会場の最終決定",
        summary="Organizers settle on a venue. Which will they use?",
        script=[
          L("女", f"A{R('会場','かいじょう')}は {R('駅','えき')}から {R('近','ちか')}いですが、{R('収容','しゅうよう')}{R('人数','にんずう')}が {R('足','た')}りません。", "Venue A is near the station, but the capacity is insufficient."),
          L("男", f"B{R('会場','かいじょう')}は {R('広','ひろ')}いけど {R('駅','えき')}から {R('遠','とお')}い。シャトルバスを {R('出','だ')}せば {R('解決','かいけつ')}できるのでは？", "Venue B is spacious but far from the station. Couldn't a shuttle bus solve that?"),
          L("女", f"なるほど。{R('人数','にんずう')}が {R('優先','ゆうせん')}ですから、B{R('会場','かいじょう')}で バスを {R('手配','てはい')}しましょう。", "I see. Capacity is the priority, so let's use Venue B and arrange a bus."),
        ],
        questions=[
          {"prompt":"Which venue will they use?","choices":["Venue A, near the station","Venue B, with a shuttle bus","Neither","A third venue"],
           "answerIndex":1,"explain":"人数優先でB会場、バスを手配して距離を解決。"},
        ])

    # ── N1 ポイント理解 ─────────────────────────────────────────────
    add(slug="n1-point-real-reason", jlpt="N1", listeningType="ポイント理解", minutes=4,
        title="The Real Reason", titleJa="本当の理由",
        summary="Listen for the real reason the man is resigning.",
        script=[
          L("女", f"{R('退職','たいしょく')}の {R('理由','りゆう')}は、やはり {R('給料','きゅうりょう')}ですか。", "Is the reason for leaving the pay after all?"),
          L("男", f"いえ、{R('待遇','たいぐう')}に {R('不満','ふまん')}は ありません。ただ、{R('自分','じぶん')}の やりたい {R('仕事','しごと')}と、{R('今','いま')}の {R('業務','ぎょうむ')}が どんどん {R('離','はな')}れていくのが…。", "No, I have no complaints about conditions. It's just that what I want to do and my current work keep drifting apart…"),
        ],
        questions=[
          {"prompt":"What is the real reason he is resigning?","choices":["Low pay","Poor conditions","A gap between his goals and his work","Conflict with coworkers"],
           "answerIndex":2,"explain":"待遇に不満はなく、やりたい仕事と業務が離れていくこと。"},
        ])

    add(slug="n1-point-what-impressed", jlpt="N1", listeningType="ポイント理解", minutes=4,
        title="What Impressed Her", titleJa="感心した点",
        summary="Listen for what most impressed her about the applicant.",
        script=[
          L("男", f"あの {R('候補者','こうほしゃ')}、{R('経歴','けいれき')}が {R('立派','りっぱ')}でしたね。", "That candidate had an impressive background."),
          L("女", f"{R('経歴','けいれき')}も そうですが、{R('予想外','よそうがい')}の {R('質問','しつもん')}にも {R('冷静','れいせい')}に {R('筋道','すじみち')}を {R('立','た')}てて {R('答','こた')}えて いたのが {R('印象的','いんしょうてき')}でした。", "The background too, but what was striking was how calmly and logically they answered even unexpected questions."),
        ],
        questions=[
          {"prompt":"What impressed her most?","choices":["The impressive résumé","Calm, logical answers to unexpected questions","Politeness","Appearance"],
           "answerIndex":1,"explain":"経歴以上に、予想外の質問に冷静・論理的に答えた点。"},
        ])

    add(slug="n1-point-policy-shift", jlpt="N1", listeningType="ポイント理解", minutes=4,
        title="A Shift in Policy", titleJa="方針の転換",
        summary="Listen for how the company's policy is changing.",
        script=[
          L("女", f"{R('来期','らいき')}から、{R('方針','ほうしん')}が {R('変','か')}わるそうですね。", "I hear the policy changes from next term."),
          L("男", f"ええ。これまでは {R('新規','しんき')}の {R('顧客','こきゃく')}を {R('増','ふ')}やすことに {R('力','ちから')}を {R('入','い')}れてきましたが、{R('今後','こんご')}は {R('既存','きそん')}の {R('顧客','こきゃく')}を {R('大切','たいせつ')}に する {R('方向','ほうこう')}に {R('転換','てんかん')}します。", "Yes. Until now we focused on increasing new customers, but from now we'll shift toward valuing existing customers."),
        ],
        questions=[
          {"prompt":"How is the policy changing?","choices":["Focus more on new customers","Shift to valuing existing customers","Cut the sales team","Raise prices"],
           "answerIndex":1,"explain":"新規獲得中心から、既存顧客を大切にする方向へ転換。"},
        ])

    add(slug="n1-point-criticism", jlpt="N1", listeningType="ポイント理解", minutes=4,
        title="A Critic's Main Point", titleJa="批評の要点",
        summary="Listen for the critic's main criticism of the film.",
        script=[
          L("男", f"{R('話題','わだい')}の {R('映画','えいが')}、どうでした？", "The much-talked-about film — how was it?"),
          L("女", f"{R('映像','えいぞう')}は {R('美','うつく')}しいし、{R('俳優','はいゆう')}も {R('熱演','ねつえん')}でした。ただ、{R('話','はなし')}の {R('展開','てんかい')}が {R('急','きゅう')}すぎて、{R('登場人物','とうじょうじんぶつ')}の {R('心','こころ')}の {R('変化','へんか')}が {R('描','えが')}ききれていなかったと {R('思','おも')}います。", "The visuals are beautiful and the actors gave passionate performances. But the plot develops too abruptly, and I think it failed to depict the characters' emotional changes."),
        ],
        questions=[
          {"prompt":"What is the critic's main criticism?","choices":["The visuals were poor","The acting was weak","Abrupt plot left character development thin","It was too long"],
           "answerIndex":2,"explain":"映像・演技は評価。展開が急で心の変化を描けていない。"},
        ])

    add(slug="n1-point-condition", jlpt="N1", listeningType="ポイント理解", minutes=4,
        title="The One Condition", titleJa="唯一の条件",
        summary="Listen for the condition under which she will accept.",
        script=[
          L("男", f"この {R('依頼','いらい')}、お{R('引','ひ')}き{R('受','う')}け いただけますか。", "Would you take on this request?"),
          L("女", f"{R('内容','ないよう')}には {R('興味','きょうみ')}が あります。{R('報酬','ほうしゅう')}も {R('問題','もんだい')}ありません。ただ、{R('締','し')}め{R('切','き')}りを もう {R('一','いっ')}か{R('月','げつ')} {R('延','の')}ばして いただけるなら、お {R('受','う')}けします。", "I'm interested in the content. The pay is fine too. But I'll accept only if you can extend the deadline by one more month."),
        ],
        questions=[
          {"prompt":"Under what condition will she accept?","choices":["Higher pay","A one-month deadline extension","A change of topic","A written contract"],
           "answerIndex":1,"explain":"内容も報酬も問題なし。締め切りを1か月延ばすなら受ける。"},
        ])

    # ── N1 概要理解 ──────────────────────────────────────────────────
    add(slug="n1-gist-remote-work", jlpt="N1", listeningType="概要理解", minutes=4,
        title="A Talk on Work Styles", titleJa="働き方の話",
        summary="A monologue. What is the speaker mainly arguing?",
        script=[
          L("男", f"{R('在宅','ざいたく')}{R('勤務','きんむ')}が {R('広','ひろ')}がり、{R('効率','こうりつ')}が {R('上','あ')}がったという {R('声','こえ')}は {R('多','おお')}い。しかし、{R('同僚','どうりょう')}との {R('何気','なにげ')}ない {R('会話','かいわ')}から {R('生','う')}まれる アイデアが {R('減','へ')}ったという {R('指摘','してき')}も {R('無視','むし')}できません。{R('大切','たいせつ')}なのは、どちらか {R('一方','いっぽう')}ではなく、{R('両者','りょうしゃ')}の {R('長所','ちょうしょ')}を {R('組','く')}み{R('合','あ')}わせる {R('工夫','くふう')}です。", "Many say remote work has spread and raised efficiency. But we can't ignore the point that ideas born from casual conversation with colleagues have decreased. What matters is not one or the other, but devising a way to combine the strengths of both."),
        ],
        questions=[
          {"prompt":"What is the speaker mainly arguing?","choices":["Remote work is always better","Office work is always better","Combine the strengths of both styles","Casual chat wastes time"],
           "answerIndex":2,"explain":"どちらか一方でなく、両者の長所を組み合わせる工夫が大切。"},
        ])

    add(slug="n1-gist-reading-habit", jlpt="N1", listeningType="概要理解", minutes=4,
        title="On Reading", titleJa="読書について",
        summary="A monologue. What is the speaker's main point?",
        script=[
          L("女", f"{R('情報','じょうほう')}は ネットで すぐ {R('手','て')}に {R('入','はい')}る {R('時代','じだい')}です。それでも {R('本','ほん')}を {R('読','よ')}む {R('意味','いみ')}は、{R('知識','ちしき')}を {R('得','え')}ることだけでは ありません。{R('一冊','いっさつ')}の {R('本','ほん')}と じっくり {R('向','む')}き{R('合','あ')}う {R('時間','じかん')}こそが、{R('物事','ものごと')}を {R('深','ふか')}く {R('考','かんが')}える {R('力','ちから')}を {R('育','そだ')}てるのだと {R('思','おも')}います。", "This is an age where information is instantly available online. Still, the meaning of reading books isn't only gaining knowledge. The very time spent engaging deeply with a single book is what cultivates the power to think deeply about things."),
        ],
        questions=[
          {"prompt":"What is the speaker's main point?","choices":["Books are outdated","Reading cultivates deep thinking, not just knowledge","The internet is unreliable","Reading many books fast is best"],
           "answerIndex":1,"explain":"本と向き合う時間が、深く考える力を育てる。"},
        ])

    add(slug="n1-gist-city-plan", jlpt="N1", listeningType="概要理解", minutes=4,
        title="A City Planning Talk", titleJa="まちづくりの話",
        summary="A monologue. What does the speaker emphasize?",
        script=[
          L("男", f"{R('便利','べんり')}さを {R('求','もと')}めて {R('道路','どうろ')}や {R('施設','しせつ')}を {R('整','ととの')}える ことは {R('必要','ひつよう')}です。ですが、{R('住民','じゅうみん')}が {R('本当','ほんとう')}に {R('求','もと')}めているのは、{R('顔','かお')}の {R('見','み')}える つながりや、{R('安心','あんしん')}して {R('暮','く')}らせる {R('環境','かんきょう')}です。{R('便利','べんり')}さと {R('温','あたた')}かさの {R('両立','りょうりつ')}こそ、これからの まちづくりの {R('課題','かだい')}だと {R('言','い')}えるでしょう。", "Developing roads and facilities for convenience is necessary. But what residents truly seek is connection with familiar faces and an environment where they can live with peace of mind. Balancing convenience and warmth is the challenge for future city planning."),
        ],
        questions=[
          {"prompt":"What does the speaker emphasize?","choices":["Convenience above all","Balancing convenience with human warmth","Building more roads","Reducing the population"],
           "answerIndex":1,"explain":"便利さと温かさの両立がこれからの課題。"},
        ])

    add(slug="n1-gist-failure-value", jlpt="N1", listeningType="概要理解", minutes=4,
        title="On Failure", titleJa="失敗の価値",
        summary="A monologue. What is the main message?",
        script=[
          L("女", f"{R('失敗','しっぱい')}は {R('避','さ')}けたいものです。しかし、{R('一度','いちど')}も {R('失敗','しっぱい')}しない {R('人','ひと')}は、{R('挑戦','ちょうせん')}を していない {R('人','ひと')}かもしれません。{R('大切','たいせつ')}なのは {R('失敗','しっぱい')}しない ことではなく、{R('失敗','しっぱい')}から {R('何','なに')}を {R('学','まな')}び、{R('次','つぎ')}に どう {R('生','い')}かすかです。", "Failure is something we want to avoid. But a person who never fails may be a person who isn't taking on challenges. What matters is not avoiding failure, but what you learn from it and how you apply it next time."),
        ],
        questions=[
          {"prompt":"What is the main message?","choices":["Avoid failure at all costs","Failure means you're incapable","What you learn from failure matters most","Never take risks"],
           "answerIndex":2,"explain":"失敗しないことより、失敗から学び次に生かすことが大切。"},
        ])

    add(slug="n1-gist-ai-caution", jlpt="N1", listeningType="概要理解", minutes=4,
        title="On New Technology", titleJa="新しい技術",
        summary="A monologue. What stance does the speaker take?",
        script=[
          L("男", f"{R('新','あたら')}しい {R('技術','ぎじゅつ')}は、{R('暮','く')}らしを {R('豊','ゆた')}かに する {R('可能性','かのうせい')}を {R('秘','ひ')}めています。{R('一方','いっぽう')}で、{R('使','つか')}い{R('方','かた')}を {R('誤','あやま')}れば、{R('新','あら')}たな {R('格差','かくさ')}や {R('混乱','こんらん')}を {R('生','う')}む {R('恐','おそ')}れも ある。{R('技術','ぎじゅつ')}そのものを {R('恐','おそ')}れるのではなく、{R('人間','にんげん')}が どう {R('向','む')}き{R('合','あ')}うかが {R('問','と')}われているのです。", "New technology holds the potential to enrich our lives. On the other hand, misused, it risks creating new disparities and confusion. Rather than fearing the technology itself, what's being questioned is how humans engage with it."),
        ],
        questions=[
          {"prompt":"What stance does the speaker take?","choices":["Technology should be banned","Technology is purely good","How humans engage with technology is what matters","Technology should be ignored"],
           "answerIndex":2,"explain":"技術を恐れるのでなく、人間がどう向き合うかが問われる。"},
        ])

    # ── N1 即時応答 ──────────────────────────────────────────────────
    add(slug="n1-quick-humble-praise", jlpt="N1", listeningType="即時応答", minutes=1,
        title="Deflecting Praise", titleJa="ほめられて",
        summary="A superior praises your work highly. Choose the best response.",
        script=[ L("A", f"{R('今回','こんかい')}の {R('成果','せいか')}は、{R('君','きみ')}の {R('力','ちから')}が {R('大','おお')}きいよ。", "This result owes a great deal to your ability.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["とんでもないです。皆さんのおかげです。","はい、そうです。","それは残念ですね。"],
           "choiceFurigana":[f"とんでもないです。{R('皆','みな')}さんのおかげです。","はい、そうです。",f"それは{R('残念','ざんねん')}ですね。"],
           "choiceGloss":["Not at all. It's thanks to everyone.","Yes, that's right.","That's a shame."],
           "answerIndex":0,"explain":"過度なほめには謙遜「とんでもないです」。"},
        ])

    add(slug="n1-quick-indirect-no", jlpt="N1", listeningType="即時応答", minutes=1,
        title="A Difficult Request", titleJa="難しい頼み",
        summary="A client makes a hard-to-accept request. Choose the best response.",
        script=[ L("A", f"{R('納期','のうき')}を あと {R('三日','みっか')} {R('早','はや')}めて いただけませんか。", "Could you move the deadline up by three more days?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["持ち帰って検討させていただけますか。","はい、いただきます。","はじめまして。"],
           "choiceFurigana":[f"{R('持','も')}ち{R('帰','かえ')}って{R('検討','けんとう')}させていただけますか。","はい、いただきます。","はじめまして。"],
           "choiceGloss":["May I take it back and consider?","Yes, I'll have some.","Nice to meet you."],
           "answerIndex":0,"explain":"即答できない依頼は「持ち帰って検討」。"},
        ])

    add(slug="n1-quick-condolence", jlpt="N1", listeningType="即時応答", minutes=1,
        title="Hearing Sad News", titleJa="お悔やみ",
        summary="A colleague shares that a relative passed away. Choose the best response.",
        script=[ L("A", f"{R('実','じつ')}は {R('先週','せんしゅう')}、{R('祖母','そぼ')}が {R('亡','な')}くなりまして。", "Actually, my grandmother passed away last week.") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["それはご愁傷さまです。お力落としのないように。","おめでとうございます。","よかったですね。"],
           "choiceFurigana":[f"それはご{R('愁傷','しゅうしょう')}さまです。お{R('力','ちから')}{R('落','お')}としのないように。","おめでとうございます。","よかったですね。"],
           "choiceGloss":["My condolences. Please take care of yourself.","Congratulations.","That's great."],
           "answerIndex":0,"explain":"訃報には「ご愁傷さまです」。"},
        ])

    add(slug="n1-quick-tactful-doubt", jlpt="N1", listeningType="即時応答", minutes=1,
        title="Expressing Doubt Tactfully", titleJa="やんわり疑問を伝える",
        summary="A colleague proposes a risky plan. Choose the best tactful response.",
        script=[ L("A", f"この {R('案','あん')}で {R('一気','いっき')}に {R('進','すす')}めましょう。{R('問題','もんだい')}ないですよね？", "Let's push ahead all at once with this plan. No problems, right?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["念のため、リスクも確認してからにしませんか。","はい、いただきます。","どういたしまして。"],
           "choiceFurigana":[f"{R('念','ねん')}のため、リスクも{R('確認','かくにん')}してからにしませんか。","はい、いただきます。","どういたしまして。"],
           "choiceGloss":["Just in case, shall we check the risks first?","Yes, I'll have some.","You're welcome."],
           "answerIndex":0,"explain":"やんわり疑問を示す「念のため確認してから」。"},
        ])

    add(slug="n1-quick-accept-responsibility", jlpt="N1", listeningType="即時応答", minutes=1,
        title="Taking Responsibility", titleJa="責任を引き受ける",
        summary="A problem occurred on your watch. Choose the best response.",
        script=[ L("A", f"この {R('件','けん')}、{R('誰','だれ')}の {R('担当','たんとう')}でしたか。", "Whose responsibility was this matter?") ],
        questions=[
          {"prompt":"Best response?",
           "choices":["私の担当です。すぐに対応いたします。","知りません。","おつかれさまです。"],
           "choiceFurigana":[f"{R('私','わたし')}の{R('担当','たんとう')}です。すぐに{R('対応','たいおう')}いたします。",f"{R('知','し')}りません。","おつかれさまです。"],
           "choiceGloss":["It's mine. I'll handle it right away.","I don't know.","Good work."],
           "answerIndex":0,"explain":"責任を認め対応を申し出る「私の担当です」。"},
        ])

    # ── N1 統合理解 ──────────────────────────────────────────────────
    add(slug="n1-togo-office-move", jlpt="N1", listeningType="統合理解", minutes=5,
        title="Debating an Office Move", titleJa="移転をめぐる議論",
        summary="Executives debate relocating. Answer about the decision.",
        script=[
          L("男A", f"{R('都心','としん')}の {R('家賃','やちん')}は {R('高','たか')}すぎます。{R('郊外','こうがい')}へ {R('移','うつ')}せば {R('経費','けいひ')}を {R('大幅','おおはば')}に {R('減','へ')}らせます。", "Downtown rent is too high. Moving to the suburbs would cut costs significantly."),
          L("女", f"ですが、{R('取引先','とりひきさき')}の {R('多','おお')}くは {R('都心','としん')}に あります。{R('移転','いてん')}で {R('信用','しんよう')}を {R('失','うしな')}う {R('恐','おそ')}れは？", "But many of our clients are downtown. Isn't there a risk of losing trust by relocating?"),
          L("男B", f"{R('全部','ぜんぶ')}{R('移','うつ')}す {R('必要','ひつよう')}は ありません。{R('営業','えいぎょう')}は {R('都心','としん')}に {R('小','ちい')}さな {R('拠点','きょてん')}を {R('残','のこ')}し、{R('残','のこ')}りを {R('郊外','こうがい')}へ。", "We don't need to move everything. Keep a small sales base downtown and move the rest to the suburbs."),
          L("女", f"それなら {R('経費','けいひ')}も {R('抑','おさ')}えられ、{R('取引先','とりひきさき')}との {R('関係','かんけい')}も {R('保','たも')}てますね。", "Then we could hold down costs and keep client relations too."),
          L("男A", f"では、その {R('案','あん')}で {R('進','すす')}めましょう。", "Then let's proceed with that plan."),
        ],
        questions=[
          {"prompt":"What did they decide?","choices":["Move everything to the suburbs","Keep a sales base downtown, move the rest","Stay downtown entirely","Postpone the decision"],
           "answerIndex":1,"explain":"営業は都心に拠点を残し、残りを郊外へ。"},
          {"prompt":"What was the woman's main concern?","choices":["Employee commutes","Losing client trust","Office size","Parking"],
           "answerIndex":1,"explain":"取引先が都心に多く、信用を失う恐れを心配。"},
        ])

    add(slug="n1-togo-policy-welfare", jlpt="N1", listeningType="統合理解", minutes=5,
        title="A Welfare Policy Debate", titleJa="福利厚生の議論",
        summary="A committee debates a new benefit. Answer about the outcome.",
        script=[
          L("男", f"{R('社員','しゃいん')}の ために {R('食事','しょくじ')}{R('補助','ほじょ')}を {R('導入','どうにゅう')}しては どうでしょう。", "How about introducing a meal subsidy for employees?"),
          L("女A", f"いい {R('案','あん')}ですが、{R('在宅','ざいたく')}の {R('社員','しゃいん')}には {R('恩恵','おんけい')}が ありません。{R('不公平','ふこうへい')}では？", "A good idea, but remote employees wouldn't benefit. Isn't that unfair?"),
          L("女B", f"では、{R('食事','しょくじ')}{R('補助','ほじょ')}ではなく、{R('使','つか')}い{R('道','みち')}を {R('問','と')}わない {R('手当','てあて')}に すれば、{R('全員','ぜんいん')}が {R('公平','こうへい')}に {R('受','う')}け{R('取','と')}れます。", "Then instead of a meal subsidy, a flexible allowance with no restrictions would let everyone receive it fairly."),
          L("男", f"なるほど。{R('全員','ぜんいん')}{R('対象','たいしょう')}の {R('手当','てあて')}なら {R('納得','なっとく')}が {R('得','え')}られそうです。", "I see. An allowance for everyone would likely win acceptance."),
        ],
        questions=[
          {"prompt":"What will they introduce?","choices":["A meal subsidy only","A flexible allowance for all employees","Nothing","Free transport"],
           "answerIndex":1,"explain":"在宅も含め全員が公平に受け取れる手当にする。"},
          {"prompt":"Why was the meal subsidy rejected?","choices":["Too expensive","It excluded remote employees","Hard to manage","Legal issues"],
           "answerIndex":1,"explain":"在宅社員に恩恵がなく不公平だから。"},
        ])

    add(slug="n1-togo-product-direction", jlpt="N1", listeningType="統合理解", minutes=5,
        title="A Product's Direction", titleJa="商品の方向性",
        summary="A team debates targeting. Answer about the decision.",
        script=[
          L("女", f"{R('新商品','しんしょうひん')}は {R('若者','わかもの')}{R('向','む')}けに しますか、{R('高齢者','こうれいしゃ')}{R('向','む')}けに しますか。", "Should the new product target young people or the elderly?"),
          L("男A", f"{R('若者','わかもの')}{R('市場','しじょう')}は {R('競争','きょうそう')}が {R('激','はげ')}しい。{R('高齢者','こうれいしゃ')}{R('向','む')}けは まだ {R('余地','よち')}が あります。", "The youth market is fiercely competitive. The elderly market still has room."),
          L("男B", f"ただ、{R('高齢者','こうれいしゃ')}{R('向','む')}けは {R('操作','そうさ')}の {R('簡単','かんたん')}さが {R('絶対','ぜったい')}{R('条件','じょうけん')}です。{R('開発','かいはつ')}に {R('時間','じかん')}が かかる。", "But for the elderly, ease of use is an absolute requirement. Development will take time."),
          L("女", f"{R('時間','じかん')}が かかっても、{R('競争','きょうそう')}の {R('少','すく')}ない {R('市場','しじょう')}を {R('選','えら')}ぶ {R('価値','かち')}は あります。{R('高齢者','こうれいしゃ')}{R('向','む')}けで {R('進','すす')}めましょう。", "Even if it takes time, there's value in choosing a less competitive market. Let's go with the elderly."),
        ],
        questions=[
          {"prompt":"Which market will they target?","choices":["Young people","The elderly","Both","Neither"],
           "answerIndex":1,"explain":"競争が少なく余地のある高齢者向けを選ぶ。"},
          {"prompt":"What is the key requirement for that market?","choices":["Low price","Ease of use","Stylish design","Fast delivery"],
           "answerIndex":1,"explain":"高齢者向けは操作の簡単さが絶対条件。"},
        ])

    add(slug="n1-togo-school-rule", jlpt="N1", listeningType="統合理解", minutes=5,
        title="A School Rule Review", titleJa="校則の見直し",
        summary="Teachers review a smartphone rule. Answer about the outcome.",
        script=[
          L("男", f"{R('校内','こうない')}での スマホを {R('全面','ぜんめん')}{R('禁止','きんし')}に すべきだという {R('意見','いけん')}が {R('出','で')}ています。", "There's an opinion that smartphones should be completely banned at school."),
          L("女A", f"{R('授業','じゅぎょう')}の {R('妨','さまた')}げに なるのは {R('事実','じじつ')}です。でも、{R('連絡','れんらく')}{R('手段','しゅだん')}として {R('必要','ひつよう')}な {R('生徒','せいと')}も います。", "It's true they disrupt class. But some students need them as a means of contact."),
          L("女B", f"{R('禁止','きんし')}ではなく、{R('授業中','じゅぎょうちゅう')}だけ {R('預','あず')}かる {R('形','かたち')}に しては どうでしょう。", "Rather than a ban, how about collecting them only during class?"),
          L("男", f"それなら {R('授業','じゅぎょう')}に {R('集中','しゅうちゅう')}でき、{R('必要','ひつよう')}な {R('時','とき')}には {R('使','つか')}える。{R('妥当','だとう')}な {R('線','せん')}ですね。", "Then they can focus in class and use them when needed. A reasonable middle ground."),
        ],
        questions=[
          {"prompt":"What did they decide?","choices":["A full ban on smartphones","Collect them only during class","No change","Allow them freely"],
           "answerIndex":1,"explain":"全面禁止でなく、授業中だけ預かる形に。"},
          {"prompt":"Why not a full ban?","choices":["Students need them to contact others","They are too expensive","Parents objected","It's illegal"],
           "answerIndex":0,"explain":"連絡手段として必要な生徒もいるから。"},
        ])

    add(slug="n1-togo-charity-use", jlpt="N1", listeningType="統合理解", minutes=5,
        title="Using Donated Funds", titleJa="寄付金の使い道",
        summary="A nonprofit decides how to use donations. Answer about the decision.",
        script=[
          L("女", f"{R('集','あつ')}まった {R('寄付金','きふきん')}、{R('建物','たてもの')}の {R('修理','しゅうり')}に {R('使','つか')}いますか、{R('人材','じんざい')}の {R('育成','いくせい')}に {R('使','つか')}いますか。", "The donations we collected — should we use them for building repairs or for training people?"),
          L("男A", f"{R('建物','たてもの')}は {R('古','ふる')}いですが、まだ {R('使','つか')}えます。{R('急','いそ')}ぎません。", "The building is old but still usable. It's not urgent."),
          L("男B", f"{R('活動','かつどう')}を {R('続','つづ')}けるには {R('人','ひと')}が {R('要','い')}ります。{R('育成','いくせい')}に {R('投資','とうし')}する {R('方','ほう')}が {R('長','なが')}い{R('目','め')}で {R('見','み')}て {R('効果的','こうかてき')}です。", "Continuing our work requires people. Investing in training is more effective in the long run."),
          L("女", f"{R('賛成','さんせい')}です。{R('修理','しゅうり')}は {R('来年','らいねん')}{R('以降','いこう')}に {R('回','まわ')}し、{R('今年','ことし')}は {R('育成','いくせい')}に {R('充','あ')}てましょう。", "I agree. Let's postpone repairs to next year or later and devote this year to training."),
        ],
        questions=[
          {"prompt":"How will they use the donations this year?","choices":["Building repairs","Training people","Split evenly","Save it all"],
           "answerIndex":1,"explain":"修理は来年以降に回し、今年は育成に充てる。"},
          {"prompt":"Why postpone the repairs?","choices":["No permission","The building is still usable and not urgent","Lack of funds entirely","The building will be sold"],
           "answerIndex":1,"explain":"建物は古いがまだ使え、急がないから。"},
        ])

    add(slug="n5-quick-open-window", jlpt="N5", listeningType="即時応答", minutes=1,
        title="In the Classroom", titleJa="きょうしつで",
        summary="A classmate makes a request. Listen for the action and choose a reply.",
        script=[L("女", f"すみません。まどを {R('開','あ')}けて ください。", "Excuse me. Please open the window.")],
        questions=[{"prompt":"Best response?",
                    "choices":["はい、すぐ あけます。","はい、もう しめました。","いいえ、まどは きれいです。"],
                    "choiceFurigana":["はい、すぐ あけます。","はい、もう しめました。","いいえ、まどは きれいです。"],
                    "choiceGloss":["Of course. I'll open it right away.","Yes, I already closed it.","No, the window is clean."],
                    "answerIndex":0,"explain":"窓を開けるように頼まれたので、「すぐ開けます」が合います。"}])

    add(slug="n4-quick-forgotten-notebook", jlpt="N4", listeningType="即時応答", minutes=1,
        title="Before Class", titleJa="じゅぎょうの前に",
        summary="Listen for what someone forgot and choose a helpful reply.",
        script=[L("男", f"ノートを {R('家','いえ')}に {R('忘','わす')}れて きたんです。{R('紙','かみ')}が あったら、一まい もらえませんか。", "I left my notebook at home. If you have any paper, may I have a sheet?")],
        questions=[{"prompt":"Best response?",
                    "choices":["ええ、どうぞ。","いいえ、ノートは かえしました。","ええ、うちに おいて ください。"],
                    "choiceFurigana":["ええ、どうぞ。","いいえ、ノートは かえしました。","ええ、うちに おいて ください。"],
                    "choiceGloss":["Sure, here you are.","No, I returned the notebook.","Yes, please leave it at my home."],
                    "answerIndex":0,"explain":"頼まれたのはノートを返すことではなく、紙を一枚渡すことです。"}])

    add(slug="n3-quick-check-deadline", jlpt="N3", listeningType="即時応答", minutes=1,
        title="Checking a Deadline", titleJa="いつまで",
        summary="A colleague checks their understanding of a deadline.",
        script=[L("女", f"この{R('書類','しょるい')}、{R('今日','きょう')}{R('中','じゅう')}じゃなくて、{R('明日','あした')}の{R('朝','あさ')}まででいいんですよね。", "This form is due tomorrow morning, rather than by the end of today, right?")],
        questions=[{"prompt":"Best response?",
                    "choices":["はい、明日の朝までに出してください。","はい、今日中に出さなければなりません。","いいえ、明日の午後は休みです。"],
                    "choiceFurigana":[f"はい、{R('明日','あした')}の{R('朝','あさ')}までに{R('出','だ')}してください。",f"はい、{R('今日','きょう')}{R('中','じゅう')}に{R('出','だ')}さなければなりません。",f"いいえ、{R('明日','あした')}の{R('午後','ごご')}は{R('休','やす')}みです。"],
                    "choiceGloss":["Yes, please submit it by tomorrow morning.","Yes, you have to submit it today.","No, tomorrow afternoon is a holiday."],
                    "answerIndex":0,"explain":"「明日の朝まででいい」を肯定する返事は、明日の朝を締め切りとして確認するものです。"}])

    add(slug="n2-quick-distribute-summary", jlpt="N2", listeningType="即時応答", minutes=1,
        title="At the Team Meeting", titleJa="会議の準備",
        summary="Identify what to send and when to send it.",
        script=[L("男", f"{R('会議','かいぎ')}の{R('資料','しりょう')}なんですが、{R('全部','ぜんぶ')}そろうのを{R('待','ま')}たずに、{R('要点','ようてん')}だけでも{R('先','さき')}に{R('送','おく')}ってもらえませんか。", "About the meeting materials, could you send the key points first, without waiting for everything to be ready?")],
        questions=[{"prompt":"Best response?",
                    "choices":["分かりました。まず要点を送ります。","では、全部そろってから送ります。","では、資料が届くまで待ちます。"],
                    "choiceFurigana":[f"{R('分','わ')}かりました。まず{R('要点','ようてん')}を{R('送','おく')}ります。",f"では、{R('全部','ぜんぶ')}そろってから{R('送','おく')}ります。",f"では、{R('資料','しりょう')}が{R('届','とど')}くまで{R('待','ま')}ちます。"],
                    "choiceGloss":["Understood. I'll send the key points first.","Then I'll send it when everything is ready.","Then I'll wait until the materials arrive."],
                    "answerIndex":0,"explain":"「待たずに」と「先に」が、全資料の完成前に要点を送るよう求めています。"}])

    add(slug="n1-quick-implicit-objection", jlpt="N1", listeningType="即時応答", minutes=1,
        title="Responding to Feedback", titleJa="提案への反応",
        summary="Recognise the difference between provisional agreement and approval.",
        script=[L("女", f"{R('方針','ほうしん')}{R('自体','じたい')}に{R('異論','いろん')}があるわけじゃないんですが、{R('現場','げんば')}の{R('負担','ふたん')}を{R('確','たし')}かめずに{R('進','すす')}めるのは、どうかと{R('思','おも')}います。", "I don't object to the policy itself, but I have reservations about proceeding without checking the burden on frontline staff.")],
        questions=[{"prompt":"Best response?",
                    "choices":["では、実施前に現場の意見を聞きましょう。","方針に反対なら、提案を取り下げます。","承認を得ましたので、すぐに始めます。"],
                    "choiceFurigana":[f"では、{R('実施','じっし')}{R('前','まえ')}に{R('現場','げんば')}の{R('意見','いけん')}を{R('聞','き')}きましょう。",f"{R('方針','ほうしん')}に{R('反対','はんたい')}なら、{R('提案','ていあん')}を{R('取','と')}り{R('下','さ')}げます。",f"{R('承認','しょうにん')}を{R('得','え')}ましたので、すぐに{R('始','はじ')}めます。"],
                    "choiceGloss":["Then let's ask frontline staff before implementing it.","If you oppose the policy, I'll withdraw the proposal.","We've gained approval, so we'll start immediately."],
                    "answerIndex":0,"explain":"方針には反対していませんが、負担の確認なしに進めることには懸念を示しています。"}])
