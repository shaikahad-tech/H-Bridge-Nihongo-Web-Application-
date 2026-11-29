#!/usr/bin/env python3
"""
Build the JLPT listening (聴解) corpus for N5–N1.

Mirrors build-reading-*.py. Each exercise is a spoken script (dialogue or
monologue) meant to be heard first (transcript hidden), then a comprehension
question. Playback in the app uses the Web Speech API's Japanese voice.

Official 聴解 formats per level (the "complete syllabus"):
  課題理解    task-based comprehension        — all levels
  ポイント理解 point comprehension (a detail)   — all levels
  概要理解    gist / summary                  — N3, N2, N1
  発話表現    utterance: pick what to say     — N5, N4, N3
  即時応答    quick response                  — all levels
  統合理解    integrated (multi-info)          — N2, N1

3 exercises per applicable format per level. Every kanji in the script and in
Japanese answer choices carries furigana and sits at or below its level
(checked here against scripts/kanji_level.py).

Output: data/raw/listening-import.json
"""
import json, re, sys, pathlib, collections
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kanji_level import KLEVEL, ORD, I, KJ, strip_proper

ROOT = pathlib.Path(__file__).resolve().parent.parent

def R(base, rt):
    if not rt:
        return base
    return f"<ruby>{base}<rt>{rt}</rt></ruby>"

def L(speaker, furigana, english):
    return {"speaker": speaker, "furigana": furigana, "english": english}

EX = []
def add(**kw):
    kw.setdefault("questions", [])
    EX.append(kw)

# ═══════════════════════════════ N5 ═══════════════════════════════
# ── N5 課題理解 ──────────────────────────────────────────────────
add(slug="n5-task-shopping", jlpt="N5", listeningType="課題理解", minutes=2,
    title="At the Supermarket", titleJa="スーパーで",
    summary="A couple decides what to buy. What will the man buy?",
    script=[
      L("女", f"{R('牛乳','ぎゅうにゅう')}と パンを {R('買','か')}ってきて。", "Buy milk and bread."),
      L("男", f"うん。{R('卵','たまご')}は？", "Okay. What about eggs?"),
      L("女", f"{R('卵','たまご')}は まだ あるから、いらない。", "We still have eggs, so we don't need them."),
      L("男", f"じゃあ、{R('牛乳','ぎゅうにゅう')}と パンだけ だね。", "Then just milk and bread, right?"),
    ],
    questions=[
      {"prompt":"What will the man buy?","choices":["Milk and eggs","Milk and bread","Bread and eggs","Milk, bread, and eggs"],
       "answerIndex":1,"explain":"卵はまだあるので、牛乳とパンだけ。"},
    ])

add(slug="n5-task-homework", jlpt="N5", listeningType="課題理解", minutes=2,
    title="After Class", titleJa="授業のあとで",
    summary="A teacher tells a student what to do. What will the student do first?",
    script=[
      L("先生", f"テストの まえに、この プリントを {R('読','よ')}んでください。", "Before the test, please read this handout."),
      L("学生", f"はい。{R('宿題','しゅくだい')}も {R('出','だ')}しますか。", "Yes. Should I hand in the homework too?"),
      L("先生", f"{R('宿題','しゅくだい')}は あした{R('出','だ')}して ください。まず プリントですよ。", "Hand in the homework tomorrow. First, the handout."),
    ],
    questions=[
      {"prompt":"What will the student do first?","choices":["Take the test","Read the handout","Hand in homework","Go home"],
       "answerIndex":1,"explain":"まずプリントを読む。宿題は明日。"},
    ])

add(slug="n5-task-meeting-place", jlpt="N5", listeningType="課題理解", minutes=2,
    title="Where to Meet", titleJa="どこで会う",
    summary="Two friends decide where to meet. Where will they meet?",
    script=[
      L("男", f"あした、{R('駅','えき')}の {R('前','まえ')}で {R('会','あ')}おうか。", "Shall we meet in front of the station tomorrow?"),
      L("女", f"{R('駅','えき')}は {R('人','ひと')}が {R('多','おお')}いから、カフェが いいな。", "The station is crowded, so a café would be better."),
      L("男", f"じゃあ、{R('駅','えき')}の ちかくの カフェで。", "Then at the café near the station."),
    ],
    questions=[
      {"prompt":"Where will they meet?","choices":["In front of the station","At a café","At the man's house","At school"],
       "answerIndex":1,"explain":"駅は人が多いので、カフェで会う。"},
    ])

# ── N5 ポイント理解 ─────────────────────────────────────────────
add(slug="n5-point-time", jlpt="N5", listeningType="ポイント理解", minutes=2,
    title="What Time?", titleJa="何時に",
    summary="Listen for the time the movie starts.",
    script=[
      L("女", f"{R('映画','えいが')}は {R('何時','なんじ')}から？", "What time does the movie start?"),
      L("男", f"７{R('時','じ')}からだよ。でも、{R('少','すこ')}し {R('早','はや')}く {R('行','い')}こう。", "From 7. But let's go a little early."),
      L("女", f"じゃあ、６{R('時半','じはん')}に {R('駅','えき')}で。", "Then at 6:30 at the station."),
    ],
    questions=[
      {"prompt":"What time does the movie start?","choices":["6:00","6:30","7:00","7:30"],
       "answerIndex":2,"explain":"映画は7時から。6時半は待ち合わせ。"},
    ])

add(slug="n5-point-why", jlpt="N5", listeningType="ポイント理解", minutes=2,
    title="Why Late?", titleJa="どうして遅れた",
    summary="Listen for why the man was late.",
    script=[
      L("女", f"どうして {R('遅','おく')}れたの？", "Why were you late?"),
      L("男", f"ごめん。{R('電車','でんしゃ')}が {R('止','と')}まって いたんだ。", "Sorry. The train was stopped."),
      L("女", f"そうだったの。たいへんだったね。", "Oh, I see. That was tough."),
    ],
    questions=[
      {"prompt":"Why was the man late?","choices":["He woke up late","The train was stopped","He forgot the time","It was raining"],
       "answerIndex":1,"explain":"電車が止まっていたから。"},
    ])

add(slug="n5-point-how-much", jlpt="N5", listeningType="ポイント理解", minutes=2,
    title="How Much?", titleJa="いくら",
    summary="Listen for the price the customer pays.",
    script=[
      L("店員", f"この かばんは ３０００{R('円','えん')}です。", "This bag is 3,000 yen."),
      L("客", f"{R('高','たか')}いですね。{R('安','やす')}いのは ありますか。", "That's expensive. Do you have a cheaper one?"),
      L("店員", f"こちらは ２０００{R('円','えん')}です。", "This one is 2,000 yen."),
      L("客", f"じゃあ、それを ください。", "Then I'll take that one."),
    ],
    questions=[
      {"prompt":"How much does the customer pay?","choices":["1,000 yen","2,000 yen","3,000 yen","5,000 yen"],
       "answerIndex":1,"explain":"安い方の2,000円のかばんを買う。"},
    ])

# ── N5 発話表現 ─────────────────────────────────────────────────
add(slug="n5-utter-thanks", jlpt="N5", listeningType="発話表現", minutes=1,
    title="Receiving a Gift", titleJa="プレゼントをもらう",
    summary="A friend gives you a present. What do you say?",
    situation=L("ナレーション", f"{R('友','とも')}だちが プレゼントを くれました。{R('何','なん')}と {R('言','い')}いますか。",
                "A friend has given you a present. What do you say?"),
    script=[
      L("ナレーション", f"{R('友','とも')}だちが プレゼントを くれました。", "A friend has given you a present."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["ありがとう。","ごめんなさい。","いただきます。"],
       "choiceFurigana":["ありがとう。","ごめんなさい。","いただきます。"],
       "choiceGloss":["Thank you.","I'm sorry.","(said before eating)"],
       "answerIndex":0,"explain":"プレゼントをもらったら「ありがとう」。"},
    ])

add(slug="n5-utter-enter", jlpt="N5", listeningType="発話表現", minutes=1,
    title="Entering a Room", titleJa="部屋に入る",
    summary="You enter the teacher's room. What do you say?",
    situation=L("ナレーション", f"{R('先生','せんせい')}の {R('部屋','へや')}に {R('入','はい')}ります。{R('何','なん')}と {R('言','い')}いますか。",
                "You are entering the teacher's room. What do you say?"),
    script=[
      L("ナレーション", f"{R('先生','せんせい')}の {R('部屋','へや')}に {R('入','はい')}ります。", "You are entering the teacher's room."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["しつれいします。","おやすみなさい。","いってきます。"],
       "choiceFurigana":["しつれいします。","おやすみなさい。","いってきます。"],
       "choiceGloss":["Excuse me (entering).","Good night.","I'm off (leaving home)."],
       "answerIndex":0,"explain":"部屋に入るときは「失礼します」。"},
    ])

add(slug="n5-utter-order", jlpt="N5", listeningType="発話表現", minutes=1,
    title="At a Restaurant", titleJa="レストランで",
    summary="You want to order coffee. What do you say?",
    situation=L("ナレーション", f"レストランで コーヒーが {R('飲','の')}みたいです。{R('店','みせ')}の {R('人','ひと')}に {R('何','なん')}と {R('言','い')}いますか。",
                "You want to drink coffee at a restaurant. What do you say to the waiter?"),
    script=[
      L("ナレーション", f"コーヒーが {R('飲','の')}みたいです。", "You want to drink coffee."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["コーヒーを ください。","コーヒーは いりません。","コーヒーは どこですか。"],
       "choiceFurigana":["コーヒーを ください。","コーヒーは いりません。","コーヒーは どこですか。"],
       "choiceGloss":["Coffee, please.","I don't need coffee.","Where is the coffee?"],
       "answerIndex":0,"explain":"注文するときは「〜をください」。"},
    ])

# ── N5 即時応答 ─────────────────────────────────────────────────
add(slug="n5-quick-genki", jlpt="N5", listeningType="即時応答", minutes=1,
    title="How Are You?", titleJa="お元気ですか",
    summary="Someone asks how you are. Choose the best response.",
    script=[
      L("A", f"お{R('元気','げんき')}ですか。", "How are you?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["はい、元気です。","いいえ、けっこうです。","どういたしまして。"],
       "choiceFurigana":[f"はい、{R('元気','げんき')}です。","いいえ、けっこうです。","どういたしまして。"],
       "choiceGloss":["Yes, I'm well.","No, thank you.","You're welcome."],
       "answerIndex":0,"explain":"「お元気ですか」には「はい、元気です」。"},
    ])

add(slug="n5-quick-arigatou", jlpt="N5", listeningType="即時応答", minutes=1,
    title="Thank You", titleJa="ありがとう",
    summary="Someone thanks you. Choose the best response.",
    script=[
      L("A", f"てつだって くれて、ありがとう。", "Thanks for helping me."),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["どういたしまして。","はじめまして。","おだいじに。"],
       "choiceFurigana":["どういたしまして。","はじめまして。","おだいじに。"],
       "choiceGloss":["You're welcome.","Nice to meet you.","Take care (get well)."],
       "answerIndex":0,"explain":"お礼には「どういたしまして」。"},
    ])

add(slug="n5-quick-invite", jlpt="N5", listeningType="即時応答", minutes=1,
    title="Shall We Go?", titleJa="行きませんか",
    summary="Someone invites you. Choose the best response.",
    script=[
      L("A", f"{R('一緒','いっしょ')}に {R('昼','ひる')}ごはんを {R('食','た')}べませんか。", "Won't you have lunch with me?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["いいですね。行きましょう。","いいえ、ちがいます。","それは 大変ですね。"],
       "choiceFurigana":[f"いいですね。{R('行','い')}きましょう。","いいえ、ちがいます。","それは たいへんですね。"],
       "choiceGloss":["Sounds good. Let's go.","No, that's wrong.","That's tough."],
       "answerIndex":0,"explain":"さそいには「いいですね。行きましょう」。"},
    ])

# ═══════════════════════════════ N4 ═══════════════════════════════
# ── N4 課題理解 ──────────────────────────────────────────────────
add(slug="n4-task-party", jlpt="N4", listeningType="課題理解", minutes=2,
    title="Party Preparations", titleJa="パーティーの準備",
    summary="Friends divide up party tasks. What will the woman do?",
    script=[
      L("男", f"パーティーの {R('準備','じゅんび')}、{R('手伝','てつだ')}って くれる？", "Can you help with the party preparations?"),
      L("女", f"うん。{R('私','わたし')}は {R('何','なに')}を すればいい？", "Sure. What should I do?"),
      L("男", f"ぼくが {R('料理','りょうり')}を {R('作','つく')}るから、{R('飲','の')}み{R('物','もの')}を {R('買','か')}ってきて。", "I'll make the food, so you buy the drinks."),
      L("女", f"わかった。{R('店','みせ')}で {R('買','か')}ってくるね。", "Got it. I'll buy them at the store."),
    ],
    questions=[
      {"prompt":"What will the woman do?","choices":["Make the food","Buy the drinks","Clean the room","Invite guests"],
       "answerIndex":1,"explain":"男が料理、女が飲み物を買う。"},
    ])

add(slug="n4-task-office", jlpt="N4", listeningType="課題理解", minutes=2,
    title="At the Office", titleJa="会社で",
    summary="A manager gives instructions. What will the man do first?",
    script=[
      L("部長", f"この しょるいを コピーして、{R('田中','たなか')}さんに {R('渡','わた')}して。", "Copy this document and give it to Mr. Tanaka."),
      L("男", f"はい。すぐに コピーします。", "Yes. I'll copy it right away."),
      L("部長", f"あ、その {R('前','まえ')}に、{R('会議室','かいぎしつ')}の {R('電気','でんき')}を つけておいて。", "Oh, before that, turn on the lights in the meeting room."),
    ],
    questions=[
      {"prompt":"What will the man do first?","choices":["Copy the document","Give it to Tanaka","Turn on the meeting room lights","Start the meeting"],
       "answerIndex":2,"explain":"「その前に」会議室の電気をつける。"},
    ])

add(slug="n4-task-hospital", jlpt="N4", listeningType="課題理解", minutes=2,
    title="At the Clinic", titleJa="病院で",
    summary="A nurse gives instructions. What will the patient do next?",
    script=[
      L("看護師", f"では、この {R('紙','かみ')}に {R('名前','なまえ')}を {R('書','か')}いて ください。", "Please write your name on this paper."),
      L("患者", f"はい。{R('書','か')}きました。", "Yes, I've written it."),
      L("看護師", f"ありがとうございます。では、あちらの いすで {R('待','ま')}って いてください。", "Thank you. Now please wait on that chair over there."),
    ],
    questions=[
      {"prompt":"What will the patient do next?","choices":["Write their name","Wait on the chair","See the doctor","Pay money"],
       "answerIndex":1,"explain":"名前を書いた後、いすで待つ。"},
    ])

# ── N4 ポイント理解 ─────────────────────────────────────────────
add(slug="n4-point-weather", jlpt="N4", listeningType="ポイント理解", minutes=2,
    title="Tomorrow's Plan", titleJa="明日の予定",
    summary="Listen for what they will do if it rains.",
    script=[
      L("女", f"あした {R('晴','は')}れたら、{R('公園','こうえん')}へ {R('行','い')}こう。", "If it's sunny tomorrow, let's go to the park."),
      L("男", f"もし {R('雨','あめ')}が {R('降','ふ')}ったら？", "What if it rains?"),
      L("女", f"{R('雨','あめ')}なら、{R('映画','えいが')}を {R('見','み')}に {R('行','い')}こう。", "If it rains, let's go see a movie."),
    ],
    questions=[
      {"prompt":"What will they do if it rains?","choices":["Go to the park","See a movie","Stay home","Go shopping"],
       "answerIndex":1,"explain":"雨なら映画を見に行く。"},
    ])

add(slug="n4-point-lost", jlpt="N4", listeningType="ポイント理解", minutes=2,
    title="Looking for the Key", titleJa="かぎを探す",
    summary="Listen for where the key was found.",
    script=[
      L("男", f"かぎが ないんだ。かばんの {R('中','なか')}に ある？", "I can't find my key. Is it in the bag?"),
      L("女", f"ないよ。{R('机','つくえ')}の {R('上','うえ')}は？", "No. What about on the desk?"),
      L("男", f"あ、あった！いすの {R('下','した')}に {R('落','お')}ちて いた。", "Oh, found it! It had fallen under the chair."),
    ],
    questions=[
      {"prompt":"Where was the key?","choices":["In the bag","On the desk","Under the chair","In his pocket"],
       "answerIndex":2,"explain":"いすの下に落ちていた。"},
    ])

add(slug="n4-point-reason", jlpt="N4", listeningType="ポイント理解", minutes=2,
    title="Not Coming Today", titleJa="今日は来ない",
    summary="Listen for why the friend won't come.",
    script=[
      L("女", f"きょう、{R('山田','やまだ')}さんは {R('来','く')}る？", "Is Mr. Yamada coming today?"),
      L("男", f"いや、{R('来','こ')}ないよ。かぜを ひいたんだって。", "No, he's not. He caught a cold, apparently."),
      L("女", f"そう。{R('心配','しんぱい')}だね。", "I see. That's worrying."),
    ],
    questions=[
      {"prompt":"Why won't Yamada come?","choices":["He's busy with work","He caught a cold","He's traveling","He forgot"],
       "answerIndex":1,"explain":"かぜをひいたから。"},
    ])

# ── N4 発話表現 ─────────────────────────────────────────────────
add(slug="n4-utter-borrow", jlpt="N4", listeningType="発話表現", minutes=1,
    title="Borrowing a Pen", titleJa="ペンを借りる",
    summary="You want to borrow your friend's pen. What do you say?",
    situation=L("ナレーション", f"{R('友','とも')}だちの ペンを {R('借','か')}りたいです。{R('何','なん')}と {R('言','い')}いますか。",
                "You want to borrow your friend's pen. What do you say?"),
    script=[
      L("ナレーション", f"{R('友','とも')}だちの ペンを {R('借','か')}りたいです。", "You want to borrow your friend's pen."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["ペンを 借りてもいい？","ペンを 貸そうか？","ペンを なくした？"],
       "choiceFurigana":[f"ペンを {R('借','か')}りてもいい？",f"ペンを {R('貸','か')}そうか？",f"ペンを なくした？"],
       "choiceGloss":["May I borrow your pen?","Shall I lend you a pen?","Did you lose your pen?"],
       "answerIndex":0,"explain":"借りるときは「借りてもいい？」。"},
    ])

add(slug="n4-utter-help", jlpt="N4", listeningType="発話表現", minutes=1,
    title="Offering Help", titleJa="手伝いを申し出る",
    summary="A person is carrying heavy bags. What do you say?",
    situation=L("ナレーション", f"{R('人','ひと')}が {R('重','おも')}い {R('荷物','にもつ')}を {R('持','も')}って います。{R('何','なん')}と {R('言','い')}いますか。",
                "A person is carrying heavy luggage. What do you say?"),
    script=[
      L("ナレーション", f"{R('人','ひと')}が {R('重','おも')}い {R('荷物','にもつ')}を {R('持','も')}って います。", "A person is carrying heavy luggage."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["お持ちしましょうか。","持って ください。","重かったですね。"],
       "choiceFurigana":[f"お{R('持','も')}ちしましょうか。",f"{R('持','も')}って ください。",f"{R('重','おも')}かったですね。"],
       "choiceGloss":["Shall I carry it for you?","Please carry it.","It was heavy, wasn't it?"],
       "answerIndex":0,"explain":"手伝いを申し出るときは「お持ちしましょうか」。"},
    ])

add(slug="n4-utter-late", jlpt="N4", listeningType="発話表現", minutes=1,
    title="Arriving Late", titleJa="遅刻する",
    summary="You are late for a meeting. What do you say?",
    situation=L("ナレーション", f"{R('会議','かいぎ')}に {R('遅','おく')}れました。{R('何','なん')}と {R('言','い')}いますか。",
                "You are late for the meeting. What do you say?"),
    script=[
      L("ナレーション", f"{R('会議','かいぎ')}に {R('遅','おく')}れました。", "You are late for the meeting."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["遅くなって、すみません。","お先に 失礼します。","おかげさまで。"],
       "choiceFurigana":[f"{R('遅','おそ')}くなって、すみません。",f"お{R('先','さき')}に {R('失礼','しつれい')}します。","おかげさまで。"],
       "choiceGloss":["Sorry for being late.","Excuse me for leaving first.","Thanks to you."],
       "answerIndex":0,"explain":"遅刻したら「遅くなって、すみません」。"},
    ])

# ── N4 即時応答 ─────────────────────────────────────────────────
add(slug="n4-quick-help-offer", jlpt="N4", listeningType="即時応答", minutes=1,
    title="Shall I Help?", titleJa="手伝いましょうか",
    summary="Someone offers to help. Choose the best response.",
    script=[
      L("A", f"{R('手伝','てつだ')}いましょうか。", "Shall I help you?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["ありがとう。お願いします。","いいえ、こちらこそ。","はい、そうです。"],
       "choiceFurigana":[f"ありがとう。おねがいします。","いいえ、こちらこそ。","はい、そうです。"],
       "choiceGloss":["Thanks. Please do.","No, likewise.","Yes, that's right."],
       "answerIndex":0,"explain":"申し出を受けるなら「お願いします」。"},
    ])

add(slug="n4-quick-how-was", jlpt="N4", listeningType="即時応答", minutes=1,
    title="How Was It?", titleJa="どうでしたか",
    summary="Someone asks about your trip. Choose the best response.",
    script=[
      L("A", f"{R('旅行','りょこう')}は どうでしたか。", "How was the trip?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["とても 楽しかったです。","はい、行きます。","三日間です。"],
       "choiceFurigana":[f"とても {R('楽','たの')}しかったです。",f"はい、{R('行','い')}きます。",f"{R('三','みっ')}{R('日間','かかん')}です。"],
       "choiceGloss":["It was a lot of fun.","Yes, I'll go.","Three days."],
       "answerIndex":0,"explain":"「どうでしたか」には感想で答える。"},
    ])

add(slug="n4-quick-permission", jlpt="N4", listeningType="即時応答", minutes=1,
    title="May I?", titleJa="いいですか",
    summary="Someone asks permission. Choose the best response.",
    script=[
      L("A", f"ここに {R('座','すわ')}っても いいですか。", "May I sit here?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["ええ、どうぞ。","いいえ、けっこうです。","おかげさまで。"],
       "choiceFurigana":["ええ、どうぞ。","いいえ、けっこうです。","おかげさまで。"],
       "choiceGloss":["Sure, go ahead.","No, thank you.","Thanks to you."],
       "answerIndex":0,"explain":"許可を求められたら「どうぞ」。"},
    ])


# ═══════════════════════════════ N3 ═══════════════════════════════
# ── N3 課題理解 ──────────────────────────────────────────────────
add(slug="n3-task-restaurant-booking", jlpt="N3", listeningType="課題理解", minutes=3,
    title="Booking a Table", titleJa="予約の電話",
    summary="A man calls to book a table. What will he do?",
    script=[
      L("店員", f"はい、レストランさくらです。", "Hello, this is Restaurant Sakura."),
      L("男", f"{R('金曜日','きんようび')}の {R('夜','よる')}、４{R('人','にん')}で {R('予約','よやく')}したいのですが。", "I'd like to book for four people on Friday evening."),
      L("店員", f"{R('申','もう')}し{R('訳','わけ')}ありません。{R('金曜日','きんようび')}は{R('満席','まんせき')}です。{R('土曜日','どようび')}なら {R('空','あ')}いております。", "I'm sorry. Friday is full. Saturday is available."),
      L("男", f"では、{R('土曜日','どようび')}の ７{R('時','じ')}に お{R('願','ねが')}いします。", "Then, Saturday at 7, please."),
    ],
    questions=[
      {"prompt":"What will the man do?","choices":["Book for Friday","Book for Saturday","Cancel the plan","Call another restaurant"],
       "answerIndex":1,"explain":"金曜は満席なので、土曜7時に予約する。"},
    ])

add(slug="n3-task-museum-route", jlpt="N3", listeningType="課題理解", minutes=3,
    title="Getting to the Museum", titleJa="美術館への行き方",
    summary="A woman asks how to get to the museum. What will she do?",
    script=[
      L("女", f"すみません、{R('美術館','びじゅつかん')}へは どう {R('行','い')}けば いいですか。", "Excuse me, how do I get to the art museum?"),
      L("男", f"バスも ありますが、{R('今','いま')}の {R('時間','じかん')}は {R('道','みち')}が {R('込','こ')}んで います。{R('歩','ある')}いた {R('方','ほう')}が {R('早','はや')}いですよ。", "There's a bus, but the roads are crowded now. Walking is faster."),
      L("女", f"そうですか。じゃあ、{R('歩','ある')}いて {R('行','い')}きます。", "I see. Then I'll walk."),
    ],
    questions=[
      {"prompt":"How will the woman go to the museum?","choices":["By bus","On foot","By taxi","By train"],
       "answerIndex":1,"explain":"道が込んでいるので、歩いた方が早い。"},
    ])

add(slug="n3-task-report-fix", jlpt="N3", listeningType="課題理解", minutes=3,
    title="Fixing the Report", titleJa="レポートの直し",
    summary="A teacher gives feedback. What will the student fix first?",
    script=[
      L("先生", f"レポート、よく {R('書','か')}けて いますね。でも、グラフが {R('少','すこ')}し {R('分','わ')}かりにくいです。", "Your report is well written. But the graph is a little hard to understand."),
      L("学生", f"はい。{R('直','なお')}します。ほかは {R('大丈夫','だいじょうぶ')}ですか。", "Yes. I'll fix it. Is everything else okay?"),
      L("先生", f"ええ。まず グラフを {R('直','なお')}して、もう {R('一度','いちど')}{R('見','み')}せて ください。", "Yes. First fix the graph, then show it to me once more."),
    ],
    questions=[
      {"prompt":"What will the student fix first?","choices":["The title","The graph","The conclusion","The spelling"],
       "answerIndex":1,"explain":"まずグラフを直す。"},
    ])

# ── N3 ポイント理解 ─────────────────────────────────────────────
add(slug="n3-point-cancel-reason", jlpt="N3", listeningType="ポイント理解", minutes=3,
    title="Why It Was Cancelled", titleJa="中止の理由",
    summary="Listen for why the event was cancelled.",
    script=[
      L("女", f"あしたの お{R('祭','まつ')}り、{R('中止','ちゅうし')}に なったんだって。", "I hear tomorrow's festival has been cancelled."),
      L("男", f"えっ、{R('台風','たいふう')}が {R('来','く')}るから？", "What, because a typhoon is coming?"),
      L("女", f"ううん、{R('台風','たいふう')}は {R('関係','かんけい')}ない。{R('道路','どうろ')}の {R('工事','こうじ')}が {R('終','お')}わらないからだって。", "No, the typhoon isn't related. It's because the road construction won't be finished."),
    ],
    questions=[
      {"prompt":"Why was the festival cancelled?","choices":["A typhoon is coming","Road construction isn't finished","Not enough staff","Rain"],
       "answerIndex":1,"explain":"台風は関係ない。道路の工事が終わらないから。"},
    ])

add(slug="n3-point-which-seat", jlpt="N3", listeningType="ポイント理解", minutes=3,
    title="Choosing a Seat", titleJa="席を選ぶ",
    summary="Listen for which seat the woman chooses.",
    script=[
      L("店員", f"{R('窓側','まどがわ')}の {R('席','せき')}と、{R('奥','おく')}の {R('静','しず')}かな {R('席','せき')}、どちらが よろしいですか。", "Would you prefer a window seat or a quiet seat in the back?"),
      L("女", f"そとが {R('見','み')}えるのは いいけど、きょうは {R('仕事','しごと')}を するので…。", "Seeing outside is nice, but today I'll be working, so…"),
      L("店員", f"では、{R('奥','おく')}の {R('席','せき')}に ご{R('案内','あんない')}します。", "Then I'll show you to the back seat."),
    ],
    questions=[
      {"prompt":"Which seat does the woman choose?","choices":["The window seat","The quiet back seat","Outside","She leaves"],
       "answerIndex":1,"explain":"仕事をするので、奥の静かな席。"},
    ])

add(slug="n3-point-change-plan", jlpt="N3", listeningType="ポイント理解", minutes=3,
    title="A Change of Plan", titleJa="予定の変更",
    summary="Listen for what time the meeting will now start.",
    script=[
      L("男", f"{R('会議','かいぎ')}は １０{R('時','じ')}からでしたよね。", "The meeting was from 10, right?"),
      L("女", f"それが、{R('部長','ぶちょう')}の {R('都合','つごう')}で ３０{R('分','ぷん')}{R('遅','おく')}く なりました。", "Actually, due to the manager's schedule, it's been pushed back 30 minutes."),
      L("男", f"じゃあ、１０{R('時半','じはん')}ですね。わかりました。", "So 10:30 then. Understood."),
    ],
    questions=[
      {"prompt":"What time will the meeting now start?","choices":["9:30","10:00","10:30","11:00"],
       "answerIndex":2,"explain":"30分遅くなって10時半。"},
    ])

# ── N3 概要理解 ──────────────────────────────────────────────────
add(slug="n3-gist-library-announce", jlpt="N3", listeningType="概要理解", minutes=3,
    title="A Library Announcement", titleJa="図書館のアナウンス",
    summary="Listen to the announcement. What is it mainly about?",
    script=[
      L("アナウンス", f"{R('本日','ほんじつ')}は ご{R('来館','らいかん')}、ありがとうございます。", "Thank you for visiting today."),
      L("アナウンス", f"{R('閉館','へいかん')}３０{R('分前','ぷんまえ')}に なりました。かりたい {R('本','ほん')}は、お{R('早','はや')}めに {R('受付','うけつけ')}まで お{R('持','も')}ちください。", "It is now 30 minutes before closing. If you wish to borrow books, please bring them to the desk soon."),
      L("アナウンス", f"また、２{R('階','かい')}の {R('席','せき')}は そうじの ため、{R('本日','ほんじつ')}は ご{R('利用','りよう')}に なれません。", "Also, the second-floor seats cannot be used today due to cleaning."),
    ],
    questions=[
      {"prompt":"What is the announcement mainly about?","choices":["A new book sale","Closing soon and today's notices","A lost child","A fire drill"],
       "answerIndex":1,"explain":"閉館前の案内と、今日の利用の注意。"},
    ])

add(slug="n3-gist-cooking-talk", jlpt="N3", listeningType="概要理解", minutes=3,
    title="A Talk About Cooking", titleJa="料理の話",
    summary="Listen to the speaker. What is the main point?",
    script=[
      L("女", f"{R('私','わたし')}は {R('料理','りょうり')}が {R('苦手','にがて')}でした。でも、{R('毎日','まいにち')}{R('続','つづ')}けるうちに、{R('少','すこ')}しずつ {R('上手','じょうず')}に なりました。", "I used to be bad at cooking. But as I kept at it every day, I gradually got better."),
      L("女", f"{R('大切','たいせつ')}なのは、うまく {R('作','つく')}ることよりも、{R('楽','たの')}しんで {R('作','つく')}ることだと {R('思','おも')}います。", "I think what matters is enjoying cooking rather than doing it well."),
    ],
    questions=[
      {"prompt":"What is the speaker's main point?","choices":["Cooking is too hard","Enjoying cooking matters more than skill","Buy ready-made food","Cooking wastes time"],
       "answerIndex":1,"explain":"うまく作るより、楽しんで作ることが大切。"},
    ])

add(slug="n3-gist-station-notice", jlpt="N3", listeningType="概要理解", minutes=3,
    title="A Station Announcement", titleJa="駅のお知らせ",
    summary="Listen to the announcement. What should passengers do?",
    script=[
      L("アナウンス", f"ご{R('案内','あんない')}します。ただいま、{R('事故','じこ')}の ため、{R('電車','でんしゃ')}が {R('遅','おく')}れて おります。", "Attention please. Due to an accident, trains are currently delayed."),
      L("アナウンス", f"お{R('急','いそ')}ぎの {R('方','かた')}は、バスか {R('地下鉄','ちかてつ')}を ご{R('利用','りよう')}ください。ご{R('迷惑','めいわく')}を おかけします。", "Those in a hurry, please use the bus or subway. We apologize for the inconvenience."),
    ],
    questions=[
      {"prompt":"What should passengers in a hurry do?","choices":["Wait for the train","Use the bus or subway","Ask for a refund","Go home"],
       "answerIndex":1,"explain":"お急ぎの方はバスか地下鉄を利用。"},
    ])

# ── N3 発話表現 ─────────────────────────────────────────────────
add(slug="n3-utter-ask-repeat", jlpt="N3", listeningType="発話表現", minutes=1,
    title="Didn't Catch That", titleJa="聞き取れなかった",
    summary="You didn't hear what was said. What do you say?",
    situation=L("ナレーション", f"{R('相手','あいて')}の {R('話','はなし')}が {R('聞','き')}き{R('取','と')}れませんでした。{R('何','なん')}と {R('言','い')}いますか。",
                "You couldn't catch what the other person said. What do you say?"),
    script=[
      L("ナレーション", f"{R('相手','あいて')}の {R('話','はなし')}が {R('聞','き')}き{R('取','と')}れませんでした。", "You couldn't catch what the other person said."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["すみません、もう一度 お願いします。","はい、その通りです。","どうぞ お先に。"],
       "choiceFurigana":[f"すみません、もう{R('一度','いちど')} お{R('願','ねが')}いします。",f"はい、その{R('通','とお')}りです。",f"どうぞ お{R('先','さき')}に。"],
       "choiceGloss":["Sorry, once more please.","Yes, exactly.","After you, please."],
       "answerIndex":0,"explain":"聞き取れないときは「もう一度お願いします」。"},
    ])

add(slug="n3-utter-congrats", jlpt="N3", listeningType="発話表現", minutes=1,
    title="Passing the Exam", titleJa="合格のお祝い",
    summary="Your friend passed the exam. What do you say?",
    situation=L("ナレーション", f"{R('友','とも')}だちが {R('試験','しけん')}に {R('合格','ごうかく')}しました。{R('何','なん')}と {R('言','い')}いますか。",
                "Your friend passed the exam. What do you say?"),
    script=[
      L("ナレーション", f"{R('友','とも')}だちが {R('試験','しけん')}に {R('合格','ごうかく')}しました。", "Your friend passed the exam."),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["おめでとう！","おだいじに。","おつかれさま。"],
       "choiceFurigana":["おめでとう！","おだいじに。","おつかれさま。"],
       "choiceGloss":["Congratulations!","Take care (get well).","Good work / you must be tired."],
       "answerIndex":0,"explain":"合格のお祝いは「おめでとう」。"},
    ])

add(slug="n3-utter-decline", jlpt="N3", listeningType="発話表現", minutes=1,
    title="Politely Declining", titleJa="ていねいに断る",
    summary="You're offered more food but you're full. What do you say?",
    situation=L("ナレーション", f"もう おなかが いっぱいです。「もっと どうぞ」と {R('言','い')}われました。{R('何','なん')}と {R('言','い')}いますか。",
                "You're already full. You're told 'have some more.' What do you say?"),
    script=[
      L("ナレーション", f"おなかが いっぱいで、「もっと どうぞ」と {R('言','い')}われました。", "You're full, and you've been told 'have some more.'"),
    ],
    questions=[
      {"prompt":"What do you say?",
       "choices":["もう けっこうです。ありがとう。","いただきます。","もっと ください。"],
       "choiceFurigana":["もう けっこうです。ありがとう。","いただきます。","もっと ください。"],
       "choiceGloss":["I've had enough, thank you.","(said before eating)","More, please."],
       "answerIndex":0,"explain":"ていねいに断るなら「もうけっこうです」。"},
    ])

# ── N3 即時応答 ─────────────────────────────────────────────────
add(slug="n3-quick-favor", jlpt="N3", listeningType="即時応答", minutes=1,
    title="A Small Favor", titleJa="お願いごと",
    summary="Someone asks a favor. Choose the best response.",
    script=[
      L("A", f"{R('悪','わる')}いけど、この {R('荷物','にもつ')}、ちょっと {R('見','み')}て いて くれない？", "Sorry, but could you keep an eye on this luggage for a bit?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["うん、いいよ。","いいえ、ちがうよ。","おかげさまで。"],
       "choiceFurigana":["うん、いいよ。","いいえ、ちがうよ。","おかげさまで。"],
       "choiceGloss":["Sure, okay.","No, that's wrong.","Thanks to you."],
       "answerIndex":0,"explain":"お願いを受けるなら「うん、いいよ」。"},
    ])

add(slug="n3-quick-apology", jlpt="N3", listeningType="即時応答", minutes=1,
    title="Accepting an Apology", titleJa="謝罪に答える",
    summary="Someone apologizes. Choose the best response.",
    script=[
      L("A", f"きのうは {R('約束','やくそく')}を {R('守','まも')}れなくて、ごめん。", "Sorry I couldn't keep my promise yesterday."),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["ううん、気にしないで。","はい、いただきます。","はじめまして。"],
       "choiceFurigana":[f"ううん、{R('気','き')}にしないで。","はい、いただきます。","はじめまして。"],
       "choiceGloss":["No, don't worry about it.","Yes, thank you (for food).","Nice to meet you."],
       "answerIndex":0,"explain":"謝罪には「気にしないで」。"},
    ])

add(slug="n3-quick-suggestion", jlpt="N3", listeningType="即時応答", minutes=1,
    title="Responding to a Suggestion", titleJa="提案に答える",
    summary="Someone makes a suggestion. Choose the best response.",
    script=[
      L("A", f"{R('疲','つか')}れたね。ちょっと {R('休','やす')}まない？", "We're tired. Shall we take a little break?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["そうだね、そうしよう。","いいえ、けっこうです。","おだいじに。"],
       "choiceFurigana":["そうだね、そうしよう。","いいえ、けっこうです。","おだいじに。"],
       "choiceGloss":["Yeah, let's do that.","No, thank you.","Take care."],
       "answerIndex":0,"explain":"提案に賛成なら「そうしよう」。"},
    ])


# ═══════════════════════════════ N2 ═══════════════════════════════
# ── N2 課題理解 ──────────────────────────────────────────────────
add(slug="n2-task-event-setup", jlpt="N2", listeningType="課題理解", minutes=3,
    title="Setting Up the Event", titleJa="イベントの準備",
    summary="A leader assigns tasks. What will the woman do next?",
    script=[
      L("男", f"じゃあ、{R('準備','じゅんび')}を {R('始','はじ')}めよう。{R('椅子','いす')}を {R('並','なら')}べる {R('係','かかり')}は もう {R('終','お')}わった？", "Let's start preparing. Has the team arranging chairs finished?"),
      L("女", f"はい、{R('終','お')}わりました。{R('次','つぎ')}は {R('何','なに')}を すれば いいですか。", "Yes, done. What should I do next?"),
      L("男", f"じゃあ、{R('受付','うけつけ')}の {R('机','つくえ')}に {R('資料','しりょう')}を {R('置','お')}いて おいて。{R('看板','かんばん')}は {R('僕','ぼく')}が {R('作','つく')}るから。", "Then put the materials on the reception desk. I'll make the sign."),
      L("女", f"わかりました。{R('資料','しりょう')}ですね。", "Understood. The materials, right?"),
    ],
    questions=[
      {"prompt":"What will the woman do next?","choices":["Arrange chairs","Put materials on the reception desk","Make the sign","Greet guests"],
       "answerIndex":1,"explain":"受付の机に資料を置く。看板は男が作る。"},
    ])

add(slug="n2-task-print-trouble", jlpt="N2", listeningType="課題理解", minutes=3,
    title="Printer Trouble", titleJa="コピー機の故障",
    summary="The printer is broken. What will the man do?",
    script=[
      L("女", f"コピー{R('機','き')}が {R('動','うご')}かないんです。{R('紙','かみ')}が {R('詰','つ')}まって いて。", "The copier won't work. The paper is jammed."),
      L("男", f"{R('修理','しゅうり')}を {R('呼','よ')}ぶと {R('時間','じかん')}が かかるね。{R('急','いそ')}ぎの {R('書類','しょるい')}は？", "Calling repair takes time. Are the documents urgent?"),
      L("女", f"はい、{R('午後','ごご')}の {R('会議','かいぎ')}で {R('使','つか')}います。", "Yes, we'll use them in the afternoon meeting."),
      L("男", f"じゃあ、{R('隣','となり')}の {R('部屋','へや')}の コピー{R('機','き')}を {R('使','つか')}おう。{R('僕','ぼく')}が やるよ。", "Then let's use the copier in the next room. I'll do it."),
    ],
    questions=[
      {"prompt":"What will the man do?","choices":["Call for repair","Use the copier next door","Cancel the meeting","Fix the paper jam"],
       "answerIndex":1,"explain":"急ぎなので、隣の部屋のコピー機を使う。"},
    ])

add(slug="n2-task-gift-choice", jlpt="N2", listeningType="課題理解", minutes=3,
    title="Choosing a Gift", titleJa="お土産選び",
    summary="Two colleagues pick a gift. What will they buy?",
    script=[
      L("女", f"{R('部長','ぶちょう')}への お{R('土産','みやげ')}、{R('何','なに')}が いいかな。お{R('菓子','かし')}？お{R('茶','ちゃ')}？", "What should we get the manager as a souvenir? Sweets? Tea?"),
      L("男", f"{R('部長','ぶちょう')}は {R('甘','あま')}い ものが {R('苦手','にがて')}だと {R('聞','き')}いたよ。", "I heard the manager doesn't like sweet things."),
      L("女", f"そうなんだ。じゃあ、お{R('茶','ちゃ')}に しよう。{R('有名','ゆうめい')}な {R('店','みせ')}の が あるよ。", "Oh really. Then let's go with tea. There's one from a famous shop."),
    ],
    questions=[
      {"prompt":"What will they buy?","choices":["Sweets","Tea","A cake","Nothing"],
       "answerIndex":1,"explain":"部長は甘い物が苦手なので、お茶にする。"},
    ])

# ── N2 ポイント理解 ─────────────────────────────────────────────
add(slug="n2-point-move-reason", jlpt="N2", listeningType="ポイント理解", minutes=3,
    title="Why She's Moving", titleJa="引っ越しの理由",
    summary="Listen for the main reason she is moving.",
    script=[
      L("男", f"{R('引','ひ')}っ{R('越','こ')}すんだって？{R('会社','かいしゃ')}が {R('遠','とお')}いから？", "I hear you're moving. Because work is far?"),
      L("女", f"それも あるけど、{R('一番','いちばん')}の {R('理由','りゆう')}は、{R('今','いま')}の {R('部屋','へや')}が {R('狭','せま')}くて…。", "That too, but the main reason is that my current room is too small."),
      L("男", f"なるほど。{R('広','ひろ')}い {R('部屋','へや')}が {R('見','み')}つかると いいね。", "I see. I hope you find a bigger place."),
    ],
    questions=[
      {"prompt":"What is her main reason for moving?","choices":["Work is far","Her room is too small","The rent is high","Noisy neighbors"],
       "answerIndex":1,"explain":"一番の理由は、部屋が狭いから。"},
    ])

add(slug="n2-point-complaint", jlpt="N2", listeningType="ポイント理解", minutes=3,
    title="A Customer Complaint", titleJa="客の苦情",
    summary="Listen for what the customer is unhappy about.",
    script=[
      L("店員", f"いらっしゃいませ。どう なさいましたか。", "Welcome. How may I help you?"),
      L("客", f"{R('先週','せんしゅう')}{R('買','か')}った この {R('時計','とけい')}、{R('動','うご')}かなく なったんです。{R('値段','ねだん')}は いいんですが、すぐ {R('壊','こわ')}れて…。", "This watch I bought last week stopped working. The price is fine, but it broke so quickly…"),
      L("店員", f"それは {R('申','もう')}し{R('訳','わけ')}ございません。すぐに {R('新','あたら')}しい ものと お{R('取','と')}り{R('替','か')}えします。", "I'm very sorry. We'll exchange it for a new one right away."),
    ],
    questions=[
      {"prompt":"What is the customer unhappy about?","choices":["The high price","The watch broke quickly","Poor service","The color"],
       "answerIndex":1,"explain":"値段はいいが、すぐ壊れたことが不満。"},
    ])

add(slug="n2-point-schedule-detail", jlpt="N2", listeningType="ポイント理解", minutes=3,
    title="What to Bring", titleJa="持ち物の確認",
    summary="Listen for what participants must bring.",
    script=[
      L("女", f"あしたの {R('見学','けんがく')}、{R('何','なに')}を {R('持','も')}って いけば いい？", "For tomorrow's tour, what should I bring?"),
      L("男", f"{R('弁当','べんとう')}は {R('要','い')}らないよ。{R('向','む')}こうで {R('出','で')}るから。でも、{R('筆記','ひっき')}{R('用具','ようぐ')}は {R('必要','ひつよう')}。", "You don't need a lunch — they'll provide it there. But you need writing tools."),
      L("女", f"じゃあ、ペンと ノートね。わかった。", "So a pen and notebook. Got it."),
    ],
    questions=[
      {"prompt":"What must participants bring?","choices":["A lunch","Writing tools","Money","Nothing"],
       "answerIndex":1,"explain":"弁当は要らない。筆記用具は必要。"},
    ])

# ── N2 概要理解 ──────────────────────────────────────────────────
add(slug="n2-gist-recycling-talk", jlpt="N2", listeningType="概要理解", minutes=3,
    title="A Talk on Recycling", titleJa="リサイクルの話",
    summary="Listen to the talk. What is the speaker mainly saying?",
    script=[
      L("男", f"{R('私','わたし')}たちは {R('毎日','まいにち')}、{R('多','おお')}くの ものを {R('捨','す')}てて います。", "Every day, we throw away a great many things."),
      L("男", f"しかし、その {R('中','なか')}には、まだ {R('使','つか')}える ものも {R('少','すく')}なく ありません。", "But among them are not a few things that can still be used."),
      L("男", f"{R('捨','す')}てる {R('前','まえ')}に、もう {R('一度','いちど')}{R('考','かんが')}える。それだけで、ごみは {R('大','おお')}きく {R('減','へ')}らせるのです。", "Thinking once more before throwing something away — just that can greatly reduce waste."),
    ],
    questions=[
      {"prompt":"What is the speaker mainly saying?","choices":["Recycling is expensive","Reconsidering before discarding reduces waste","Buy less","Garbage is unavoidable"],
       "answerIndex":1,"explain":"捨てる前に考えるだけで、ごみを減らせる。"},
    ])

add(slug="n2-gist-health-radio", jlpt="N2", listeningType="概要理解", minutes=3,
    title="A Health Segment", titleJa="健康の話",
    summary="Listen to the segment. What is the main advice?",
    script=[
      L("女", f"{R('健康','けんこう')}の ために、{R('激','はげ')}しい {R('運動','うんどう')}を {R('始','はじ')}める {R('人','ひと')}が います。", "For their health, some people start intense exercise."),
      L("女", f"でも、{R('急','きゅう')}に {R('無理','むり')}を すると、かえって {R('体','からだ')}を {R('痛','いた')}めて しまいます。", "But suddenly overdoing it can actually hurt the body."),
      L("女", f"{R('大切','たいせつ')}なのは、{R('軽','かる')}い {R('運動','うんどう')}を {R('毎日','まいにち')}{R('続','つづ')}けること。それが {R('一番','いちばん')}の {R('近道','ちかみち')}です。", "What matters is continuing light exercise every day. That's the best shortcut."),
    ],
    questions=[
      {"prompt":"What is the main advice?","choices":["Do intense exercise","Continue light exercise daily","Don't exercise","Exercise once a week"],
       "answerIndex":1,"explain":"軽い運動を毎日続けることが一番の近道。"},
    ])

add(slug="n2-gist-shop-policy", jlpt="N2", listeningType="概要理解", minutes=3,
    title="A Store Announcement", titleJa="店内アナウンス",
    summary="Listen to the announcement. What is it mainly about?",
    script=[
      L("アナウンス", f"ご{R('来店','らいてん')}、まことに ありがとうございます。", "Thank you very much for visiting our store."),
      L("アナウンス", f"{R('本日','ほんじつ')}より、レジ{R('袋','ぶくろ')}が {R('有料','ゆうりょう')}と なりました。１{R('枚','まい')}３{R('円','えん')}です。", "From today, shopping bags are no longer free. They are 3 yen each."),
      L("アナウンス", f"{R('環境','かんきょう')}の ため、マイバッグの ご{R('利用','りよう')}に ご{R('協力','きょうりょく')}ください。", "For the environment, please cooperate by using your own bag."),
    ],
    questions=[
      {"prompt":"What is the announcement mainly about?","choices":["A sale","Shopping bags now cost money","New opening hours","A lost item"],
       "answerIndex":1,"explain":"レジ袋が有料になった、というお知らせ。"},
    ])

# ── N2 即時応答 ─────────────────────────────────────────────────
add(slug="n2-quick-offer-decline", jlpt="N2", listeningType="即時応答", minutes=1,
    title="Turning Down Help", titleJa="申し出を断る",
    summary="Someone offers to carry your bag. Choose the best response.",
    script=[
      L("A", f"{R('重','おも')}そうですね。{R('持','も')}ちましょうか。", "That looks heavy. Shall I carry it?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["いえ、大丈夫です。ありがとうございます。","はい、そうしてください、と言えません。","おかげさまで、元気です。"],
       "choiceFurigana":[f"いえ、{R('大丈夫','だいじょうぶ')}です。ありがとうございます。",f"はい、そうしてください、と{R('言','い')}えません。",f"おかげさまで、{R('元気','げんき')}です。"],
       "choiceGloss":["No, I'm fine. Thank you.","(unnatural)","Thanks to you, I'm well."],
       "answerIndex":0,"explain":"やんわり断るなら「大丈夫です。ありがとうございます」。"},
    ])

add(slug="n2-quick-confirm", jlpt="N2", listeningType="即時応答", minutes=1,
    title="Confirming a Detail", titleJa="確認する",
    summary="A colleague checks a deadline with you. Choose the best response.",
    script=[
      L("A", f"この {R('資料','しりょう')}、あさってまでに {R('出','だ')}せば いいんですよね？", "I should submit these materials by the day after tomorrow, right?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["ええ、それで お願いします。","いいえ、こちらこそ。","もう出しました、と聞きました。"],
       "choiceFurigana":[f"ええ、それで お{R('願','ねが')}いします。","いいえ、こちらこそ。",f"もう{R('出','だ')}しました、と{R('聞','き')}きました。"],
       "choiceGloss":["Yes, that's fine, thanks.","No, likewise.","(unnatural here)"],
       "answerIndex":0,"explain":"確認に同意するなら「ええ、それでお願いします」。"},
    ])

add(slug="n2-quick-sympathy", jlpt="N2", listeningType="即時応答", minutes=1,
    title="Showing Sympathy", titleJa="同情する",
    summary="A colleague says they worked all night. Choose the best response.",
    script=[
      L("A", f"きのう、{R('徹夜','てつや')}で {R('仕事','しごと')}したんだ。", "I pulled an all-nighter working yesterday."),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["それは大変でしたね。","おめでとうございます。","はじめまして。"],
       "choiceFurigana":[f"それは{R('大変','たいへん')}でしたね。","おめでとうございます。","はじめまして。"],
       "choiceGloss":["That must have been tough.","Congratulations.","Nice to meet you."],
       "answerIndex":0,"explain":"苦労話には「それは大変でしたね」。"},
    ])

# ── N2 統合理解 ──────────────────────────────────────────────────
add(slug="n2-togo-trip-plan", jlpt="N2", listeningType="統合理解", minutes=4,
    title="Planning a Trip Together", titleJa="旅行の相談",
    summary="Three people discuss a trip. Answer about their decision.",
    script=[
      L("男A", f"{R('夏','なつ')}の {R('旅行','りょこう')}、{R('海','うみ')}と {R('山','やま')}、どっちが いい？", "For the summer trip, sea or mountains?"),
      L("女", f"{R('私','わたし')}は {R('海','うみ')}が いいな。{R('泳','およ')}ぎたい。", "I'd like the sea. I want to swim."),
      L("男B", f"でも {R('夏','なつ')}の {R('海','うみ')}は {R('人','ひと')}が {R('多','おお')}いよ。{R('山','やま')}なら {R('涼','すず')}しいし、{R('静','しず')}かだ。", "But the summer sea is crowded. The mountains are cool and quiet."),
      L("女", f"それも そうね。じゃあ、{R('今年','ことし')}は {R('山','やま')}に して、{R('海','うみ')}は {R('来年','らいねん')}に しよう。", "True. Then let's do the mountains this year and the sea next year."),
      L("男A", f"{R('決','き')}まりだね。", "That settles it."),
    ],
    questions=[
      {"prompt":"Where will they go this year?","choices":["The sea","The mountains","Both","Neither"],
       "answerIndex":1,"explain":"今年は山、海は来年。"},
      {"prompt":"Why did they decide against the sea this year?","choices":["Too expensive","It's crowded in summer","Too far","Bad weather"],
       "answerIndex":1,"explain":"夏の海は人が多いから。"},
    ])

add(slug="n2-togo-phone-plan", jlpt="N2", listeningType="統合理解", minutes=4,
    title="Choosing a Phone Plan", titleJa="料金プランを選ぶ",
    summary="A clerk explains plans; a couple decides. Answer about their choice.",
    script=[
      L("店員", f"プランは {R('三','みっ')}つ あります。{R('安','やす')}い プランは {R('通話','つうわ')}が {R('少','すく')}なめ、{R('高','たか')}い プランは {R('使','つか')}い{R('放題','ほうだい')}です。", "There are three plans. The cheap one has limited calls; the expensive one is unlimited."),
      L("男", f"ぼくは あまり {R('電話','でんわ')}しないから、{R('安','やす')}いので いいよ。", "I don't call much, so the cheap one is fine for me."),
      L("女", f"でも {R('私','わたし')}は {R('仕事','しごと')}で よく {R('使','つか')}うの。{R('二人','ふたり')}{R('別々','べつべつ')}の プランは できますか。", "But I use it a lot for work. Can we have separate plans?"),
      L("店員", f"はい、できます。", "Yes, you can."),
      L("女", f"じゃあ、{R('私','わたし')}は {R('使','つか')}い{R('放題','ほうだい')}、{R('彼','かれ')}は {R('安','やす')}い プランで。", "Then unlimited for me, and the cheap plan for him."),
    ],
    questions=[
      {"prompt":"What does the woman choose?","choices":["The cheap plan","The unlimited plan","No plan","The same as the man"],
       "answerIndex":1,"explain":"仕事でよく使うので使い放題。"},
      {"prompt":"What does the man choose?","choices":["The cheap plan","The unlimited plan","Two plans","He doesn't decide"],
       "answerIndex":0,"explain":"あまり電話しないので安いプラン。"},
    ])

add(slug="n2-togo-class-pick", jlpt="N2", listeningType="統合理解", minutes=4,
    title="Picking a Class", titleJa="講座を決める",
    summary="A staff member describes classes; a student decides. Answer about the choice.",
    script=[
      L("係", f"{R('土曜日','どようび')}は {R('絵','え')}の クラス、{R('日曜日','にちようび')}は {R('写真','しゃしん')}の クラスが あります。", "Saturday has a painting class; Sunday has a photography class."),
      L("学生", f"{R('両方','りょうほう')}{R('興味','きょうみ')}が あるんですが、{R('土曜日','どようび')}は アルバイトが あって…。", "I'm interested in both, but I have a part-time job on Saturdays…"),
      L("係", f"それなら、{R('日曜日','にちようび')}の {R('写真','しゃしん')}の クラスは いかがですか。{R('初心者','しょしんしゃ')}も {R('大丈夫','だいじょうぶ')}ですよ。", "In that case, how about Sunday's photography class? Beginners are welcome."),
      L("学生", f"じゃあ、それに します。", "Then I'll go with that."),
    ],
    questions=[
      {"prompt":"Which class does the student pick?","choices":["Saturday painting","Sunday photography","Both","Neither"],
       "answerIndex":1,"explain":"土曜はアルバイトがあるので、日曜の写真クラス。"},
      {"prompt":"Why not the painting class?","choices":["No interest","A Saturday part-time job","Too expensive","It's full"],
       "answerIndex":1,"explain":"土曜日はアルバイトがあるから。"},
    ])

# ═══════════════════════════════ N1 ═══════════════════════════════
# ── N1 課題理解 ──────────────────────────────────────────────────
add(slug="n1-task-project-reassign", jlpt="N1", listeningType="課題理解", minutes=3,
    title="Reassigning a Project", titleJa="担当の見直し",
    summary="A manager reorganizes work. What will the man do?",
    script=[
      L("課長", f"{R('来月','らいげつ')}の {R('企画','きかく')}だが、{R('人手','ひとで')}が {R('足','た')}りない。{R('田中','たなか')}くん、{R('資料','しりょう')}{R('作','さく')}りを {R('手伝','てつだ')}って もらえるか。", "About next month's project — we're short-handed. Tanaka, could you help with making the materials?"),
      L("男", f"はい。ただ、{R('今','いま')}の {R('調査','ちょうさ')}が {R('来週','らいしゅう')}までに あります。", "Yes. Though I have my current survey due next week."),
      L("課長", f"{R('調査','ちょうさ')}は {R('鈴木','すずき')}くんに {R('回','まわ')}すよ。{R('君','きみ')}は {R('資料','しりょう')}に {R('集中','しゅうちゅう')}して くれ。", "I'll pass the survey to Suzuki. You focus on the materials."),
      L("男", f"{R('承知','しょうち')}しました。", "Understood."),
    ],
    questions=[
      {"prompt":"What will the man now focus on?","choices":["The survey","Making the materials","Both tasks","Nothing new"],
       "answerIndex":1,"explain":"調査は鈴木に回り、田中は資料に集中する。"},
    ])

add(slug="n1-task-venue-change", jlpt="N1", listeningType="課題理解", minutes=3,
    title="A Change of Venue", titleJa="会場の変更",
    summary="Staff handle a venue problem. What will the woman do first?",
    script=[
      L("男", f"{R('予定','よてい')}して いた {R('会場','かいじょう')}が {R('使','つか')}えなく なった。{R('参加者','さんかしゃ')}に {R('連絡','れんらく')}しないと。", "The venue we planned can't be used. We have to contact the participants."),
      L("女", f"{R('新','あたら')}しい {R('会場','かいじょう')}は {R('決','き')}まって いるんですか。", "Has the new venue been decided?"),
      L("男", f"いや、まだだ。{R('会場','かいじょう')}が {R('決','き')}まってから {R('連絡','れんらく')}しよう。まず {R('候補','こうほ')}を {R('三','みっ')}つ {R('探','さが')}して くれ。", "No, not yet. Let's contact them after it's decided. First, find three candidates."),
      L("女", f"わかりました。すぐ {R('探','さが')}します。", "Understood. I'll look right away."),
    ],
    questions=[
      {"prompt":"What will the woman do first?","choices":["Contact participants","Find three venue candidates","Cancel the event","Book the old venue"],
       "answerIndex":1,"explain":"連絡は会場が決まってから。まず候補を三つ探す。"},
    ])

add(slug="n1-task-budget", jlpt="N1", listeningType="課題理解", minutes=3,
    title="Trimming the Budget", titleJa="予算の見直し",
    summary="A team cuts costs. What will they reduce?",
    script=[
      L("女", f"{R('予算','よさん')}を {R('少','すこ')}し {R('減','へ')}らさないと いけません。{R('広告','こうこく')}と {R('会場','かいじょう')}、どちらを {R('削','けず')}りますか。", "We need to cut the budget a bit. Which do we reduce — advertising or the venue?"),
      L("男", f"{R('会場','かいじょう')}は {R('印象','いんしょう')}に {R('関','かか')}わるから、{R('変','か')}えたく ない。", "The venue affects the impression, so I don't want to change it."),
      L("女", f"では、{R('広告','こうこく')}を {R('減','へ')}らして、その {R('分','ぶん')}、SNSを {R('活用','かつよう')}しましょう。", "Then let's cut advertising and make use of social media instead."),
      L("男", f"それで {R('行','い')}こう。", "Let's go with that."),
    ],
    questions=[
      {"prompt":"What will they reduce?","choices":["The venue cost","The advertising cost","Staff","Nothing"],
       "answerIndex":1,"explain":"会場は変えず、広告を減らしてSNSを活用する。"},
    ])

# ── N1 ポイント理解 ─────────────────────────────────────────────
add(slug="n1-point-decline-reason", jlpt="N1", listeningType="ポイント理解", minutes=3,
    title="Declining an Offer", titleJa="誘いを断る理由",
    summary="Listen for the real reason he declines.",
    script=[
      L("女", f"{R('週末','しゅうまつ')}の {R('登山','とざん')}、{R('一緒','いっしょ')}に どう？", "How about coming mountain climbing this weekend?"),
      L("男", f"{R('行','い')}きたいのは やまやまなんだけど…。じつは、{R('先週','せんしゅう')}{R('足','あし')}を {R('痛','いた')}めて しまって。", "I'd love to, but… actually, I hurt my leg last week."),
      L("女", f"それは {R('無理','むり')}できないね。{R('治','なお')}ったら また {R('誘','さそ')}うよ。", "Then you shouldn't push it. I'll invite you again once it's healed."),
    ],
    questions=[
      {"prompt":"Why does the man decline?","choices":["He's not interested","He hurt his leg","He has work","The weather is bad"],
       "answerIndex":1,"explain":"先週足を痛めたから。"},
    ])

add(slug="n1-point-satisfaction", jlpt="N1", listeningType="ポイント理解", minutes=3,
    title="What He Values Most", titleJa="一番の決め手",
    summary="Listen for what most influenced his decision.",
    script=[
      L("女", f"{R('新','あたら')}しい {R('仕事','しごと')}、{R('給料','きゅうりょう')}が いいから {R('決','き')}めたの？", "Did you take the new job because the salary is good?"),
      L("男", f"それも {R('悪','わる')}く ないけど、{R('一番','いちばん')}は {R('自分','じぶん')}の アイデアを {R('自由','じゆう')}に {R('試','ため')}せる ことかな。", "That's not bad either, but the main thing is being able to freely try out my own ideas."),
      L("女", f"やりがいが {R('大事','だいじ')}なんだね。", "So fulfillment matters most to you."),
    ],
    questions=[
      {"prompt":"What most influenced his decision?","choices":["The high salary","Freedom to try his own ideas","Short commute","Famous company"],
       "answerIndex":1,"explain":"一番は、自分のアイデアを自由に試せること。"},
    ])

add(slug="n1-point-misunderstanding", jlpt="N1", listeningType="ポイント理解", minutes=3,
    title="Clearing Up a Mistake", titleJa="行き違い",
    summary="Listen for what actually caused the problem.",
    script=[
      L("男", f"{R('資料','しりょう')}が {R('届','とど')}いて いないと {R('言','い')}われたよ。{R('送','おく')}り{R('忘','わす')}れた？", "I was told the materials hadn't arrived. Did you forget to send them?"),
      L("女", f"いいえ、{R('確','たし')}かに {R('送','おく')}りました。ただ、{R('宛先','あてさき')}の メールアドレスが {R('一','いち')}{R('文字','もじ')}{R('違','ちが')}って いたようで。", "No, I definitely sent them. It's just that one character in the email address was wrong, it seems."),
      L("男", f"なるほど。じゃあ、{R('送','おく')}り{R('直','なお')}せば いいね。", "I see. Then just resend them."),
    ],
    questions=[
      {"prompt":"What caused the problem?","choices":["She forgot to send","A wrong character in the address","The file was too big","The server was down"],
       "answerIndex":1,"explain":"宛先のアドレスが一文字違っていた。"},
    ])

# ── N1 概要理解 ──────────────────────────────────────────────────
add(slug="n1-gist-lecture-time", jlpt="N1", listeningType="概要理解", minutes=4,
    title="A Lecture on Time", titleJa="時間についての講義",
    summary="Listen to the lecture. What is the main claim?",
    script=[
      L("教授", f"{R('私','わたし')}たちは しばしば、{R('時間','じかん')}が {R('足','た')}りないと {R('感','かん')}じます。", "We often feel that we don't have enough time."),
      L("教授", f"しかし、{R('問題','もんだい')}は {R('時間','じかん')}の {R('長','なが')}さでは なく、{R('何','なに')}に {R('使','つか')}うかを {R('選','えら')}んで いない ことに ある。", "But the problem lies not in the length of time, but in not choosing what to spend it on."),
      L("教授", f"{R('限','かぎ')}られた {R('時間','じかん')}を {R('意識','いしき')}して {R('選','えら')}ぶ。それが {R('豊','ゆた')}かな {R('人生','じんせい')}に つながるのです。", "Consciously choosing how to use limited time — that leads to a rich life."),
    ],
    questions=[
      {"prompt":"What is the professor's main claim?","choices":["We need more hours","Consciously choosing how to use time matters","Time management is impossible","Rest more"],
       "answerIndex":1,"explain":"問題は長さでなく、何に使うかを選ぶこと。"},
    ])

add(slug="n1-gist-art-review", jlpt="N1", listeningType="概要理解", minutes=4,
    title="Reviewing an Exhibition", titleJa="展覧会の感想",
    summary="Listen to the reviewer. What is the overall opinion?",
    script=[
      L("女", f"{R('今回','こんかい')}の {R('展覧会','てんらんかい')}は、{R('有名','ゆうめい')}な {R('作品','さくひん')}こそ {R('少','すく')}ないものの、", "This exhibition has few famous works, but"),
      L("女", f"{R('若','わか')}い {R('作家','さっか')}の {R('新','あたら')}しい {R('試','こころ')}みが {R('数多','かずおお')}く {R('紹介','しょうかい')}されて いました。", "many new attempts by young artists were introduced."),
      L("女", f"{R('派手','はで')}さは ないが、これからの {R('芸術','げいじゅつ')}を {R('感','かん')}じさせる、{R('見','み')}ごたえの ある {R('展示','てんじ')}だったと {R('思','おも')}います。", "It wasn't flashy, but I found it a rewarding exhibition that hinted at the art to come."),
    ],
    questions=[
      {"prompt":"What is the reviewer's overall opinion?","choices":["Disappointing and empty","Not flashy but rewarding and promising","Too crowded","Only for experts"],
       "answerIndex":1,"explain":"派手さはないが、見ごたえがあり、これからの芸術を感じさせる。"},
    ])

add(slug="n1-gist-work-style", jlpt="N1", listeningType="概要理解", minutes=4,
    title="On Changing Work Styles", titleJa="働き方の変化",
    summary="Listen to the commentator. What is the main point?",
    script=[
      L("男", f"{R('在宅勤務','ざいたくきんむ')}が {R('広','ひろ')}がり、{R('働','はたら')}き{R('方','かた')}は {R('大','おお')}きく {R('変','か')}わりました。", "Remote work has spread, and work styles have changed greatly."),
      L("男", f"{R('自由','じゆう')}に なった {R('一方','いっぽう')}で、{R('仕事','しごと')}と {R('生活','せいかつ')}の {R('境目','さかいめ')}が あいまいに なったと {R('感','かん')}じる {R('人','ひと')}も {R('増','ふ')}えて います。", "While gaining freedom, more people feel the boundary between work and life has blurred."),
      L("男", f"これからは、{R('会社','かいしゃ')}{R('任','まか')}せに せず、{R('自分','じぶん')}で {R('区切','くぎ')}りを {R('付','つ')}ける {R('力','ちから')}が {R('求','もと')}められるでしょう。", "From now on, the ability to draw one's own boundaries, rather than leaving it to the company, will be needed."),
    ],
    questions=[
      {"prompt":"What is the commentator's main point?","choices":["Remote work is bad","Workers must set their own boundaries now","Offices should close","Freedom has no downside"],
       "answerIndex":1,"explain":"自分で区切りを付ける力が求められる。"},
    ])

# ── N1 即時応答 ─────────────────────────────────────────────────
add(slug="n1-quick-indirect", jlpt="N1", listeningType="即時応答", minutes=1,
    title="An Indirect Request", titleJa="遠回しな頼み",
    summary="A colleague hints at the cold. Choose the best response.",
    script=[
      L("A", f"この{R('部屋','へや')}、ちょっと {R('冷','ひ')}えますね。", "It's a bit chilly in this room, isn't it?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["エアコンを 止めましょうか。","おかげさまで、暖かいです。","もう帰りました。"],
       "choiceFurigana":[f"エアコンを {R('止','と')}めましょうか。",f"おかげさまで、{R('暖','あたた')}かいです。",f"もう{R('帰','かえ')}りました。"],
       "choiceGloss":["Shall I turn off the AC?","Thanks to you, it's warm.","(They) already left."],
       "answerIndex":0,"explain":"「冷えますね」は遠回しな依頼。エアコンを止める提案が自然。"},
    ])

add(slug="n1-quick-modest", jlpt="N1", listeningType="即時応答", minutes=1,
    title="Responding to Praise", titleJa="ほめられて",
    summary="Someone praises your presentation. Choose the best response.",
    script=[
      L("A", f"{R('先','さき')}ほどの {R('発表','はっぴょう')}、{R('素晴','すば')}らしかったですよ。", "Your presentation just now was wonderful."),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["いえ、まだまだです。ありがとうございます。","はい、そうです。","それは大変でしたね。"],
       "choiceFurigana":["いえ、まだまだです。ありがとうございます。","はい、そうです。",f"それは{R('大変','たいへん')}でしたね。"],
       "choiceGloss":["Oh, I've a long way to go. Thank you.","Yes, that's right.","That must have been tough."],
       "answerIndex":0,"explain":"ほめられたら謙遜して「まだまだです」。"},
    ])

add(slug="n1-quick-hedge", jlpt="N1", listeningType="即時応答", minutes=1,
    title="A Noncommittal Answer", titleJa="あいまいな返事",
    summary="You're pressed for an immediate answer. Choose the best response.",
    script=[
      L("A", f"この{R('件','けん')}、{R('今','いま')}すぐ {R('返事','へんじ')}を いただけますか。", "Could you give me an answer on this matter right now?"),
    ],
    questions=[
      {"prompt":"Best response?",
       "choices":["少し考えさせていただけますか。","はい、いただきます。","はじめまして。"],
       "choiceFurigana":[f"{R('少','すこ')}し{R('考','かんが')}えさせて いただけますか。","はい、いただきます。","はじめまして。"],
       "choiceGloss":["Could you let me think a little?","Yes, I'll have some (food).","Nice to meet you."],
       "answerIndex":0,"explain":"即答を避けるなら「少し考えさせていただけますか」。"},
    ])

# ── N1 統合理解 ──────────────────────────────────────────────────
add(slug="n1-togo-house-decision", jlpt="N1", listeningType="統合理解", minutes=4,
    title="Choosing a House", titleJa="家を決める",
    summary="A couple weighs two houses. Answer about their decision.",
    script=[
      L("男", f"{R('駅','えき')}に {R('近','ちか')}い マンションと、{R('少','すこ')}し {R('遠','とお')}いけど {R('広','ひろ')}い{R('一軒家','いっけんや')}、どっちが いいかな。", "The apartment near the station, or the house that's a bit far but spacious — which is better?"),
      L("女", f"{R('子','こ')}どもが {R('生','う')}まれたら、{R('広','ひろ')}い {R('方','ほう')}が いいと {R('思','おも')}う。{R('庭','にわ')}も あるし。", "Once we have children, I think the spacious one is better. It has a garden too."),
      L("男", f"でも {R('通勤','つうきん')}が {R('毎日','まいにち')}だからな…。{R('駅','えき')}まで バスだと {R('大変','たいへん')}だ。", "But the commute is every day… taking a bus to the station would be tough."),
      L("女", f"{R('自転車','じてんしゃ')}を {R('使','つか')}えば {R('十分','じゅうぶん')}よ。{R('将来','しょうらい')}の ことを {R('考','かんが')}えよう。", "A bicycle would be enough. Let's think about the future."),
      L("男", f"そうだな。{R('広','ひろ')}い {R('方','ほう')}に しよう。", "You're right. Let's go with the spacious one."),
    ],
    questions=[
      {"prompt":"Which house do they choose?","choices":["The apartment near the station","The spacious house","Neither","They can't decide"],
       "answerIndex":1,"explain":"将来を考え、広い一軒家にする。"},
      {"prompt":"How will the man handle the commute?","choices":["By bus","By bicycle to the station","By car","By moving jobs"],
       "answerIndex":1,"explain":"自転車を使えば十分、と決めた。"},
    ])

add(slug="n1-togo-hiring", jlpt="N1", listeningType="統合理解", minutes=4,
    title="A Hiring Discussion", titleJa="採用の話し合い",
    summary="Two interviewers compare candidates. Answer about their choice.",
    script=[
      L("女", f"Aさんは {R('経験','けいけん')}が {R('豊富','ほうふ')}ですが、{R('少','すこ')}し {R('自分','じぶん')}の やり{R('方','かた')}に こだわりますね。", "Candidate A has rich experience but clings a bit to their own way of doing things."),
      L("男", f"Bさんは {R('経験','けいけん')}こそ {R('浅','あさ')}いが、{R('周','まわ')}りと {R('協力','きょうりょく')}する {R('姿勢','しせい')}が ある。", "Candidate B lacks experience but has a cooperative attitude."),
      L("女", f"うちの チームは {R('若','わか')}い {R('人','ひと')}が {R('多','おお')}いから、{R('協調性','きょうちょうせい')}が {R('大事','だいじ')}だと {R('思','おも')}います。", "Our team has many young people, so I think cooperativeness matters."),
      L("男", f"{R('確','たし')}かに。{R('育','そだ')}てる {R('余地','よち')}も ある。Bさんに しよう。", "True. There's also room to develop them. Let's go with B."),
    ],
    questions=[
      {"prompt":"Which candidate do they choose?","choices":["Candidate A","Candidate B","Both","Neither"],
       "answerIndex":1,"explain":"協調性を重視してBさんにする。"},
      {"prompt":"Why did they favor that candidate?","choices":["More experience","A cooperative attitude","Higher education","Lower salary"],
       "answerIndex":1,"explain":"周りと協力する姿勢があるから。"},
    ])

add(slug="n1-togo-policy-debate", jlpt="N1", listeningType="統合理解", minutes=4,
    title="A Neighborhood Meeting", titleJa="町内会の議論",
    summary="Residents discuss a park rule. Answer about the outcome.",
    script=[
      L("男A", f"{R('公園','こうえん')}での ボール{R('遊','あそ')}びを {R('禁止','きんし')}すべきだと {R('思','おも')}います。{R('危','あぶ')}ないので。", "I think ball games in the park should be banned. It's dangerous."),
      L("女", f"でも、{R('子','こ')}どもの {R('遊','あそ')}び{R('場','ば')}を {R('奪','うば')}うのは どうかと。", "But taking away children's play space seems wrong."),
      L("男B", f"{R('全面','ぜんめん')}{R('禁止','きんし')}では なく、{R('時間','じかん')}を {R('決','き')}めては どうでしょう。{R('朝','あさ')}と {R('夕方','ゆうがた')}だけ とか。", "Rather than a total ban, how about setting times? Just morning and evening, say."),
      L("男A", f"それなら {R('賛成','さんせい')}できます。", "I can agree to that."),
      L("女", f"では、その {R('案','あん')}で {R('進','すす')}めましょう。", "Then let's proceed with that proposal."),
    ],
    questions=[
      {"prompt":"What did the residents decide?","choices":["Total ban on ball games","Allow ball games only at set times","No change","Close the park"],
       "answerIndex":1,"explain":"全面禁止でなく、時間を決める案で合意。"},
      {"prompt":"What was the woman's concern?","choices":["Noise","Taking away children's play space","Cost","Cleanliness"],
       "answerIndex":1,"explain":"子どもの遊び場を奪うことを心配した。"},
    ])


from listening_extra import add_extra
add_extra(add, R, L)

from listening_ja import JA, QUICK_PROMPT, UTTER_PROMPT

KANJI_RUN = r"[一-鿿々〆ヶ]+"


def bracket_to_ruby(text):
    """牛乳[ぎゅうにゅう] → <ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>; every kanji must carry a reading."""
    bare = re.sub(KANJI_RUN + r"\[[^\]]+\]", "", text)
    if re.search(KANJI_RUN, bare):
        raise ValueError(f"kanji without a reading: {text}")
    return re.sub("(" + KANJI_RUN + r")\[([^\]]+)\]", lambda m: R(m.group(1), m.group(2)), text)


def plain_of(text):
    return re.sub(r"\[[^\]]*\]", "", text)


def apply_japanese(problems):
    """Japanese questions and options (scripts/listening_ja.py); English kept as a gloss."""
    for p in EX:
        lvl, kind = p["jlpt"], p["listeningType"]
        for qi, q in enumerate(p["questions"]):
            q["promptEn"] = q["prompt"]
            if kind == "発話表現":
                ja, choices = UTTER_PROMPT[lvl], None
            elif kind == "即時応答":
                ja, choices = QUICK_PROMPT[lvl], None
            else:
                entry = JA.get(p["slug"])
                if not entry or len(entry) <= qi:
                    problems.append(f"{p['slug']}: no Japanese for question {qi + 1}")
                    continue
                ja, choices = entry[qi]
            try:
                q["promptFurigana"] = bracket_to_ruby(ja)
                q["prompt"] = plain_of(ja)
                if choices is not None:
                    if len(choices) != len(q["choices"]):
                        problems.append(f"{p['slug']}: {len(choices)} Japanese options for {len(q['choices'])}")
                        continue
                    q["choiceGloss"] = q["choices"]
                    q["choiceFurigana"] = [bracket_to_ruby(c) for c in choices]
                    q["choices"] = [plain_of(c) for c in choices]
            except ValueError as e:
                problems.append(f"{p['slug']}: {e}")
    known = {p["slug"] for p in EX}
    for slug in JA:
        if slug not in known:
            problems.append(f"listening_ja.py: unknown slug {slug}")


def main():
    outpath = ROOT / "data/raw/listening-import.json"
    problems=[]; seen=set(); by=collections.Counter()
    apply_japanese(problems)
    for p in EX:
        by[(p["jlpt"],p["listeningType"])]+=1
        if p["slug"] in seen: problems.append(f"dup slug {p['slug']}")
        seen.add(p["slug"])
        # collect all JP text (script + situation + choiceFurigana)
        texts=[]
        if p.get("situation"): texts.append(p["situation"]["furigana"])
        for ln in p["script"]: texts.append(ln["furigana"])
        for q in p["questions"]:
            if not (0<=q["answerIndex"]<len(q["choices"])): problems.append(f"{p['slug']}: answerIndex")
            if len(set(q["choices"]))!=len(q["choices"]): problems.append(f"{p['slug']}: dup choices")
            for cf in q.get("choiceFurigana",[]) or []: texts.append(cf)
            if q.get("promptFurigana"): texts.append(q["promptFurigana"])
            if re.search(r"[A-Za-z]", q["prompt"]): problems.append(f"{p['slug']}: English question")
        # detect an un-rendered template fragment (a non-f-string with {R(...)})
        for t in texts + [q["prompt"] for q in p["questions"]] + [c for q in p["questions"] for c in q["choices"]]:
            if "{R(" in t: problems.append(f"{p['slug']}: literal template leak: {t}")
        for t in texts:
            if t.count("<ruby>")!=t.count("</ruby>") or t.count("<rt>")!=t.count("</rt>"):
                problems.append(f"{p['slug']}: unbalanced ruby")
            if "<rt></rt>" in t: problems.append(f"{p['slug']}: empty rt")
            for m in re.finditer(r"<ruby>([^<]*)<rt>",t):
                if re.search(r"[A-Za-z]",m.group(1)): problems.append(f"{p['slug']}: latin in ruby: {m.group(1)}")
        # kanji level check
        pi=I[p["jlpt"]]
        joined="".join(re.sub(r"<rt>.*?</rt>","",t).replace("<ruby>","").replace("</ruby>","") for t in texts)
        for k in sorted(set(KJ.findall(strip_proper(joined)))):
            kl=KLEVEL.get(k)
            if kl and I[kl]>pi: problems.append(f"{p['slug']}: above-level kanji {k}({kl})")
    print(f"exercises: {len(EX)}")
    for k in sorted(by): print(f"   {k[0]} {k[1]}: {by[k]}")
    if problems:
        print(f"\n!! PROBLEMS ({len(problems)}):")
        for x in problems: print("  ",x)
    json.dump(EX, open(outpath,"w"), ensure_ascii=False, indent=2)
    print(f"\nwrote {outpath}")
    return 1 if problems else 0

if __name__=="__main__":
    sys.exit(main())
