#!/usr/bin/env python3
"""
Build the JLPT reading-FORMAT corpus (読解 question types) for N5–N1.

The grammar-coverage passages (build-reading-*.py) are all 短文. This script
adds the other official 読解 formats so the Reading room mirrors the real exam:

  中文      medium passages (opinion / explanation)
  長文      long passages (essay / narrative)        — N3, N1
  情報検索   information retrieval (notice / schedule / ad) — all levels
  統合理解   integrated comprehension (compare texts A & B) — N2, N1
  主張理解   argument / editorial (long)                    — N2, N1

3 passages per applicable format per level. Every kanji carries furigana and
must sit at or below its level (enforced by scripts/check-reading-levels.py).

Output: data/raw/reading-import-formats.json
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

def R(base, rt):
    if not rt:
        return base
    return f"<ruby>{base}<rt>{rt}</rt></ruby>"

# Each entry: dict with slug,title,titleJa,jlpt,readingType,minutes,summary,
# paragraphs[],vocabKey[],questions[]; optional paragraphsB,labelA,labelB.
PASSAGES = []

def add(**kw):
    kw.setdefault("grammarPoints", [])
    PASSAGES.append(kw)

# ═══════════════════════════════ N5 ═══════════════════════════════
# ── N5 中文 ──────────────────────────────────────────────────────
add(slug="n5-chubun-my-town", jlpt="N5", readingType="中文", minutes=4,
    title="A Letter About My Town", titleJa="私の町（手紙）",
    summary="A short friendly letter describing where the writer lives.",
    paragraphs=[
      {"furigana": f"リンさん、お{R('元気','げんき')}ですか。{R('私','わたし')}は{R('今','いま')}、{R('小','ちい')}さい{R('町','まち')}に{R('住','す')}んでいます。",
       "english": "Lin, how are you? I now live in a small town."},
      {"furigana": f"{R('駅','えき')}の{R('前','まえ')}に{R('大','おお')}きいスーパーがあります。その{R('となり','')}に{R('本屋','ほんや')}もあります。とても{R('便利','べんり')}です。",
       "english": "In front of the station there's a big supermarket. Next to it there's a bookshop too. It's very convenient."},
      {"furigana": f"{R('日曜日','にちようび')}はよく{R('公園','こうえん')}へ{R('行','い')}きます。{R('公園','こうえん')}は{R('広','ひろ')}くて、{R('花','はな')}が{R('多','おお')}いです。",
       "english": "On weekends I often go to the park. The park is spacious and has many flowers."},
      {"furigana": f"{R('今度','こんど')}、{R('私','わたし')}の{R('町','まち')}に{R('遊','あそ')}びに{R('来','き')}てください。{R('待','ま')}っています。",
       "english": "Please come visit my town sometime. I'll be waiting."},
    ],
    vocabKey=[
      {"word":"住む","reading":"すむ","meaning":"to live, reside"},
      {"word":"便利","reading":"べんり","meaning":"convenient"},
      {"word":"公園","reading":"こうえん","meaning":"park"},
      {"word":"広い","reading":"ひろい","meaning":"spacious, wide"},
      {"word":"今度","reading":"こんど","meaning":"sometime, next time"},
    ],
    questions=[
      {"prompt":"What is next to the supermarket?","choices":["A park","A bookshop","A station","A school"],
       "answerIndex":1,"explain":"スーパーのとなりに本屋もあります。"},
      {"prompt":"When does the writer go to the park?","choices":["Every morning","On weekends","After work","Never"],
       "answerIndex":1,"explain":"週末はよく公園へ行きます。"},
    ])

add(slug="n5-chubun-weekend-diary", jlpt="N5", readingType="中文", minutes=4,
    title="A Weekend Diary", titleJa="週末の日記",
    summary="A diary entry about a simple weekend outing.",
    paragraphs=[
      {"furigana": f"{R('土曜日','どようび')}、{R('友','とも')}だちと{R('映画','えいが')}を{R('見','み')}ました。とてもおもしろかったです。",
       "english": "On Saturday, I watched a movie with a friend. It was very interesting."},
      {"furigana": f"{R('映画','えいが')}の{R('後','あと')}で、{R('店','みせ')}でごはんを{R('食','た')}べました。{R('私','わたし')}はラーメンを{R('食','た')}べました。",
       "english": "After the movie, we ate at a restaurant. I had ramen."},
      {"furigana": f"{R('日曜日','にちようび')}は{R('家','いえ')}で{R('休','やす')}みました。{R('少','すこ')}し{R('本','ほん')}を{R('読','よ')}んで、{R('早','はや')}く{R('寝','ね')}ました。",
       "english": "On Sunday I rested at home. I read a little and went to bed early."},
      {"furigana": f"{R('来週','らいしゅう')}も{R('友','とも')}だちと{R('会','あ')}いたいです。{R('楽','たの')}しい{R('休','やす')}みでした。",
       "english": "I want to meet my friend next week too. It was a fun weekend."},
    ],
    vocabKey=[
      {"word":"土曜日","reading":"どようび","meaning":"Saturday"},
      {"word":"映画","reading":"えいが","meaning":"movie"},
      {"word":"後","reading":"あと","meaning":"after"},
      {"word":"休む","reading":"やすむ","meaning":"to rest"},
      {"word":"来週","reading":"らいしゅう","meaning":"next week"},
    ],
    questions=[
      {"prompt":"What did the writer eat after the movie?","choices":["Sushi","Ramen","Bread","Curry"],
       "answerIndex":1,"explain":"私はラーメンを食べました。"},
      {"prompt":"What did the writer do on Sunday?","choices":["Watched a movie","Met a friend","Rested at home","Went shopping"],
       "answerIndex":2,"explain":"日曜日は家で休みました。"},
    ])

add(slug="n5-chubun-my-week", jlpt="N5", readingType="中文", minutes=4,
    title="My Weekly Schedule", titleJa="私の一週間",
    summary="A student explains their weekly routine.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}は{R('学生','がくせい')}です。{R('月曜日','げつようび')}から{R('金曜日','きんようび')}まで、{R('学校','がっこう')}で{R('日本語','にほんご')}を{R('勉強','べんきょう')}します。",
       "english": "I am a student. From Monday to Friday, I study Japanese at school."},
      {"furigana": f"{R('火曜日','かようび')}と{R('木曜日','もくようび')}は、{R('午後','ごご')}に{R('図書館','としょかん')}で{R('宿題','しゅくだい')}をします。",
       "english": "On Tuesdays and Thursdays, I do homework at the library in the afternoon."},
      {"furigana": f"{R('土曜日','どようび')}は{R('午前','ごぜん')}に{R('買','か')}い{R('物','もの')}をして、{R('午後','ごご')}は{R('友','とも')}だちと{R('会','あ')}います。",
       "english": "On Saturdays I shop in the morning and meet friends in the afternoon."},
      {"furigana": f"{R('日曜日','にちようび')}は{R('何','なに')}もしません。ゆっくり{R('休','やす')}みます。",
       "english": "On Sundays I do nothing. I rest and relax."},
    ],
    vocabKey=[
      {"word":"学生","reading":"がくせい","meaning":"student"},
      {"word":"午後","reading":"ごご","meaning":"afternoon"},
      {"word":"午前","reading":"ごぜん","meaning":"morning (a.m.)"},
      {"word":"図書館","reading":"としょかん","meaning":"library"},
      {"word":"買い物","reading":"かいもの","meaning":"shopping"},
    ],
    questions=[
      {"prompt":"Where does the writer do homework?","choices":["At home","At the library","At school","At a café"],
       "answerIndex":1,"explain":"火曜日と木曜日は図書館で宿題をします。"},
      {"prompt":"What does the writer do on Sunday?","choices":["Studies","Shops","Nothing (rests)","Works"],
       "answerIndex":2,"explain":"日曜日は何もしません。ゆっくり休みます。"},
    ])

# ── N5 情報検索 ─────────────────────────────────────────────────
add(slug="n5-joho-library-hours", jlpt="N5", readingType="情報検索", minutes=3,
    title="Library Hours Notice", titleJa="図書館の時間（お知らせ）",
    summary="Read a library notice and answer when the library is open.",
    paragraphs=[
      {"furigana": f"○○{R('図書館','としょかん')}　　ごあんない",
       "english": "○○ Library — Usage Guide"},
      {"furigana": f"{R('月','げつ')}〜{R('金','きん')}：{R('午前','ごぜん')}９{R('時','じ')}〜{R('午後','ごご')}８{R('時','じ')}",
       "english": "Mon–Fri: 9:00 a.m. – 8:00 p.m."},
      {"furigana": f"{R('土','ど')}・{R('日','にち')}：{R('午前','ごぜん')}９{R('時','じ')}〜{R('午後','ごご')}５{R('時','じ')}",
       "english": "Sat & Sun: 9:00 a.m. – 5:00 p.m."},
      {"furigana": f"{R('毎週','まいしゅう')}{R('水曜日','すいようび')}は{R('休','やす')}みです。{R('本','ほん')}は１{R('人','にん')}１０さつまでです。",
       "english": "Closed every Wednesday. Up to 10 books per person."},
    ],
    vocabKey=[
      {"word":"図書館","reading":"としょかん","meaning":"library"},
      {"word":"本","reading":"ほん","meaning":"book"},
      {"word":"時間","reading":"じかん","meaning":"time, hours"},
      {"word":"毎週","reading":"まいしゅう","meaning":"every week"},
      {"word":"休み","reading":"やすみ","meaning":"closed, holiday"},
    ],
    questions=[
      {"prompt":"On which day is the library closed?","choices":["Monday","Wednesday","Saturday","Sunday"],
       "answerIndex":1,"explain":"毎週水曜日は休みです。"},
      {"prompt":"How late is the library open on Sunday?","choices":["5:00 p.m.","8:00 p.m.","9:00 p.m.","It's closed"],
       "answerIndex":0,"explain":"土・日は午前9時〜午後5時。"},
    ])

add(slug="n5-joho-supermarket-sale", jlpt="N5", readingType="情報検索", minutes=3,
    title="Supermarket Sale Flyer", titleJa="スーパーのセール",
    summary="Read a sale flyer and find what is cheap on which day.",
    paragraphs=[
      {"furigana": f"ABCスーパー　{R('今週','こんしゅう')}のセール",
       "english": "ABC Supermarket — This Week's Sale"},
      {"furigana": f"{R('月曜日','げつようび')}：{R('野菜','やさい')}が{R('安','やす')}いです。",
       "english": "Monday: Vegetables are cheap."},
      {"furigana": f"{R('水曜日','すいようび')}：{R('魚','さかな')}が{R('半分','はんぶん')}のねだんです。",
       "english": "Wednesday: Fish is half price."},
      {"furigana": f"{R('金曜日','きんようび')}：{R('肉','にく')}と{R('卵','たまご')}が{R('安','やす')}いです。{R('午後','ごご')}６{R('時','じ')}からです。",
       "english": "Friday: Meat and eggs are cheap. From 6:00 p.m."},
    ],
    vocabKey=[
      {"word":"今週","reading":"こんしゅう","meaning":"this week"},
      {"word":"野菜","reading":"やさい","meaning":"vegetables"},
      {"word":"半分","reading":"はんぶん","meaning":"half"},
      {"word":"値段","reading":"ねだん","meaning":"price"},
      {"word":"肉","reading":"にく","meaning":"meat"},
    ],
    questions=[
      {"prompt":"You want cheap fish. Which day should you go?","choices":["Monday","Wednesday","Friday","Any day"],
       "answerIndex":1,"explain":"水曜日：魚が半分の値段です。"},
      {"prompt":"From what time is the Friday sale?","choices":["From noon","From 6:00 p.m.","All day","From morning"],
       "answerIndex":1,"explain":"金曜日…午後6時からです。"},
    ])

add(slug="n5-joho-class-notice", jlpt="N5", readingType="情報検索", minutes=3,
    title="Cooking Class Notice", titleJa="料理教室のお知らせ",
    summary="Read a class notice and decide which class fits.",
    paragraphs=[
      {"furigana": f"{R('日本料理','にほんりょうり')}{R('教室','きょうしつ')}のお{R('知','し')}らせ",
       "english": "Japanese Cooking Class Notice"},
      {"furigana": f"A クラス：{R('毎週','まいしゅう')}{R('火曜日','かようび')}　{R('午前','ごぜん')}１０{R('時','じ')}〜　（{R('初','はじ')}めての{R('人','ひと')}）",
       "english": "Class A: every Tuesday, 10:00 a.m. (for beginners)"},
      {"furigana": f"B クラス：{R('毎週','まいしゅう')}{R('土曜日','どようび')}　{R('午後','ごご')}２{R('時','じ')}〜　（{R('上手','じょうず')}な{R('人','ひと')}）",
       "english": "Class B: every Saturday, 2:00 p.m. (for advanced cooks)"},
      {"furigana": f"お{R('金','かね')}：１か{R('月','げつ')}３０００{R('円','えん')}。{R('電話','でんわ')}でもうしこんでください。",
       "english": "Fee: 3,000 yen a month. Please apply by phone."},
    ],
    vocabKey=[
      {"word":"料理","reading":"りょうり","meaning":"cooking"},
      {"word":"教室","reading":"きょうしつ","meaning":"class, classroom"},
      {"word":"初めて","reading":"はじめて","meaning":"for the first time"},
      {"word":"申し込む","reading":"もうしこむ","meaning":"to apply"},
      {"word":"円","reading":"えん","meaning":"yen"},
    ],
    questions=[
      {"prompt":"A beginner who is free on Tuesday mornings should take…","choices":["Class A","Class B","Both","Neither"],
       "answerIndex":0,"explain":"A クラス：火曜午前10時〜（初めての人）。"},
      {"prompt":"How do you apply?","choices":["By email","By phone","In person","Online"],
       "answerIndex":1,"explain":"電話で申し込んでください。"},
    ])

# ═══════════════════════════════ N4 ═══════════════════════════════
# ── N4 中文 ──────────────────────────────────────────────────────
add(slug="n4-chubun-moving-email", jlpt="N4", readingType="中文", minutes=4,
    title="An Email About Moving", titleJa="引っ越しのメール",
    summary="An email telling a friend about moving to a new apartment.",
    paragraphs=[
      {"furigana": f"ケンさん、{R('久','ひさ')}しぶりです。{R('先月','せんげつ')}、{R('新','あたら')}しいアパートに{R('引','ひ')}っ{R('越','こ')}しました。",
       "english": "Ken, long time no see. Last month I moved to a new apartment."},
      {"furigana": f"{R('前','まえ')}のアパートは{R('駅','えき')}から{R('遠','とお')}かったですが、{R('今','いま')}の{R('家','いえ')}は{R('駅','えき')}に{R('近','ちか')}くて{R('便利','べんり')}になりました。",
       "english": "My previous apartment was far from the station, but my current home is close to the station, so it's become convenient."},
      {"furigana": f"{R('部屋','へや')}は{R('前','まえ')}より{R('広','ひろ')}いので、{R('友','とも')}だちを{R('呼','よ')}ぶことができます。",
       "english": "The room is bigger than before, so I can invite friends over."},
      {"furigana": f"{R('今度','こんど')}の{R('土曜日','どようび')}、{R('時間','じかん')}があれば{R('遊','あそ')}びに{R('来','き')}ませんか。{R('返事','へんじ')}を{R('待','ま')}っています。",
       "english": "If you have time this weekend, would you like to come over? I'm waiting for your reply."},
    ],
    vocabKey=[
      {"word":"引っ越す","reading":"ひっこす","meaning":"to move (house)"},
      {"word":"遠い","reading":"とおい","meaning":"far"},
      {"word":"近い","reading":"ちかい","meaning":"near"},
      {"word":"呼ぶ","reading":"よぶ","meaning":"to call, invite"},
      {"word":"返事","reading":"へんじ","meaning":"reply"},
    ],
    questions=[
      {"prompt":"Why has the writer's life become more convenient?","choices":["The rent is cheaper","The new home is near the station","The room is smaller","There is a supermarket"],
       "answerIndex":1,"explain":"今の家は駅に近くて便利になりました。"},
      {"prompt":"What can the writer now do because the room is bigger?","choices":["Sleep more","Invite friends over","Cook better","Study late"],
       "answerIndex":1,"explain":"部屋は前より広いので、友だちを呼ぶことができます。"},
    ])

add(slug="n4-chubun-hobby-essay", jlpt="N4", readingType="中文", minutes=4,
    title="My Hobby: Photography", titleJa="趣味は写真",
    summary="A short essay explaining why the writer enjoys photography.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}の{R('趣味','しゅみ')}は{R('写真','しゃしん')}をとることです。{R('三年前','さんねんまえ')}に{R('父','ちち')}のカメラを{R('借','か')}りてから、{R('好','す')}きになりました。",
       "english": "My hobby is taking photos. I came to like it after borrowing my father's camera three years ago."},
      {"furigana": f"{R('休','やす')}みの{R('日','ひ')}には、{R('山','やま')}や{R('海','うみ')}へ{R('行','い')}って、いろいろな{R('景色','けしき')}をとります。",
       "english": "On days off, I go to mountains and the sea and photograph various scenery."},
      {"furigana": f"うまくとれた{R('時','とき')}は、とてもうれしいです。{R('写真','しゃしん')}を{R('見','み')}ると、その{R('日','ひ')}のことを{R('思','おも')}い{R('出','だ')}すことができます。",
       "english": "When a photo comes out well, I'm very happy. Looking at a photo, I can remember what happened that day."},
      {"furigana": f"これからも、{R('美','うつく')}しい{R('景色','けしき')}をたくさんとりたいと{R('思','おも')}っています。",
       "english": "From now on too, I hope to photograph lots of beautiful scenery."},
    ],
    vocabKey=[
      {"word":"趣味","reading":"しゅみ","meaning":"hobby"},
      {"word":"借りる","reading":"かりる","meaning":"to borrow"},
      {"word":"景色","reading":"けしき","meaning":"scenery"},
      {"word":"思い出す","reading":"おもいだす","meaning":"to recall"},
      {"word":"美しい","reading":"うつくしい","meaning":"beautiful"},
    ],
    questions=[
      {"prompt":"How did the writer start photography?","choices":["Bought a camera","Borrowed father's camera","Took a class","From a friend"],
       "answerIndex":1,"explain":"父のカメラを借りてから、好きになりました。"},
      {"prompt":"What can the writer do by looking at photos?","choices":["Make money","Remember that day","Sleep well","Travel free"],
       "answerIndex":1,"explain":"写真を見ると、その日のことを思い出すことができます。"},
    ])

add(slug="n4-chubun-part-time-job", jlpt="N4", readingType="中文", minutes=4,
    title="My Part-Time Job", titleJa="アルバイトのこと",
    summary="A student writes about their café part-time job.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}は{R('週','しゅう')}に{R('三回','さんかい')}、コーヒー{R('店','てん')}でアルバイトをしています。",
       "english": "I work part-time at a coffee shop three times a week."},
      {"furigana": f"{R('最初','さいしょ')}は{R('注文','ちゅうもん')}を{R('聞','き')}くのが{R('難','むずか')}しかったですが、{R('今','いま')}は{R('慣','な')}れました。",
       "english": "At first, taking orders was difficult, but now I've gotten used to it."},
      {"furigana": f"{R('店長','てんちょう')}はやさしくて、いろいろなことを{R('教','おし')}えてくれます。おかげで{R('仕事','しごと')}が{R('楽','たの')}しくなりました。",
       "english": "The manager is kind and teaches me many things. Thanks to that, the work has become enjoyable."},
      {"furigana": f"アルバイトをして、{R('働','はたら')}くことの{R('大変','たいへん')}さが{R('分','わ')}かるようになりました。",
       "english": "Through this job, I've come to understand how hard working is."},
    ],
    vocabKey=[
      {"word":"注文","reading":"ちゅうもん","meaning":"order"},
      {"word":"慣れる","reading":"なれる","meaning":"to get used to"},
      {"word":"店長","reading":"てんちょう","meaning":"shop manager"},
      {"word":"働く","reading":"はたらく","meaning":"to work"},
      {"word":"大変","reading":"たいへん","meaning":"tough, hard"},
    ],
    questions=[
      {"prompt":"What was difficult for the writer at first?","choices":["Making coffee","Taking orders","Cleaning","Counting money"],
       "answerIndex":1,"explain":"最初は注文を聞くのが難しかったです。"},
      {"prompt":"Why did the work become enjoyable?","choices":["Higher pay","The kind manager who teaches them","Short hours","Free coffee"],
       "answerIndex":1,"explain":"店長はやさしくて、いろいろなことを教えてくれます。"},
    ])

# ── N4 情報検索 ─────────────────────────────────────────────────
add(slug="n4-joho-community-classes", jlpt="N4", readingType="情報検索", minutes=4,
    title="Community Center Classes", titleJa="市民センターの教室",
    summary="Read the class list and match a person to a suitable class.",
    paragraphs=[
      {"furigana": f"{R('市民','しみん')}センター　{R('秋','あき')}の{R('教室','きょうしつ')}",
       "english": "Citizens' Center — Autumn Classes"},
      {"furigana": f"①{R('英会話','えいかいわ')}：{R('毎週','まいしゅう')}{R('月曜日','げつようび')}　{R('夜','よる')}７{R('時','じ')}〜　（{R('大人','おとな')})",
       "english": "① English conversation: every Monday, 7 p.m. (adults)"},
      {"furigana": f"②{R('書道','しょどう')}：{R('毎週','まいしゅう')}{R('水曜日','すいようび')}　{R('午後','ごご')}３{R('時','じ')}〜　（{R('子','こ')}どももOK）",
       "english": "② Calligraphy: every Wednesday, 3 p.m. (children OK)"},
      {"furigana": f"③ダンス：{R('毎週','まいしゅう')}{R('土曜日','どようび')}　{R('午前','ごぜん')}１０{R('時','じ')}〜　（{R('中学生','ちゅうがくせい')}〜）",
       "english": "③ Dance: every Saturday, 10 a.m. (junior high and up)"},
      {"furigana": f"※{R('申','もう')}し{R('込','こ')}みは{R('受付','うけつけ')}で。{R('先','さき')}に{R('電話','でんわ')}をしてください。",
       "english": "* Apply at reception. Please call in advance."},
    ],
    vocabKey=[
      {"word":"市民","reading":"しみん","meaning":"citizen"},
      {"word":"英会話","reading":"えいかいわ","meaning":"English conversation"},
      {"word":"書道","reading":"しょどう","meaning":"calligraphy"},
      {"word":"受付","reading":"うけつけ","meaning":"reception"},
      {"word":"大人","reading":"おとな","meaning":"adult"},
    ],
    questions=[
      {"prompt":"An adult free only on weekday evenings can take…","choices":["English conversation","Calligraphy","Dance","None"],
       "answerIndex":0,"explain":"英会話：月曜 夜7時〜（大人）。"},
      {"prompt":"Which class can a child attend?","choices":["English conversation","Calligraphy","Dance","All of them"],
       "answerIndex":1,"explain":"書道：水曜 午後3時〜（子どももOK）。"},
    ])

add(slug="n4-joho-gym-notice", jlpt="N4", readingType="情報検索", minutes=4,
    title="Sports Gym Notice", titleJa="スポーツジムのお知らせ",
    summary="Read a gym's plan notice and choose the right membership.",
    paragraphs=[
      {"furigana": f"げんきスポーツジム　{R('会員','かいいん')}のプラン",
       "english": "Genki Sports Gym — Membership Plans"},
      {"furigana": f"{R('昼','ひる')}プラン：{R('午前','ごぜん')}９{R('時','じ')}〜{R('午後','ごご')}５{R('時','じ')}　{R('月','つき')}５０００{R('円','えん')}",
       "english": "Day plan: 9 a.m. – 5 p.m., 5,000 yen/month"},
      {"furigana": f"{R('夜','よる')}プラン：{R('午後','ごご')}５{R('時','じ')}〜{R('夜','よる')}１１{R('時','じ')}　{R('月','つき')}６０００{R('円','えん')}",
       "english": "Night plan: 5 p.m. – 11 p.m., 6,000 yen/month"},
      {"furigana": f"{R('全日','ぜんじつ')}プラン：いつでもOK　{R('月','つき')}９０００{R('円','えん')}",
       "english": "All-day plan: anytime OK, 9,000 yen/month"},
      {"furigana": f"※{R('学生','がくせい')}は{R('全','すべ')}てのプランが２{R('割引','わりびき')}になります。",
       "english": "* Students get 20% off all plans."},
    ],
    vocabKey=[
      {"word":"会員","reading":"かいいん","meaning":"member"},
      {"word":"全日","reading":"ぜんじつ","meaning":"all day"},
      {"word":"割引","reading":"わりびき","meaning":"discount"},
      {"word":"全て","reading":"すべて","meaning":"all"},
      {"word":"学生","reading":"がくせい","meaning":"student"},
    ],
    questions=[
      {"prompt":"Someone who can only exercise after work at 8 p.m. should choose…","choices":["Day plan","Night plan","No plan","Morning plan"],
       "answerIndex":1,"explain":"夜プラン：午後5時〜夜11時。"},
      {"prompt":"Who gets 20% off?","choices":["Everyone","Students","Seniors","Members over a year"],
       "answerIndex":1,"explain":"学生は全てのプランが2割引になります。"},
    ])

add(slug="n4-joho-garbage", jlpt="N4", readingType="情報検索", minutes=4,
    title="Garbage Collection Schedule", titleJa="ごみの出し方",
    summary="Read the garbage rules and decide what to put out when.",
    paragraphs=[
      {"furigana": f"みどり{R('町','ちょう')}　ごみの{R('出','だ')}し{R('方','かた')}",
       "english": "Midori Town — How to Put Out Garbage"},
      {"furigana": f"もえるごみ：{R('月','げつ')}・{R('木','もく')}　{R('朝','あさ')}８{R('時','じ')}までに{R('出','だ')}してください。",
       "english": "Burnable garbage: Mon & Thu, put out by 8 a.m."},
      {"furigana": f"ビン・カン：{R('火曜日','かようび')}　{R('青','あお')}い{R('袋','ふくろ')}に{R('入','い')}れてください。",
       "english": "Bottles & cans: Tuesday, put in a blue bag."},
      {"furigana": f"ペットボトル：{R('金曜日','きんようび')}　ラベルを{R('取','と')}ってください。",
       "english": "Plastic bottles: Friday, please remove the label."},
      {"furigana": f"※{R('大','おお')}きいごみは{R('前','まえ')}の{R('日','ひ')}までに{R('電話','でんわ')}が{R('必要','ひつよう')}です。",
       "english": "* Large garbage requires a phone call by the day before."},
    ],
    vocabKey=[
      {"word":"燃える","reading":"もえる","meaning":"to burn"},
      {"word":"袋","reading":"ふくろ","meaning":"bag"},
      {"word":"取る","reading":"とる","meaning":"to remove, take"},
      {"word":"必要","reading":"ひつよう","meaning":"necessary"},
      {"word":"出す","reading":"だす","meaning":"to put out"},
    ],
    questions=[
      {"prompt":"When do you put out burnable garbage?","choices":["Tuesday","Friday","Monday and Thursday","Any day"],
       "answerIndex":2,"explain":"燃えるごみ：月・木。"},
      {"prompt":"What must you do with plastic bottles?","choices":["Wash them","Remove the label","Use a blue bag","Call first"],
       "answerIndex":1,"explain":"ペットボトル：ラベルを取ってください。"},
    ])


# ═══════════════════════════════ N3 ═══════════════════════════════
# ── N3 中文 ──────────────────────────────────────────────────────
add(slug="n3-chubun-convenience-stores", jlpt="N3", readingType="中文", minutes=5,
    title="The Rise of Convenience Stores", titleJa="便利になった生活",
    summary="An explanatory passage about how convenience stores changed daily life.",
    paragraphs=[
      {"furigana": f"{R('日本','にほん')}には、どこにでもコンビニがある。{R('朝','あさ')}から{R('夜','よる')}まで{R('開','あ')}いているので、いつでも{R('買','か')}い{R('物','もの')}ができる。",
       "english": "In Japan, there are convenience stores everywhere. Since they're open from morning to night, you can shop anytime."},
      {"furigana": f"{R('最近','さいきん')}は、{R('買','か')}い{R('物','もの')}だけでなく、{R('料金','りょうきん')}の{R('支払','しはら')}いや{R('荷物','にもつ')}を{R('送','おく')}ることもできるようになった。",
       "english": "Recently, not only shopping but also paying bills and sending parcels has become possible."},
      {"furigana": f"その{R('一方','いっぽう')}で、{R('小','ちい')}さな{R('店','みせ')}は{R('客','きゃく')}が{R('減','へ')}って、{R('店','みせ')}を{R('閉','と')}じることが{R('増','ふ')}えている。",
       "english": "On the other hand, small shops have lost customers, and closures are increasing."},
      {"furigana": f"{R('便利','べんり')}さと{R('引','ひ')}きかえに、{R('町','まち')}の{R('様子','ようす')}も{R('変','か')}わってきたと{R('言','い')}えるだろう。",
       "english": "In exchange for convenience, it can be said that the character of towns has also been changing."},
    ],
    vocabKey=[
      {"word":"料金","reading":"りょうきん","meaning":"fee, charge"},
      {"word":"支払い","reading":"しはらい","meaning":"payment"},
      {"word":"減る","reading":"へる","meaning":"to decrease"},
      {"word":"閉じる","reading":"とじる","meaning":"to close"},
      {"word":"様子","reading":"ようす","meaning":"state, appearance"},
    ],
    questions=[
      {"prompt":"Besides shopping, what can you now do at convenience stores?","choices":["Cut hair","Pay bills and send parcels","See a doctor","Rent a car"],
       "answerIndex":1,"explain":"料金の支払いや荷物を送ることもできる。"},
      {"prompt":"What is the downside the writer points out?","choices":["Prices rose","Small shops are closing","Staff decreased","Hours got shorter"],
       "answerIndex":1,"explain":"小さな店は客が減って、店を閉じることが増えている。"},
    ])

add(slug="n3-chubun-sleep", jlpt="N3", readingType="中文", minutes=5,
    title="Why Sleep Matters", titleJa="睡眠の大切さ",
    summary="An explanatory passage on the importance of sleep.",
    paragraphs=[
      {"furigana": f"{R('忙','いそが')}しい{R('人','ひと')}ほど、{R('睡眠','すいみん')}の{R('時間','じかん')}を{R('短','みじか')}くしがちだ。しかし、これは{R('体','からだ')}によくない。",
       "english": "The busier people are, the more they tend to cut their sleep short. However, this is bad for the body."},
      {"furigana": f"{R('十分','じゅうぶん')}に{R('眠','ねむ')}らないと、{R('次','つぎ')}の{R('日','ひ')}、{R('頭','あたま')}がうまく{R('働','はたら')}かなくなる。",
       "english": "If you don't sleep enough, the next day your head doesn't work well."},
      {"furigana": f"{R('研究','けんきゅう')}によると、{R('毎日','まいにち')}７{R('時間','じかん')}ぐらい{R('眠','ねむ')}る{R('人','ひと')}が{R('一番','いちばん')}{R('健康','けんこう')}だそうだ。",
       "english": "According to research, people who sleep about 7 hours a day are apparently the healthiest."},
      {"furigana": f"{R('仕事','しごと')}や{R('勉強','べんきょう')}のためにも、まず{R('よく','')}{R('眠','ねむ')}ることが{R('大切','たいせつ')}だ。",
       "english": "For the sake of work and study too, sleeping well comes first and is important."},
    ],
    vocabKey=[
      {"word":"睡眠","reading":"すいみん","meaning":"sleep"},
      {"word":"短い","reading":"みじかい","meaning":"short"},
      {"word":"十分","reading":"じゅうぶん","meaning":"enough"},
      {"word":"研究","reading":"けんきゅう","meaning":"research"},
      {"word":"健康","reading":"けんこう","meaning":"health"},
    ],
    questions=[
      {"prompt":"What happens if you don't sleep enough?","choices":["You gain weight","Your head doesn't work well","You feel hungry","Nothing"],
       "answerIndex":1,"explain":"十分に眠らないと、次の日、頭がうまく働かなくなる。"},
      {"prompt":"According to research, how much sleep is healthiest?","choices":["About 5 hours","About 7 hours","About 10 hours","As little as possible"],
       "answerIndex":1,"explain":"毎日7時間ぐらい眠る人が一番健康だそうだ。"},
    ])

add(slug="n3-chubun-manners", jlpt="N3", readingType="中文", minutes=5,
    title="Manners on the Train", titleJa="電車のマナー",
    summary="An opinion passage about train manners.",
    paragraphs=[
      {"furigana": f"{R('電車','でんしゃ')}の{R('中','なか')}で{R('大','おお')}きな{R('声','こえ')}で{R('話','はな')}している{R('人','ひと')}を{R('見','み')}ると、{R('周','まわ')}りの{R('人','ひと')}は{R('嫌','いや')}な{R('気持','きも')}ちになる。",
       "english": "When people see someone talking loudly on the train, those around them feel unpleasant."},
      {"furigana": f"{R('特','とく')}に、{R('電話','でんわ')}で{R('話','はな')}すのは、{R('多','おお')}くの{R('国','くに')}で{R('失礼','しつれい')}だと{R('考','かんが')}えられている。",
       "english": "In particular, talking on the phone is considered rude in many countries."},
      {"furigana": f"{R('自分','じぶん')}では{R('気','き')}づかなくても、{R('小','ちい')}さな{R('音','おと')}が{R('他','ほか')}の{R('人','ひと')}の{R('迷惑','めいわく')}になることもある。",
       "english": "Even if you don't notice it yourself, a small sound can become a nuisance to others."},
      {"furigana": f"みんなが{R('気持','きも')}ちよく{R('過','す')}ごせるように、{R('少','すこ')}し{R('気','き')}をつけたいものだ。",
       "english": "So that everyone can spend the time comfortably, I'd like us to be a little careful."},
    ],
    vocabKey=[
      {"word":"周り","reading":"まわり","meaning":"surroundings"},
      {"word":"失礼","reading":"しつれい","meaning":"rude"},
      {"word":"気づく","reading":"きづく","meaning":"to notice"},
      {"word":"迷惑","reading":"めいわく","meaning":"nuisance"},
      {"word":"過ごす","reading":"すごす","meaning":"to spend (time)"},
    ],
    questions=[
      {"prompt":"What is considered rude in many countries?","choices":["Eating","Talking on the phone","Sleeping","Reading"],
       "answerIndex":1,"explain":"電話で話すのは、多くの国で失礼だと考えられている。"},
      {"prompt":"What is the writer's main request?","choices":["Ban phones","Be a little considerate of others","Stay silent always","Ride less"],
       "answerIndex":1,"explain":"みんなが気持ちよく過ごせるように、少し気をつけたい。"},
    ])

# ── N3 長文 ──────────────────────────────────────────────────────
add(slug="n3-chobun-grandmother-garden", jlpt="N3", readingType="長文", minutes=6,
    title="My Grandmother's Garden", titleJa="祖母の庭",
    summary="A longer narrative about the writer's grandmother and her garden.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}の{R('祖母','そぼ')}は、{R('小','ちい')}さな{R('庭','にわ')}で{R('野菜','やさい')}や{R('花','はな')}を{R('育','そだ')}てている。{R('毎朝','まいあさ')}{R('早','はや')}く{R('起','お')}きて、{R('水','みず')}をやるのが{R('日課','にっか')}だ。",
       "english": "My grandmother grows vegetables and flowers in a small garden. Getting up early every morning to water them is her daily routine."},
      {"furigana": f"{R('子','こ')}どものころ、{R('私','わたし')}はその{R('庭','にわ')}で{R('遊','あそ')}ぶのが{R('好','す')}きだった。{R('祖母','そぼ')}はいつも、{R('野菜','やさい')}の{R('育','そだ')}て{R('方','かた')}を{R('教','おし')}えてくれた。",
       "english": "As a child, I loved playing in that garden. Grandmother always taught me how to grow vegetables."},
      {"furigana": f"「{R('植物','しょくぶつ')}は、{R('世話','せわ')}をした{R('分','ぶん')}だけ{R('答','こた')}えてくれる」と、{R('祖母','そぼ')}はよく{R('言','い')}っていた。{R('当時','とうじ')}は{R('意味','いみ')}が{R('分','わ')}からなかったが、{R('今','いま')}はよく{R('分','わ')}かる。",
       "english": "\"Plants respond in proportion to the care you give them,\" grandmother often said. At the time I didn't understand the meaning, but now I understand it well."},
      {"furigana": f"{R('都会','とかい')}で{R('働','はたら')}くようになってから、{R('土','つち')}に{R('触','ふ')}れる{R('時間','じかん')}は{R('少','すく')}なくなった。それでも、{R('祖母','そぼ')}の{R('言葉','ことば')}は{R('私','わたし')}の{R('心','こころ')}に{R('残','のこ')}っている。",
       "english": "Since I started working in the city, my time touching the soil has decreased. Even so, grandmother's words remain in my heart."},
      {"furigana": f"{R('今度','こんど')}の{R('休','やす')}みには、{R('久','ひさ')}しぶりに{R('祖母','そぼ')}の{R('庭','にわ')}を{R('手伝','てつだ')}いに{R('行','い')}こうと{R('思','おも')}う。",
       "english": "On my next holiday, I think I'll go help in grandmother's garden for the first time in a while."},
    ],
    vocabKey=[
      {"word":"育てる","reading":"そだてる","meaning":"to raise, grow"},
      {"word":"日課","reading":"にっか","meaning":"daily routine"},
      {"word":"植物","reading":"しょくぶつ","meaning":"plant"},
      {"word":"世話","reading":"せわ","meaning":"care"},
      {"word":"都会","reading":"とかい","meaning":"city"},
    ],
    questions=[
      {"prompt":"What was the grandmother's daily routine?","choices":["Cooking breakfast","Watering the garden early","Walking the dog","Reading the paper"],
       "answerIndex":1,"explain":"毎朝早く起きて、水をやるのが日課だ。"},
      {"prompt":"What did grandmother's words mean, which the writer now understands?","choices":["Gardens are expensive","Care is rewarded in proportion","Plants need no care","City life is better"],
       "answerIndex":1,"explain":"植物は、世話をした分だけ答えてくれる。"},
      {"prompt":"What does the writer plan to do next holiday?","choices":["Move to the city","Help in the garden","Buy a garden","Sell vegetables"],
       "answerIndex":1,"explain":"祖母の庭を手伝いに行こうと思う。"},
    ])

add(slug="n3-chobun-lost-wallet", jlpt="N3", readingType="長文", minutes=6,
    title="The Lost Wallet", titleJa="落とした財布",
    summary="A longer narrative about losing and recovering a wallet.",
    paragraphs=[
      {"furigana": f"{R('去年','きょねん')}の{R('冬','ふゆ')}、{R('私','わたし')}は{R('駅','えき')}で{R('財布','さいふ')}を{R('落','お')}としてしまった。{R('中','なか')}には、お{R('金','かね')}だけでなく、{R('大切','たいせつ')}なカードも{R('入','はい')}っていた。",
       "english": "Last winter, I dropped my wallet at the station. Inside was not only money but also an important card."},
      {"furigana": f"{R('気','き')}づいたときには、もう{R('遅','おそ')}かった。{R('急','いそ')}いで{R('駅','えき')}の{R('人','ひと')}に{R('相談','そうだん')}したが、「まだ{R('届','とど')}いていません」と{R('言','い')}われた。",
       "english": "By the time I noticed, it was already too late. I hurried to consult the station staff, but was told, \"It hasn't been turned in yet.\""},
      {"furigana": f"あきらめかけていたそのとき、{R('電話','でんわ')}が{R('鳴','な')}った。{R('知','し')}らない{R('番号','ばんごう')}だった。「あなたの{R('財布','さいふ')}を{R('拾','ひろ')}いました」という{R('電話','でんわ')}だった。",
       "english": "Just as I was about to give up, my phone rang. It was an unknown number. It was a call saying, \"I found your wallet.\""},
      {"furigana": f"{R('拾','ひろ')}ってくれたのは、{R('親切','しんせつ')}な{R('学生','がくせい')}だった。お{R('礼','れい')}を{R('言','い')}うと、「{R('当然','とうぜん')}のことをしただけです」と{R('笑','わら')}った。",
       "english": "The one who found it was a kind student. When I thanked them, they laughed and said, \"I only did the natural thing.\""},
      {"furigana": f"あの{R('日','ひ')}から、{R('私','わたし')}も{R('困','こま')}っている{R('人','ひと')}を{R('見','み')}たら、{R('自然','しぜん')}に{R('手伝','てつだ')}えるようになりたいと{R('思','おも')}うようになった。",
       "english": "Since that day, I too have come to want to be able to help naturally when I see someone in trouble."},
    ],
    vocabKey=[
      {"word":"財布","reading":"さいふ","meaning":"wallet"},
      {"word":"相談","reading":"そうだん","meaning":"consultation"},
      {"word":"拾う","reading":"ひろう","meaning":"to pick up"},
      {"word":"当然","reading":"とうぜん","meaning":"natural, obvious"},
      {"word":"自然に","reading":"しぜんに","meaning":"naturally"},
    ],
    questions=[
      {"prompt":"What was in the wallet besides money?","choices":["A photo","An important card","A ticket","Keys"],
       "answerIndex":1,"explain":"お金だけでなく、大切なカードも入っていた。"},
      {"prompt":"Who found the wallet?","choices":["A station worker","A kind student","A police officer","A friend"],
       "answerIndex":1,"explain":"拾ってくれたのは、親切な学生だった。"},
      {"prompt":"How did the experience change the writer?","choices":["They carry less cash","They want to help others naturally","They avoid the station","They bought a new wallet"],
       "answerIndex":1,"explain":"困っている人を見たら、自然に手伝えるようになりたい。"},
    ])

add(slug="n3-chobun-second-hand-books", jlpt="N3", readingType="長文", minutes=6,
    title="A Second-Hand Bookshop", titleJa="古本屋の楽しみ",
    summary="A longer essay about the pleasure of second-hand bookshops.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}の{R('趣味','しゅみ')}は、{R('古本屋','ふるほんや')}を{R('回','まわ')}ることだ。{R('新','あたら')}しい{R('本屋','ほんや')}とは{R('違','ちが')}う{R('楽','たの')}しみがある。",
       "english": "My hobby is going around second-hand bookshops. There's a pleasure different from new bookshops."},
      {"furigana": f"{R('古本屋','ふるほんや')}には、もう{R('売','う')}っていない{R('古','ふる')}い{R('本','ほん')}が{R('並','なら')}んでいる。それを{R('見','み')}つけたときの{R('喜','よろこ')}びは{R('大','おお')}きい。",
       "english": "Second-hand bookshops have old books that are no longer sold. The joy of finding one is great."},
      {"furigana": f"また、{R('前','まえ')}に{R('読','よ')}んだ{R('人','ひと')}が{R('書','か')}いたメモが{R('残','のこ')}っていることもある。それを{R('読','よ')}むと、{R('知','し')}らない{R('人','ひと')}とつながっているような{R('気','き')}がする。",
       "english": "Also, notes written by a previous reader are sometimes left behind. Reading them, I feel as if I'm connected to a stranger."},
      {"furigana": f"{R('値段','ねだん')}が{R('安','やす')}いのも、{R('学生','がくせい')}の{R('私','わたし')}にはありがたい。{R('同','おな')}じお{R('金','かね')}で、たくさん{R('買','か')}うことができる。",
       "english": "The low prices are also welcome for me as a student. With the same money, I can buy several books."},
      {"furigana": f"インターネットで{R('何','なん')}でも{R('買','か')}える{R('時代','じだい')}だが、{R('私','わたし')}はこれからも{R('古本屋','ふるほんや')}へ{R('通','かよ')}い{R('続','つづ')}けるだろう。",
       "english": "It's an age when you can buy anything online, but I will probably keep visiting second-hand bookshops."},
    ],
    vocabKey=[
      {"word":"古本屋","reading":"ふるほんや","meaning":"second-hand bookshop"},
      {"word":"並ぶ","reading":"ならぶ","meaning":"to line up"},
      {"word":"喜び","reading":"よろこび","meaning":"joy"},
      {"word":"残る","reading":"のこる","meaning":"to remain"},
      {"word":"時代","reading":"じだい","meaning":"era, age"},
    ],
    questions=[
      {"prompt":"What can second-hand shops have that new shops don't?","choices":["Coffee","Old books no longer sold","Free delivery","New releases"],
       "answerIndex":1,"explain":"もう売っていない古い本が並んでいる。"},
      {"prompt":"Why does the writer value the low prices?","choices":["They resell books","As a student, they can buy several","They collect money","They dislike new books"],
       "answerIndex":1,"explain":"学生の私にはありがたい。同じお金で、何冊も買える。"},
      {"prompt":"What will the writer keep doing?","choices":["Shopping online","Visiting second-hand bookshops","Writing books","Selling books"],
       "answerIndex":1,"explain":"これからも古本屋へ通い続けるだろう。"},
    ])

# ── N3 情報検索 ─────────────────────────────────────────────────
add(slug="n3-joho-museum", jlpt="N3", readingType="情報検索", minutes=4,
    title="Museum Ticket Information", titleJa="美術館の案内",
    summary="Read museum admission info and pick the right ticket.",
    paragraphs=[
      {"furigana": f"みどり{R('美術館','びじゅつかん')}　{R('入場','にゅうじょう')}{R('案内','あんない')}",
       "english": "Midori Art Museum — Admission Information"},
      {"furigana": f"{R('大人','おとな')}：１２００{R('円','えん')}　／　{R('学生','がくせい')}：８００{R('円','えん')}　／　{R('中学生','ちゅうがくせい')}{R('以下','いか')}：{R('無料','むりょう')}",
       "english": "Adults: 1,200 yen / Students: 800 yen / Junior-high age and under: free"},
      {"furigana": f"{R('毎月','まいつき')}{R('第','だい')}３{R('金曜日','きんようび')}は、{R('全員','ぜんいん')}{R('半額','はんがく')}になります。",
       "english": "On the third Friday of every month, everyone gets half price."},
      {"furigana": f"{R('休館日','きゅうかんび')}：{R('毎週','まいしゅう')}{R('月曜日','げつようび')}。{R('団体','だんたい')}（２０{R('名','めい')}{R('以上','いじょう')}）は{R('予約','よやく')}が{R('必要','ひつよう')}です。",
       "english": "Closed: every Monday. Groups (20 or more) require a reservation."},
    ],
    vocabKey=[
      {"word":"美術館","reading":"びじゅつかん","meaning":"art museum"},
      {"word":"以下","reading":"いか","meaning":"or less, and under"},
      {"word":"無料","reading":"むりょう","meaning":"free"},
      {"word":"半額","reading":"はんがく","meaning":"half price"},
      {"word":"団体","reading":"だんたい","meaning":"group"},
    ],
    questions=[
      {"prompt":"How much does a university student pay normally?","choices":["Free","800 yen","1,200 yen","Half price"],
       "answerIndex":1,"explain":"学生：800円。"},
      {"prompt":"When can everyone enter at half price?","choices":["Every Monday","The third Friday monthly","Weekends","Never"],
       "answerIndex":1,"explain":"毎月第3金曜日は、全員半額。"},
    ])

add(slug="n3-joho-apartment", jlpt="N3", readingType="情報検索", minutes=4,
    title="Apartment Listings", titleJa="アパートの案内",
    summary="Compare apartment listings against a person's conditions.",
    paragraphs=[
      {"furigana": f"さくら{R('不動産','ふどうさん')}　おすすめのアパート",
       "english": "Sakura Real Estate — Recommended Apartments"},
      {"furigana": f"①{R('駅','えき')}{R('徒歩','とほ')}５{R('分','ふん')}　／　{R('家賃','やちん')}７{R('万','まん')}{R('円','えん')}　／　ペット{R('不可','ふか')}",
       "english": "① 5-min walk from station / rent 70,000 yen / no pets"},
      {"furigana": f"②{R('駅','えき')}{R('徒歩','とほ')}１５{R('分','ふん')}　／　{R('家賃','やちん')}６{R('万','まん')}{R('円','えん')}　／　ペット{R('可','か')}",
       "english": "② 15-min walk / rent 60,000 yen / pets allowed"},
      {"furigana": f"③{R('駅','えき')}{R('徒歩','とほ')}３{R('分','ふん')}　／　{R('家賃','やちん')}９{R('万','まん')}{R('円','えん')}　／　ペット{R('可','か')}",
       "english": "③ 3-min walk / rent 90,000 yen / pets allowed"},
      {"furigana": f"※{R('駐車場','ちゅうしゃじょう')}が{R('必要','ひつよう')}な{R('方','かた')}は、②のみ{R('利用','りよう')}できます。",
       "english": "* Those needing parking: only ② is available."},
    ],
    vocabKey=[
      {"word":"不動産","reading":"ふどうさん","meaning":"real estate"},
      {"word":"徒歩","reading":"とほ","meaning":"on foot"},
      {"word":"家賃","reading":"やちん","meaning":"rent"},
      {"word":"不可","reading":"ふか","meaning":"not allowed"},
      {"word":"駐車場","reading":"ちゅうしゃじょう","meaning":"parking lot"},
    ],
    questions=[
      {"prompt":"Someone with a dog who needs parking should choose…","choices":["①","②","③","None"],
       "answerIndex":1,"explain":"ペット可＋駐車場が必要な方は②のみ。"},
      {"prompt":"Which is closest to the station?","choices":["① (5 min)","② (15 min)","③ (3 min)","All equal"],
       "answerIndex":2,"explain":"③ 駅徒歩3分。"},
    ])

add(slug="n3-joho-event", jlpt="N3", readingType="情報検索", minutes=4,
    title="Summer Festival Program", titleJa="夏祭りのプログラム",
    summary="Read the festival schedule and answer timing questions.",
    paragraphs=[
      {"furigana": f"みなと{R('夏祭','なつまつ')}り　プログラム（８{R('月','がつ')}３{R('日','か')}）",
       "english": "Minato Summer Festival — Program (August 3)"},
      {"furigana": f"{R('午後','ごご')}２{R('時','じ')}：こどもダンス　／　{R('午後','ごご')}４{R('時','じ')}：たいこの{R('演奏','えんそう')}",
       "english": "2 p.m.: children's dance / 4 p.m.: taiko drum performance"},
      {"furigana": f"{R('午後','ごご')}６{R('時','じ')}：ぼんおどり（{R('誰','だれ')}でも{R('参加','さんか')}できます）",
       "english": "6 p.m.: Bon dance (anyone can join)"},
      {"furigana": f"{R('午後','ごご')}８{R('時','じ')}：{R('花火','はなび')}　※{R('雨','あめ')}の{R('場合','ばあい')}は{R('次','つぎ')}の{R('日','ひ')}に{R('延期','えんき')}",
       "english": "8 p.m.: fireworks * In case of rain, postponed to the next day"},
    ],
    vocabKey=[
      {"word":"たいこ","reading":"たいこ","meaning":"taiko drum"},
      {"word":"演奏","reading":"えんそう","meaning":"performance"},
      {"word":"参加","reading":"さんか","meaning":"participation"},
      {"word":"花火","reading":"はなび","meaning":"fireworks"},
      {"word":"延期","reading":"えんき","meaning":"postponement"},
    ],
    questions=[
      {"prompt":"Which event can anyone join?","choices":["Children's dance","Taiko performance","Bon dance","Fireworks"],
       "answerIndex":2,"explain":"午後6時：盆おどり（誰でも参加できます）。"},
      {"prompt":"What happens to the fireworks if it rains?","choices":["Cancelled","Postponed to the next day","Moved indoors","Held anyway"],
       "answerIndex":1,"explain":"雨の場合は翌日に延期。"},
    ])


# ═══════════════════════════════ N2 ═══════════════════════════════
# ── N2 中文 ──────────────────────────────────────────────────────
add(slug="n2-chubun-remote-work", jlpt="N2", readingType="中文", minutes=5,
    title="Working From Home", titleJa="在宅勤務について",
    summary="An explanatory passage on the pros and cons of remote work.",
    paragraphs=[
      {"furigana": f"{R('近年','きんねん')}、{R('自宅','じたく')}で{R('働','はたら')}く「{R('在宅勤務','ざいたくきんむ')}」を{R('取','と')}り{R('入','い')}れる{R('会社','かいしゃ')}が{R('増','ふ')}えてきた。",
       "english": "In recent years, more companies have adopted 'remote work,' where employees work from home."},
      {"furigana": f"{R('通勤','つうきん')}の{R('必要','ひつよう')}がないため、{R('時間','じかん')}を{R('有効','ゆうこう')}に{R('使','つか')}えるという{R('利点','りてん')}がある。",
       "english": "Because there's no need to commute, there's the advantage of being able to use time effectively."},
      {"furigana": f"その{R('一方','いっぽう')}で、{R('同僚','どうりょう')}との{R('会話','かいわ')}が{R('減','へ')}り、こどくを{R('感','かん')}じる{R('人','ひと')}も{R('少','すく')}なくない。",
       "english": "On the other hand, conversation with colleagues decreases, and not a few people feel isolated."},
      {"furigana": f"{R('働','はたら')}き{R('方','かた')}は、それぞれの{R('生活','せいかつ')}に{R('合','あ')}わせて{R('選','えら')}べることが{R('望','のぞ')}ましいだろう。",
       "english": "It would be desirable to be able to choose one's way of working to suit each person's life."},
    ],
    vocabKey=[
      {"word":"在宅勤務","reading":"ざいたくきんむ","meaning":"working from home"},
      {"word":"通勤","reading":"つうきん","meaning":"commuting"},
      {"word":"利点","reading":"りてん","meaning":"advantage"},
      {"word":"同僚","reading":"どうりょう","meaning":"colleague"},
      {"word":"こどく","reading":"こどく","meaning":"loneliness"},
    ],
    questions=[
      {"prompt":"What advantage of remote work is mentioned?","choices":["Higher pay","Effective use of time","More colleagues","Larger office"],
       "answerIndex":1,"explain":"通勤の必要がないため、時間を有効に使える。"},
      {"prompt":"What problem does the writer point out?","choices":["Slower internet","Feeling isolated","Higher costs","Longer hours"],
       "answerIndex":1,"explain":"同僚との会話が減り、孤独を感じる人も少なくない。"},
    ])

add(slug="n2-chubun-food-loss", jlpt="N2", readingType="中文", minutes=5,
    title="The Problem of Food Waste", titleJa="食品ロスの問題",
    summary="An explanatory passage on food waste.",
    paragraphs=[
      {"furigana": f"まだ{R('食','た')}べられるのに{R('捨','す')}てられてしまう{R('食品','しょくひん')}を「{R('食品','しょくひん')}ロス」と{R('呼','よ')}ぶ。",
       "english": "Food that is thrown away even though it's still edible is called 'food loss.'"},
      {"furigana": f"{R('日本','にほん')}では、{R('毎年','まいとし')}{R('大量','たいりょう')}の{R('食品','しょくひん')}が{R('無駄','むだ')}になっており、{R('大','おお')}きな{R('問題','もんだい')}となっている。",
       "english": "In Japan, a huge amount of food is wasted every year, which has become a major problem."},
      {"furigana": f"{R('家庭','かてい')}でも、{R('買','か')}いすぎに{R('注意','ちゅうい')}したり、{R('残','のこ')}った{R('料理','りょうり')}を{R('工夫','くふう')}して{R('使','つか')}ったりすることが{R('求','もと')}められている。",
       "english": "Even at home, we're called on to watch out for over-buying and to cleverly use leftover food."},
      {"furigana": f"{R('一人','ひとり')}ひとりの{R('小','ちい')}さな{R('心','こころ')}がけが、{R('大','おお')}きな{R('変化','へんか')}につながるのではないだろうか。",
       "english": "Isn't it the case that each person's small mindfulness leads to a big change?"},
    ],
    vocabKey=[
      {"word":"食品","reading":"しょくひん","meaning":"food (products)"},
      {"word":"大量","reading":"たいりょう","meaning":"large quantity"},
      {"word":"無駄","reading":"むだ","meaning":"waste"},
      {"word":"工夫","reading":"くふう","meaning":"ingenuity, contrivance"},
      {"word":"心がけ","reading":"こころがけ","meaning":"mindfulness, care"},
    ],
    questions=[
      {"prompt":"What is 'food loss'?","choices":["Expensive food","Edible food that is thrown away","Imported food","Spoiled food"],
       "answerIndex":1,"explain":"まだ食べられるのに捨てられてしまう食品。"},
      {"prompt":"What does the writer suggest leads to big change?","choices":["Government law","Each person's small mindfulness","New technology","Bigger fridges"],
       "answerIndex":1,"explain":"一人ひとりの小さな心がけが、大きな変化につながる。"},
    ])

add(slug="n2-chubun-reading-habit", jlpt="N2", readingType="中文", minutes=5,
    title="Losing the Reading Habit", titleJa="読書離れ",
    summary="An explanatory passage on the decline of reading.",
    paragraphs=[
      {"furigana": f"スマートフォンの{R('普及','ふきゅう')}とともに、{R('若者','わかもの')}の{R('読書','どくしょ')}{R('離','ばな')}れが{R('進','すす')}んでいると{R('言','い')}われている。",
       "english": "Along with the spread of smartphones, it's said that young people are increasingly moving away from reading."},
      {"furigana": f"{R('短','みじか')}い{R('文章','ぶんしょう')}や{R('動画','どうが')}には{R('慣','な')}れていても、{R('長','なが')}い{R('文','ぶん')}を{R('読','よ')}む{R('力','ちから')}が{R('落','お')}ちているという{R('意見','いけん')}もある。",
       "english": "There's also a criticism that, though used to short texts and videos, their ability to read long texts is declining."},
      {"furigana": f"しかし、{R('読書','どくしょ')}は{R('知識','ちしき')}を{R('得','え')}るだけでなく、{R('他人','たにん')}の{R('気持','きも')}ちを{R('想像','そうぞう')}する{R('力','ちから')}を{R('育','そだ')}てるとも{R('考','かんが')}えられている。",
       "english": "However, reading is thought not only to gain knowledge but also to develop the ability to imagine others' feelings."},
      {"furigana": f"{R('便利','べんり')}な{R('道具','どうぐ')}と{R('上手','じょうず')}に{R('付','つ')}き{R('合','あ')}いながら、{R('本','ほん')}に{R('触','ふ')}れる{R('時間','じかん')}も{R('大切','たいせつ')}にしたい。",
       "english": "While getting along well with convenient tools, I'd like to also value time spent with books."},
    ],
    vocabKey=[
      {"word":"普及","reading":"ふきゅう","meaning":"spread, popularization"},
      {"word":"読書","reading":"どくしょ","meaning":"reading (books)"},
      {"word":"意見","reading":"いけん","meaning":"opinion"},
      {"word":"知識","reading":"ちしき","meaning":"knowledge"},
      {"word":"想像","reading":"そうぞう","meaning":"imagination"},
    ],
    questions=[
      {"prompt":"What ability is said to be declining?","choices":["Writing speed","Reading long texts","Watching videos","Using phones"],
       "answerIndex":1,"explain":"長い文を読む力が落ちているという指摘もある。"},
      {"prompt":"Besides knowledge, what does reading develop?","choices":["Typing skills","Imagining others' feelings","Faster eyesight","Memory of facts"],
       "answerIndex":1,"explain":"他人の気持ちを想像する力を育てる。"},
    ])

# ── N2 統合理解 (compare two texts A & B) ────────────────────────
add(slug="n2-togo-school-uniforms", jlpt="N2", readingType="統合理解", minutes=6,
    title="School Uniforms: Two Views", titleJa="制服について（AとB）",
    summary="Two short opinion texts take opposite views on school uniforms; compare them.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）{R('学校','がっこう')}の{R('制服','せいふく')}には{R('意味','いみ')}があると{R('思','おも')}う。{R('毎朝','まいあさ')}{R('服','ふく')}を{R('選','えら')}ぶ{R('必要','ひつよう')}がなく、{R('勉強','べんきょう')}に{R('集中','しゅうちゅう')}できる。",
       "english": "(A) I think school uniforms have meaning. There's no need to choose clothes every morning, so students can concentrate on studying."},
      {"furigana": f"また、{R('服装','ふくそう')}による{R('差','さ')}がなくなり、みんなが{R('平等','びょうどう')}でいられるという{R('利点','りてん')}もある。",
       "english": "Also, differences based on clothing disappear, and there's the advantage that everyone can remain equal."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('私','わたし')}は{R('制服','せいふく')}に{R('反対','はんたい')}だ。{R('服','ふく')}を{R('選','えら')}ぶことも、{R('自分','じぶん')}を{R('表現','ひょうげん')}する{R('大切','たいせつ')}な{R('練習','れんしゅう')}である。",
       "english": "(B) I am against uniforms. Choosing clothes is also important practice for expressing oneself."},
      {"furigana": f"{R('決','き')}められた{R('服','ふく')}を{R('着','き')}るだけでは、{R('自分','じぶん')}で{R('考','かんが')}える{R('機会','きかい')}を{R('失','うしな')}ってしまうのではないか。",
       "english": "By merely wearing prescribed clothes, don't students lose the chance to think for themselves?"},
    ],
    vocabKey=[
      {"word":"制服","reading":"せいふく","meaning":"uniform"},
      {"word":"集中","reading":"しゅうちゅう","meaning":"concentration"},
      {"word":"平等","reading":"びょうどう","meaning":"equality"},
      {"word":"表現","reading":"ひょうげん","meaning":"expression"},
      {"word":"機会","reading":"きかい","meaning":"opportunity"},
    ],
    questions=[
      {"prompt":"What do A and B disagree about?","choices":["Study hours","Whether uniforms are good","School fees","Class size"],
       "answerIndex":1,"explain":"A supports uniforms; B opposes them."},
      {"prompt":"What point does only B make?","choices":["Uniforms save time","Uniforms make students equal","Choosing clothes is self-expression","Uniforms aid concentration"],
       "answerIndex":2,"explain":"B: 服を選ぶことも、自分を表現する大切な練習。"},
      {"prompt":"What advantage does A give for uniforms?","choices":["They are cheap","Everyone can be equal","They look nice","They last long"],
       "answerIndex":1,"explain":"A: みんなが平等でいられるという利点。"},
    ])

add(slug="n2-togo-city-country", jlpt="N2", readingType="統合理解", minutes=6,
    title="City or Countryside: Two Views", titleJa="都会と田舎（AとB）",
    summary="Two writers compare living in the city versus the countryside.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）{R('私','わたし')}は{R('都会','とかい')}の{R('生活','せいかつ')}が{R('好','す')}きだ。{R('店','みせ')}も{R('病院','びょういん')}も{R('近','ちか')}く、{R('何','なに')}をするにも{R('便利','べんり')}だ。",
       "english": "(A) I like city life. Shops and hospitals are close, and it's convenient for everything."},
      {"furigana": f"{R('仕事','しごと')}の{R('機会','きかい')}も{R('多','おお')}く、いろいろな{R('人','ひと')}と{R('出会','であ')}えるのも{R('魅力','みりょく')}だ。",
       "english": "There are many job opportunities, and being able to meet all sorts of people is also attractive."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('私','わたし')}は{R('田舎','いなか')}で{R('暮','く')}らしている。{R('自然','しぜん')}が{R('豊','ゆた')}かで、{R('空気','くうき')}もきれいだ。",
       "english": "(B) I live in the countryside. Nature is abundant and the air is clean."},
      {"furigana": f"{R('都会','とかい')}ほど{R('便利','べんり')}ではないが、{R('近所','きんじょ')}の{R('人','ひと')}との{R('付','つ')}き{R('合','あ')}いが{R('温','あたた')}かく、{R('心','こころ')}が{R('落','お')}ち{R('着','つ')}く。",
       "english": "It's not as convenient as the city, but relations with neighbors are warm, and it's calming."},
    ],
    vocabKey=[
      {"word":"都会","reading":"とかい","meaning":"city"},
      {"word":"魅力","reading":"みりょく","meaning":"charm, appeal"},
      {"word":"田舎","reading":"いなか","meaning":"countryside"},
      {"word":"自然","reading":"しぜん","meaning":"nature"},
      {"word":"近所","reading":"きんじょ","meaning":"neighborhood"},
    ],
    questions=[
      {"prompt":"What does A value most?","choices":["Clean air","Convenience and opportunity","Quiet","Cheap rent"],
       "answerIndex":1,"explain":"A: 何をするにも便利／仕事の機会も多い。"},
      {"prompt":"What does B value that A does not mention?","choices":["Many shops","Warm ties with neighbors","Job opportunities","Hospitals nearby"],
       "answerIndex":1,"explain":"B: 近所の人との付き合いが温かく、心が落ち着く。"},
      {"prompt":"What do both writers do?","choices":["Complain about their home","Explain why they like where they live","Want to move","Dislike nature"],
       "answerIndex":1,"explain":"Both give reasons they like their chosen place."},
    ])

add(slug="n2-togo-breakfast", jlpt="N2", readingType="統合理解", minutes=6,
    title="Is Breakfast Necessary? Two Views", titleJa="朝食は必要か（AとB）",
    summary="Two texts disagree about whether breakfast is necessary.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）{R('朝食','ちょうしょく')}は{R('一日','いちにち')}の{R('元気','げんき')}のもとだ。{R('朝','あさ')}しっかり{R('食','た')}べることで、{R('頭','あたま')}も{R('体','からだ')}もよく{R('働','はたら')}く。",
       "english": "(A) Breakfast is the source of a day's energy. By eating properly in the morning, both head and body work well."},
      {"furigana": f"{R('特','とく')}に{R('成長期','せいちょうき')}の{R('子','こ')}どもには、{R('欠','か')}かせないものだと{R('考','かんが')}えられている。",
       "english": "Especially for growing children, it's considered indispensable."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('無理','むり')}に{R('朝食','ちょうしょく')}をとる{R('必要','ひつよう')}はないという{R('意見','いけん')}もある。お{R('腹','なか')}がすいていないのに{R('食','た')}べるのは、かえって{R('体','からだ')}によくない。",
       "english": "(B) There's also the view that there's no need to force yourself to eat breakfast. Eating when you're not hungry is rather bad for the body."},
      {"furigana": f"{R('大切','たいせつ')}なのは{R('時間','じかん')}ではなく、{R('自分','じぶん')}の{R('体','からだ')}の{R('調子','ちょうし')}に{R('合','あ')}わせることだろう。",
       "english": "What matters is not the time, but matching it to your own body's condition."},
    ],
    vocabKey=[
      {"word":"朝食","reading":"ちょうしょく","meaning":"breakfast"},
      {"word":"成長期","reading":"せいちょうき","meaning":"growth period"},
      {"word":"欠かせない","reading":"かかせない","meaning":"indispensable"},
      {"word":"意見","reading":"いけん","meaning":"opinion"},
      {"word":"調子","reading":"ちょうし","meaning":"condition"},
    ],
    questions=[
      {"prompt":"What is A's position?","choices":["Skip breakfast","Breakfast is the source of energy","Eat only lunch","Breakfast harms children"],
       "answerIndex":1,"explain":"A: 朝食は一日の元気のもとだ。"},
      {"prompt":"What does B emphasize?","choices":["Always eat at 7 a.m.","Match eating to your body's condition","Never eat breakfast","Eat more at night"],
       "answerIndex":1,"explain":"B: 自分の体の調子に合わせることだろう。"},
      {"prompt":"On what do A and B agree?","choices":["Breakfast timing rules","Nothing — they take opposite stances","Children should skip it","Breakfast is unhealthy"],
       "answerIndex":1,"explain":"A says it's indispensable; B says it isn't always necessary."},
    ])

# ── N2 主張理解 (editorial / argument, long) ─────────────────────
add(slug="n2-shucho-plastic", jlpt="N2", readingType="主張理解", minutes=7,
    title="Rethinking Plastic", titleJa="プラスチックを見直す",
    summary="An opinion editorial arguing for reducing plastic use.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}たちの{R('生活','せいかつ')}は、プラスチックなしでは{R('考','かんが')}えられないほど{R('便利','べんり')}になった。しかし、その{R('便利','べんり')}さの{R('裏','うら')}には{R('大','おお')}きな{R('問題','もんだい')}が{R('隠','かく')}れている。",
       "english": "Our lives have become so convenient that they can't be imagined without plastic. But behind that convenience, a large problem is hidden."},
      {"furigana": f"{R('捨','す')}てられたプラスチックの{R('多','おお')}くは、{R('海','うみ')}に{R('流','なが')}れ{R('込','こ')}み、{R('魚','さかな')}や{R('鳥','とり')}の{R('命','いのち')}を{R('奪','うば')}っている。それはやがて、{R('私','わたし')}たちの{R('食卓','しょくたく')}にも{R('影響','えいきょう')}を{R('与','あた')}えるだろう。",
       "english": "Much of the discarded plastic flows into the sea, taking the lives of fish and birds. That will eventually affect our dinner tables too."},
      {"furigana": f"「{R('自分','じぶん')}{R('一人','ひとり')}が{R('変','か')}わっても{R('意味','いみ')}がない」と{R('考','かんが')}える{R('人','ひと')}もいるだろう。だが、その{R('小','ちい')}さな{R('行動','こうどう')}こそが、{R('社会','しゃかい')}を{R('動','うご')}かす{R('力','ちから')}になる。",
       "english": "Some may think, 'Even if I alone change, it's meaningless.' But it is precisely those small actions that become the force to move society."},
      {"furigana": f"{R('買','か')}い{R('物','もの')}に{R('袋','ふくろ')}を{R('持','も')}っていく。それだけでも{R('立派','りっぱ')}な{R('第一歩','だいいっぽ')}だ。{R('今','いま')}こそ、{R('私','わたし')}たちの{R('習慣','しゅうかん')}を{R('見直','みなお')}すときではないだろうか。",
       "english": "Bringing your own bag when shopping — even that is a fine first step. Now is surely the time to reconsider our habits."},
    ],
    vocabKey=[
      {"word":"裏","reading":"うら","meaning":"the back, hidden side"},
      {"word":"奪う","reading":"うばう","meaning":"to take away"},
      {"word":"影響","reading":"えいきょう","meaning":"influence, effect"},
      {"word":"行動","reading":"こうどう","meaning":"action"},
      {"word":"習慣","reading":"しゅうかん","meaning":"habit, custom"},
    ],
    questions=[
      {"prompt":"What is the writer's main claim?","choices":["Plastic is harmless","We should reconsider our plastic habits","Plastic should be banned by law","The sea is already lost"],
       "answerIndex":1,"explain":"今こそ、私たちの習慣を見直すとき。"},
      {"prompt":"How does the writer answer 'one person can't make a difference'?","choices":["Agrees it's pointless","Small actions move society","Only governments matter","It's too late"],
       "answerIndex":1,"explain":"その小さな行動こそが、社会を動かす力になる。"},
      {"prompt":"What concrete first step is suggested?","choices":["Stop eating fish","Bring your own shopping bag","Move away from the coast","Buy more plastic"],
       "answerIndex":1,"explain":"買い物に袋を持っていく。立派な第一歩だ。"},
    ])

add(slug="n2-shucho-failure", jlpt="N2", readingType="主張理解", minutes=7,
    title="The Value of Failure", titleJa="失敗の価値",
    summary="An editorial arguing that failure has value.",
    paragraphs=[
      {"furigana": f"{R('多','おお')}くの{R('人','ひと')}は、{R('失敗','しっぱい')}を{R('恐','おそ')}れる。できることなら、{R('失敗','しっぱい')}などしたくないと{R('思','おも')}うのは{R('自然','しぜん')}なことだ。",
       "english": "Many people fear failure. It's natural to think you'd rather not fail if you can help it."},
      {"furigana": f"しかし、{R('失敗','しっぱい')}をまったくしない{R('人','ひと')}は、{R('新','あたら')}しいことにちょうせんしていないとも{R('言','い')}える。",
       "english": "However, it can also be said that someone who never fails at all isn't taking on anything new."},
      {"furigana": f"{R('失敗','しっぱい')}から{R('学','まな')}んだことは、{R('成功','せいこう')}から{R('得','え')}たものよりも{R('深','ふか')}く{R('記憶','きおく')}に{R('残','のこ')}る。なぜ{R('失敗','しっぱい')}したのかを{R('考','かんが')}えることで、{R('人','ひと')}は{R('成長','せいちょう')}するのだ。",
       "english": "What you learn from failure remains in memory more deeply than what you gain from success. By thinking about why you failed, a person grows."},
      {"furigana": f"だからこそ、{R('失敗','しっぱい')}を{R('過度','かど')}に{R('恐','おそ')}れる{R('必要','ひつよう')}はない。{R('大切','たいせつ')}なのは、{R('失敗','しっぱい')}の{R('後','あと')}にどう{R('行動','こうどう')}するかである。",
       "english": "That's exactly why there's no need to fear failure excessively. What matters is how you act after failing."},
    ],
    vocabKey=[
      {"word":"恐れる","reading":"おそれる","meaning":"to fear"},
      {"word":"ちょうせん","reading":"ちょうせん","meaning":"challenge"},
      {"word":"記憶","reading":"きおく","meaning":"memory"},
      {"word":"成長","reading":"せいちょう","meaning":"growth"},
      {"word":"過度","reading":"かど","meaning":"excessive"},
    ],
    questions=[
      {"prompt":"What can be said about someone who never fails?","choices":["They are the wisest","They aren't trying anything new","They will succeed most","They fear nothing"],
       "answerIndex":1,"explain":"失敗をまったくしない人は、新しいことに挑戦していない。"},
      {"prompt":"Why does failure aid growth, per the writer?","choices":["It is painful","Thinking about why you failed makes you grow","It saves money","It impresses others"],
       "answerIndex":1,"explain":"なぜ失敗したのかを考えることで、人は成長する。"},
      {"prompt":"What does the writer say truly matters?","choices":["Never failing","How you act after failing","Avoiding challenges","Winning quickly"],
       "answerIndex":1,"explain":"大切なのは、失敗の後にどう行動するか。"},
    ])

add(slug="n2-shucho-time", jlpt="N2", readingType="主張理解", minutes=7,
    title="Making Time for Yourself", titleJa="自分の時間を持つ",
    summary="An editorial arguing for the importance of personal time.",
    paragraphs=[
      {"furigana": f"{R('現代人','げんだいじん')}は、{R('毎日','まいにち')}{R('仕事','しごと')}や{R('用事','ようじ')}に{R('追','お')}われ、ゆっくり{R('休','やす')}む{R('時間','じかん')}が{R('少','すく')}ない。",
       "english": "Modern people are chased every day by work and errands, and have little time to rest slowly."},
      {"furigana": f"しかし、{R('何','なに')}もしない{R('時間','じかん')}は、{R('決','けっ')}して{R('無駄','むだ')}ではない。{R('頭','あたま')}を{R('休','やす')}めることで、{R('新','あたら')}しい{R('考','かんが')}えが{R('生','う')}まれることも{R('多','おお')}い。",
       "english": "However, time doing nothing is by no means wasted. By resting the mind, new ideas are often born."},
      {"furigana": f"{R('忙','いそが')}しさの{R('中','なか')}でも、{R('意識','いしき')}して{R('自分','じぶん')}の{R('時間','じかん')}をつくることが{R('必要','ひつよう')}だ。{R('好','す')}きな{R('音楽','おんがく')}を{R('聞','き')}くだけでもいい。",
       "english": "Even amid busyness, it's necessary to consciously make time for yourself. Even just listening to music you like is fine."},
      {"furigana": f"{R('心','こころ')}に{R('余裕','よゆう')}があってこそ、{R('周','まわ')}りの{R('人','ひと')}にもやさしくなれるのではないだろうか。",
       "english": "It is precisely when you have room in your heart that you can be kind to those around you, isn't it?"},
    ],
    vocabKey=[
      {"word":"現代人","reading":"げんだいじん","meaning":"modern people"},
      {"word":"用事","reading":"ようじ","meaning":"errand, business"},
      {"word":"意識","reading":"いしき","meaning":"consciousness, awareness"},
      {"word":"余裕","reading":"よゆう","meaning":"room, margin, leeway"},
      {"word":"無駄","reading":"むだ","meaning":"waste"},
    ],
    questions=[
      {"prompt":"How does the writer describe time doing nothing?","choices":["A waste","By no means wasted","A luxury","A duty"],
       "answerIndex":1,"explain":"何もしない時間は、決して無駄ではない。"},
      {"prompt":"What does the writer say is necessary amid busyness?","choices":["Work harder","Consciously make time for yourself","Sleep less","Do more errands"],
       "answerIndex":1,"explain":"意識して自分の時間をつくることが必要だ。"},
      {"prompt":"What does having room in your heart allow?","choices":["Earning more","Being kind to others","Sleeping more","Working faster"],
       "answerIndex":1,"explain":"心に余裕があってこそ、周りの人にもやさしくなれる。"},
    ])

# ── N2 情報検索 ─────────────────────────────────────────────────
add(slug="n2-joho-workshop", jlpt="N2", readingType="情報検索", minutes=5,
    title="Workshop Application Guide", titleJa="講座の申込案内",
    summary="Match applicants to workshops under stated conditions.",
    paragraphs=[
      {"furigana": f"{R('市民','しみん')}{R('講座','こうざ')}　{R('申込','もうしこみ')}{R('案内','あんない')}",
       "english": "Citizens' Workshops — Application Guide"},
      {"furigana": f"①パソコン{R('入門','にゅうもん')}：{R('平日','へいじつ')}{R('昼','ひる')}　{R('定員','ていいん')}１０{R('名','めい')}　{R('先着順','せんちゃくじゅん')}",
       "english": "① Intro to PCs: weekday daytime, capacity 10, first-come-first-served"},
      {"furigana": f"②{R('料理','りょうり')}{R('教室','きょうしつ')}：{R('土日','どにち')}　{R('定員','ていいん')}２０{R('名','めい')}　{R('抽選','ちゅうせん')}",
       "english": "② Cooking class: weekends, capacity 20, by lottery"},
      {"furigana": f"③{R('外国語','がいこくご')}{R('会話','かいわ')}：{R('平日','へいじつ')}{R('夜','よる')}　{R('定員','ていいん')}１５{R('名','めい')}　{R('経験者','けいけんしゃ')}のみ",
       "english": "③ Foreign-language conversation: weekday evenings, capacity 15, experienced only"},
      {"furigana": f"※{R('申込','もうしこみ')}は{R('締切','しめきり')}までに{R('窓口','まどぐち')}かウェブで。{R('抽選','ちゅうせん')}の{R('結果','けっか')}は{R('後日','ごじつ')}{R('連絡','れんらく')}します。",
       "english": "* Apply by the deadline at the counter or online. Lottery results will be announced later."},
    ],
    vocabKey=[
      {"word":"講座","reading":"こうざ","meaning":"course, workshop"},
      {"word":"定員","reading":"ていいん","meaning":"capacity"},
      {"word":"先着順","reading":"せんちゃくじゅん","meaning":"first-come order"},
      {"word":"抽選","reading":"ちゅうせん","meaning":"lottery"},
      {"word":"経験者","reading":"けいけんしゃ","meaning":"experienced person"},
    ],
    questions=[
      {"prompt":"A beginner free only on weekday evenings can apply for…","choices":["① PC intro","② Cooking","③ Foreign language","None of them"],
       "answerIndex":3,"explain":"③ is weekday evening but 経験者のみ (experienced only); a beginner can't join it, and ①/② don't fit the schedule."},
      {"prompt":"How is the cooking class allocated?","choices":["First-come","By lottery","By interview","By age"],
       "answerIndex":1,"explain":"②料理教室…抽選。"},
    ])

add(slug="n2-joho-shipping", jlpt="N2", readingType="情報検索", minutes=5,
    title="Delivery Service Rates", titleJa="宅配便の料金表",
    summary="Read a delivery-rate table and compute the right option.",
    paragraphs=[
      {"furigana": f"はやぶさ{R('宅配便','たくはいびん')}　{R('料金','りょうきん')}と{R('日数','にっすう')}",
       "english": "Hayabusa Delivery — Rates and Days"},
      {"furigana": f"{R('通常','つうじょう')}{R('便','びん')}：{R('全国','ぜんこく')}{R('一律','いちりつ')}８００{R('円','えん')}　／　２〜３{R('日','にち')}で{R('到着','とうちゃく')}",
       "english": "Standard: nationwide flat rate 800 yen / arrives in 2–3 days"},
      {"furigana": f"{R('速達','そくたつ')}{R('便','びん')}：１２００{R('円','えん')}　／　{R('翌日','よくじつ')}{R('到着','とうちゃく')}",
       "english": "Express: 1,200 yen / arrives next day"},
      {"furigana": f"{R('冷蔵','れいぞう')}{R('便','びん')}：{R('通常','つうじょう')}{R('料金','りょうきん')}＋３００{R('円','えん')}",
       "english": "Refrigerated: standard rate + 300 yen"},
      {"furigana": f"※{R('午前','ごぜん')}{R('中','ちゅう')}の{R('受付','うけつけ')}{R('分','ぶん')}のみ、その{R('日','ひ')}のうちに{R('発送','はっそう')}します。",
       "english": "* Only items accepted in the morning are shipped the same day."},
    ],
    vocabKey=[
      {"word":"宅配便","reading":"たくはいびん","meaning":"home delivery"},
      {"word":"一律","reading":"いちりつ","meaning":"uniform, flat"},
      {"word":"到着","reading":"とうちゃく","meaning":"arrival"},
      {"word":"速達","reading":"そくたつ","meaning":"express"},
      {"word":"発送","reading":"はっそう","meaning":"shipping out"},
    ],
    questions=[
      {"prompt":"You want a chilled item delivered as fast as possible. What do you pay?","choices":["800 yen","1,100 yen","1,200 yen","1,500 yen"],
       "answerIndex":3,"explain":"速達1,200 + 冷蔵300 = 1,500円."},
      {"prompt":"Which items ship the same day?","choices":["All items","Only morning-accepted items","Express only","Refrigerated only"],
       "answerIndex":1,"explain":"午前中の受付分のみ、その日のうちに発送。"},
    ])

add(slug="n2-joho-scholarship", jlpt="N2", readingType="情報検索", minutes=5,
    title="Scholarship Requirements", titleJa="奨学金の案内",
    summary="Check applicant eligibility against scholarship conditions.",
    paragraphs=[
      {"furigana": f"さくら{R('奨学金','しょうがくきん')}　{R('募集','ぼしゅう')}{R('案内','あんない')}",
       "english": "Sakura Scholarship — Application Guide"},
      {"furigana": f"{R('対象','たいしょう')}：{R('本校','ほんこう')}の{R('学生','がくせい')}で、{R('成績','せいせき')}が{R('平均','へいきん')}{R('以上','いじょう')}の{R('方','かた')}。",
       "english": "Eligible: students of this school with grades at or above average."},
      {"furigana": f"{R('金額','きんがく')}：{R('月','つき')}３{R('万','まん')}{R('円','えん')}（１{R('年間','ねんかん')}）。{R('返済','へんさい')}は{R('不要','ふよう')}です。",
       "english": "Amount: 30,000 yen/month (for one year). No repayment required."},
      {"furigana": f"{R('提出','ていしゅつ')}{R('書類','しょるい')}：{R('願書','がんしょ')}と{R('成績表','せいせきひょう')}。{R('保護者','ほごしゃ')}の{R('署名','しょめい')}も{R('必要','ひつよう')}です。",
       "english": "Documents: application form and transcript. A guardian's signature is also required."},
      {"furigana": f"※{R('他','ほか')}の{R('奨学金','しょうがくきん')}を{R('受','う')}けている{R('方','かた')}は、{R('申','もう')}し{R('込','こ')}めません。",
       "english": "* Those receiving another scholarship cannot apply."},
    ],
    vocabKey=[
      {"word":"奨学金","reading":"しょうがくきん","meaning":"scholarship"},
      {"word":"対象","reading":"たいしょう","meaning":"eligible target"},
      {"word":"返済","reading":"へんさい","meaning":"repayment"},
      {"word":"提出","reading":"ていしゅつ","meaning":"submission"},
      {"word":"保護者","reading":"ほごしゃ","meaning":"guardian"},
    ],
    questions=[
      {"prompt":"Who is eligible?","choices":["Anyone","This school's students with average-or-above grades","Only first-years","Teachers"],
       "answerIndex":1,"explain":"本校の学生で、成績が平均以上の方。"},
      {"prompt":"Who cannot apply?","choices":["Those with a guardian","Those already receiving another scholarship","Those with a transcript","Second-years"],
       "answerIndex":1,"explain":"他の奨学金を受けている方は、申し込めません。"},
    ])


# ═══════════════════════════════ N1 ═══════════════════════════════
# ── N1 中文 ──────────────────────────────────────────────────────
add(slug="n1-chubun-ai-work", jlpt="N1", readingType="中文", minutes=6,
    title="AI and the Future of Work", titleJa="AIと仕事の未来",
    summary="An analytical passage on how AI is reshaping work.",
    paragraphs=[
      {"furigana": f"{R('人工','じんこう')}{R('知能','ちのう')}の{R('発達','はったつ')}によって、{R('人間','にんげん')}の{R('仕事','しごと')}の{R('多','おお')}くが{R('機械','きかい')}に{R('取','と')}って{R('代','か')}わられると{R('言','い')}われている。",
       "english": "With the development of artificial intelligence, it's said that many human jobs will be replaced by machines."},
      {"furigana": f"しかし、{R('歴史','れきし')}を{R('振','ふ')}り{R('返','かえ')}れば、{R('新','あたら')}しい{R('技術','ぎじゅつ')}が{R('生','う')}まれるたびに、{R('別','べつ')}の{R('仕事','しごと')}もまた{R('生','う')}まれてきた。",
       "english": "However, if we look back at history, each time a new technology has emerged, other jobs have also been created."},
      {"furigana": f"{R('重要','じゅうよう')}なのは、{R('機械','きかい')}にできないことは{R('何','なに')}かを{R('見','み')}きわめ、{R('人間','にんげん')}ならではの{R('能力','のうりょく')}を{R('磨','みが')}くことだろう。",
       "english": "What's important is probably to discern what machines cannot do and to hone the abilities unique to humans."},
      {"furigana": f"{R('技術','ぎじゅつ')}を{R('恐','おそ')}れるのではなく、いかに{R('付','つ')}き{R('合','あ')}っていくかが{R('問','と')}われている。",
       "english": "Rather than fearing technology, how we get along with it is what is being called into question."},
    ],
    vocabKey=[
      {"word":"人工知能","reading":"じんこうちのう","meaning":"artificial intelligence"},
      {"word":"発達","reading":"はったつ","meaning":"development"},
      {"word":"振り返る","reading":"ふりかえる","meaning":"to look back"},
      {"word":"見きわめる","reading":"みきわめる","meaning":"to discern"},
      {"word":"能力","reading":"のうりょく","meaning":"ability"},
    ],
    questions=[
      {"prompt":"What does history suggest about new technology?","choices":["It destroys all jobs","New jobs are also created","Nothing changes","Machines always fail"],
       "answerIndex":1,"explain":"新しい技術が生まれるたびに、別の仕事もまた生まれてきた。"},
      {"prompt":"What does the writer say is important?","choices":["Fearing technology","Honing abilities unique to humans","Banning AI","Working faster"],
       "answerIndex":1,"explain":"人間ならではの能力を磨くことだろう。"},
    ])

add(slug="n1-chubun-language-change", jlpt="N1", readingType="中文", minutes=6,
    title="Is Language Decay?", titleJa="言葉の乱れ",
    summary="An analytical passage on how language changes over time.",
    paragraphs=[
      {"furigana": f"「{R('最近','さいきん')}の{R('若者','わかもの')}の{R('言葉','ことば')}は{R('乱','みだ')}れている」という{R('声','こえ')}は、いつの{R('時代','じだい')}にも{R('聞','き')}かれる。",
       "english": "The voice saying 'young people's language these days is corrupted' is heard in every era."},
      {"furigana": f"しかし、{R('言葉','ことば')}は{R('生','い')}き{R('物','もの')}であり、{R('時代','じだい')}とともに{R('変化','へんか')}するのが{R('自然','しぜん')}な{R('姿','すがた')}である。",
       "english": "However, language is a living thing, and changing along with the times is its natural form."},
      {"furigana": f"{R('今','いま')}では{R('正','ただ')}しいとされる{R('表現','ひょうげん')}も、かつては「{R('誤','あやま')}り」とされていたものが{R('少','すく')}なくない。",
       "english": "Not a few expressions considered correct today were once regarded as 'errors.'"},
      {"furigana": f"{R('変化','へんか')}を{R('一方的','いっぽうてき')}に{R('嘆','なげ')}くのではなく、その{R('背景','はいけい')}を{R('冷静','れいせい')}に{R('見','み')}つめる{R('態度','たいど')}が{R('求','もと')}められる。",
       "english": "Rather than one-sidedly lamenting change, an attitude of calmly examining its background is called for."},
    ],
    vocabKey=[
      {"word":"乱れる","reading":"みだれる","meaning":"to be disordered"},
      {"word":"姿","reading":"すがた","meaning":"form, figure"},
      {"word":"誤り","reading":"あやまり","meaning":"error"},
      {"word":"嘆く","reading":"なげく","meaning":"to lament"},
      {"word":"背景","reading":"はいけい","meaning":"background"},
    ],
    questions=[
      {"prompt":"How does the writer describe language?","choices":["A fixed rule","A living thing that changes","A machine","A mistake"],
       "answerIndex":1,"explain":"言葉は生き物であり、時代とともに変化する。"},
      {"prompt":"What attitude does the writer recommend?","choices":["Lamenting change","Calmly examining its background","Forbidding new words","Ignoring young people"],
       "answerIndex":1,"explain":"その背景を冷静に見つめる態度が求められる。"},
    ])

add(slug="n1-chubun-tourism", jlpt="N1", readingType="中文", minutes=6,
    title="The Two Faces of Tourism", titleJa="観光の光と影",
    summary="An analytical passage on the benefits and harms of tourism.",
    paragraphs=[
      {"furigana": f"{R('観光','かんこう')}{R('客','きゃく')}の{R('増加','ぞうか')}は、{R('地域','ちいき')}に{R('大','おお')}きな{R('利益','りえき')}をもたらす{R('一方','いっぽう')}で、さまざまな{R('問題','もんだい')}も{R('引','ひ')}き{R('起','お')}こしている。",
       "english": "The increase in tourists brings great profit to a region, while also causing various problems."},
      {"furigana": f"{R('有名','ゆうめい')}な{R('観光地','かんこうち')}では、{R('道路','どうろ')}の{R('混雑','こんざつ')}や、ごみの{R('増加','ぞうか')}に{R('住民','じゅうみん')}が{R('悩','なや')}まされている。",
       "english": "At famous tourist spots, residents are troubled by road congestion and increasing garbage."},
      {"furigana": f"{R('経済','けいざい')}の{R('発展','はってん')}と、{R('住民','じゅうみん')}の{R('暮','く')}らしの{R('質','しつ')}を、どう{R('両立','りょうりつ')}させるかが{R('課題','かだい')}である。",
       "english": "How to balance economic development with residents' quality of life is the challenge."},
      {"furigana": f"{R('観光','かんこう')}の{R('恵','めぐ')}みを{R('生','い')}かしつつ、{R('地域','ちいき')}の{R('未来','みらい')}を{R('守','まも')}る{R('工夫','くふう')}が{R('必要','ひつよう')}だ。",
       "english": "It's necessary to devise ways to protect a region's future while making use of tourism's blessings."},
    ],
    vocabKey=[
      {"word":"増加","reading":"ぞうか","meaning":"increase"},
      {"word":"利益","reading":"りえき","meaning":"profit"},
      {"word":"混雑","reading":"こんざつ","meaning":"congestion"},
      {"word":"両立","reading":"りょうりつ","meaning":"balancing two things"},
      {"word":"課題","reading":"かだい","meaning":"issue, challenge"},
    ],
    questions=[
      {"prompt":"What problems do residents face at tourist spots?","choices":["Higher taxes","Congestion and garbage","Fewer shops","Louder music"],
       "answerIndex":1,"explain":"道路の混雑や、ごみの増加に住民が悩まされている。"},
      {"prompt":"What is the stated challenge?","choices":["Attracting more tourists","Balancing economy and residents' quality of life","Building hotels","Lowering prices"],
       "answerIndex":1,"explain":"経済の発展と、住民の暮らしの質を、どう両立させるか。"},
    ])

# ── N1 長文 ──────────────────────────────────────────────────────
add(slug="n1-chobun-craftsman", jlpt="N1", readingType="長文", minutes=8,
    title="The Craftsman's Hands", titleJa="職人の手",
    summary="A long reflective essay on traditional craftsmanship.",
    paragraphs=[
      {"furigana": f"ある{R('小','ちい')}さな{R('町','まち')}に、{R('五十年','ごじゅうねん')}{R('以上','いじょう')}{R('刃物','はもの')}を{R('作','つく')}り{R('続','つづ')}けてきた{R('職人','しょくにん')}がいる。",
       "english": "In a certain small town, there is a craftsman who has kept making blades for over fifty years."},
      {"furigana": f"{R('機械','きかい')}を{R('使','つか')}えば、{R('同','おな')}じものを{R('速','はや')}く、{R('安','やす')}く{R('作','つく')}れる。それでも{R('彼','かれ')}は、{R('一本','いっぽん')}ずつ{R('手','て')}で{R('仕上','しあ')}げることにこだわる。",
       "english": "If you use machines, you can make the same thing faster and cheaper. Even so, he insists on finishing each one by hand."},
      {"furigana": f"「{R('道具','どうぐ')}は{R('使','つか')}う{R('人','ひと')}の{R('手','て')}の{R('一部','いちぶ')}になる。だから、{R('心','こころ')}を{R('込','こ')}めて{R('作','つく')}らなければならない」と{R('彼','かれ')}は{R('語','かた')}る。",
       "english": "\"A tool becomes part of the hand of the person who uses it. That's why I must make it with all my heart,\" he says."},
      {"furigana": f"{R('効率','こうりつ')}が{R('何','なに')}よりも{R('重視','じゅうし')}される{R('現代','げんだい')}において、{R('彼','かれ')}のような{R('姿勢','しせい')}は{R('古','ふる')}くさいと{R('思','おも')}われるかもしれない。",
       "english": "In an age where efficiency is valued above all, an attitude like his might be thought old-fashioned."},
      {"furigana": f"しかし、{R('使','つか')}う{R('人','ひと')}のことを{R('思','おも')}い{R('浮','う')}かべながら{R('物','もの')}を{R('作','つく')}るという{R('姿勢','しせい')}は、{R('時代','じだい')}が{R('変','か')}わっても{R('失','うしな')}ってはならないものではないだろうか。",
       "english": "But the attitude of making things while picturing the person who will use them — isn't it something we must not lose even as the times change?"},
    ],
    vocabKey=[
      {"word":"刃物","reading":"はもの","meaning":"blade, cutlery"},
      {"word":"仕上げる","reading":"しあげる","meaning":"to finish"},
      {"word":"効率","reading":"こうりつ","meaning":"efficiency"},
      {"word":"重視","reading":"じゅうし","meaning":"emphasis, valuing"},
      {"word":"姿勢","reading":"しせい","meaning":"attitude, posture"},
    ],
    questions=[
      {"prompt":"Why does the craftsman finish each blade by hand?","choices":["It's cheaper","A tool becomes part of the user's hand","Machines are unavailable","To sell faster"],
       "answerIndex":1,"explain":"道具は使う人の手の一部になる…心を込めて作らなければならない。"},
      {"prompt":"How might his attitude be seen today?","choices":["Cutting-edge","Old-fashioned","Illegal","Common"],
       "answerIndex":1,"explain":"彼のような姿勢は古くさいと思われるかもしれない。"},
      {"prompt":"What does the writer conclude?","choices":["Efficiency is everything","Making things for the user must not be lost","Machines should be banned","Craftsmen earn too little"],
       "answerIndex":1,"explain":"時代が変わっても失ってはならないものではないだろうか。"},
    ])

add(slug="n1-chobun-silence", jlpt="N1", readingType="長文", minutes=8,
    title="The Meaning of Silence", titleJa="沈黙の意味",
    summary="A long essay on the role of silence in communication.",
    paragraphs=[
      {"furigana": f"{R('会話','かいわ')}において、{R('言葉','ことば')}と{R('同','おな')}じくらい{R('大切','たいせつ')}なものがある。それは「{R('沈黙','ちんもく')}」である。",
       "english": "In conversation, there is something as important as words. That is 'silence.'"},
      {"furigana": f"{R('欧米','おうべい')}では、{R('沈黙','ちんもく')}は{R('気','き')}まずいものと{R('感','かん')}じられることが{R('多','おお')}い。しかし{R('日本','にほん')}では、{R('言葉','ことば')}にしないことに{R('意味','いみ')}を{R('見','み')}いだす{R('文化','ぶんか')}がある。",
       "english": "In the West, silence is often felt to be awkward. But in Japan, there is a culture that finds meaning in not putting things into words."},
      {"furigana": f"{R('相手','あいて')}の{R('気持','きも')}ちを{R('察','さっ')}し、あえて{R('何','なに')}も{R('言','い')}わない。そこには、{R('言葉','ことば')}{R('以上','いじょう')}の{R('思','おも')}いやりが{R('込','こ')}められていることがある。",
       "english": "You sense the other person's feelings and deliberately say nothing. Sometimes a consideration beyond words is contained there."},
      {"furigana": f"もちろん、{R('沈黙','ちんもく')}が{R('誤解','ごかい')}を{R('生','う')}むこともある。{R('伝','つた')}えるべきことを{R('伝','つた')}えない{R('言','い')}い{R('訳','わけ')}に{R('使','つか')}ってはならない。",
       "english": "Of course, silence can also give rise to misunderstanding. It must not be used as an excuse for failing to convey what should be conveyed."},
      {"furigana": f"{R('話','はな')}すべきときと、{R('黙','だま')}るべきとき。その{R('区別','くべつ')}こそが、{R('本当','ほんとう')}の{R('会話','かいわ')}の{R('力','ちから')}なのかもしれない。",
       "english": "When to speak and when to stay silent — that very distinction may be the true power of conversation."},
    ],
    vocabKey=[
      {"word":"沈黙","reading":"ちんもく","meaning":"silence"},
      {"word":"気まずい","reading":"きまずい","meaning":"awkward"},
      {"word":"察する","reading":"さっする","meaning":"to sense, guess"},
      {"word":"誤解","reading":"ごかい","meaning":"misunderstanding"},
      {"word":"区別","reading":"くべつ","meaning":"distinction"},
    ],
    questions=[
      {"prompt":"How is silence often felt in the West, per the writer?","choices":["Comfortable","Awkward","Respectful","Meaningless"],
       "answerIndex":1,"explain":"欧米では、沈黙は気まずいものと感じられることが多い。"},
      {"prompt":"What warning does the writer give about silence?","choices":["It is always good","It can cause misunderstanding","It is illegal","It is rude"],
       "answerIndex":1,"explain":"沈黙が誤解を生むこともある。"},
      {"prompt":"What may be the true power of conversation?","choices":["Speaking a lot","Distinguishing when to speak and stay silent","Never being silent","Using long words"],
       "answerIndex":1,"explain":"話すべきときと、黙るべきとき。その区別こそが…。"},
    ])

add(slug="n1-chobun-map", jlpt="N1", readingType="長文", minutes=8,
    title="A World Without Maps", titleJa="地図を持たない旅",
    summary="A long reflective essay on travel and getting lost.",
    paragraphs=[
      {"furigana": f"スマートフォンさえあれば、{R('見','み')}{R('知','し')}らぬ{R('土地','とち')}でも{R('道','みち')}に{R('迷','まよ')}うことはほとんどない。",
       "english": "As long as you have a smartphone, you almost never lose your way even in unfamiliar land."},
      {"furigana": f"しかし、{R('道','みち')}に{R('迷','まよ')}うからこそ{R('出会','であ')}える{R('風景','ふうけい')}があることを、{R('私','わたし')}たちは{R('忘','わす')}れがちだ。",
       "english": "But we tend to forget that there are scenes we can encounter precisely because we lose our way."},
      {"furigana": f"{R('偶然','ぐうぜん')}{R('入','はい')}り{R('込','こ')}んだ{R('路地','ろじ')}で、{R('思','おも')}いがけない{R('店','みせ')}や{R('人','ひと')}に{R('出会','であ')}う。それは、{R('計画','けいかく')}どおりの{R('旅','たび')}では{R('得','え')}られない{R('経験','けいけん')}だ。",
       "english": "In an alley you happened to wander into, you meet an unexpected shop or person. That is an experience you can't get from a trip that goes exactly as planned."},
      {"furigana": f"{R('効率','こうりつ')}よく{R('目的地','もくてきち')}に{R('着','つ')}くことばかりを{R('考','かんが')}えていると、{R('道','みち')}の{R('途中','とちゅう')}にある{R('豊','ゆた')}かさを{R('見','み')}のがしてしまう。",
       "english": "If you think only about reaching your destination efficiently, you overlook the richness that lies along the way."},
      {"furigana": f"ときには{R('地図','ちず')}を{R('閉','と')}じて、{R('自分','じぶん')}の{R('足','あし')}と{R('感覚','かんかく')}だけを{R('頼','たよ')}りに{R('歩','ある')}いてみるのも、わるくないのではないだろうか。",
       "english": "Sometimes, closing the map and walking relying only on your own feet and senses — isn't that not so bad?"},
    ],
    vocabKey=[
      {"word":"見知らぬ","reading":"みしらぬ","meaning":"unfamiliar"},
      {"word":"風景","reading":"ふうけい","meaning":"scenery"},
      {"word":"偶然","reading":"ぐうぜん","meaning":"by chance"},
      {"word":"路地","reading":"ろじ","meaning":"alley"},
      {"word":"感覚","reading":"かんかく","meaning":"sense, feeling"},
    ],
    questions=[
      {"prompt":"What do we tend to forget, per the writer?","choices":["To charge our phones","Scenes we meet by getting lost","Where we parked","The map's price"],
       "answerIndex":1,"explain":"道に迷うからこそ出会える風景がある。"},
      {"prompt":"What do you overlook by focusing only on efficiency?","choices":["The destination","The richness along the way","The map","The time"],
       "answerIndex":1,"explain":"道の途中にある豊かさを見のがしてしまう。"},
      {"prompt":"What does the writer suggest trying?","choices":["Buying a better phone","Walking by your own senses without the map","Never traveling","Planning more"],
       "answerIndex":1,"explain":"地図を閉じて、自分の足と感覚だけを頼りに歩いてみる。"},
    ])

# ── N1 統合理解 ──────────────────────────────────────────────────
add(slug="n1-togo-homework", jlpt="N1", readingType="統合理解", minutes=7,
    title="Should Homework Exist? Two Views", titleJa="宿題は必要か（AとB）",
    summary="Two commentators disagree about the value of homework.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）{R('宿題','しゅくだい')}は、{R('学習','がくしゅう')}の{R('習慣','しゅうかん')}を{R('身','み')}につけるために{R('欠','か')}かせない。{R('家','いえ')}で{R('学','まな')}ぶ{R('時間','じかん')}があってこそ、{R('授業','じゅぎょう')}の{R('内容','ないよう')}が{R('定着','ていちゃく')}する。",
       "english": "(A) Homework is indispensable for building a study habit. It is precisely because there is time to learn at home that the content of class takes root."},
      {"furigana": f"{R('自','みずか')}ら{R('机','つくえ')}に{R('向','む')}かう{R('力','ちから')}は、{R('将来','しょうらい')}にわたって{R('役','やく')}に{R('立','た')}つはずだ。",
       "english": "The ability to sit at one's desk on one's own should be useful throughout the future."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('大量','たいりょう')}の{R('宿題','しゅくだい')}は、かえって{R('学','まな')}ぶ{R('意欲','いよく')}を{R('奪','うば')}いかねない。{R('決','き')}められた{R('課題','かだい')}をこなすだけでは、{R('本当','ほんとう')}の{R('興味','きょうみ')}は{R('育','そだ')}たない。",
       "english": "(B) A large amount of homework may, on the contrary, rob students of the will to learn. Merely getting through assigned tasks does not nurture genuine interest."},
      {"furigana": f"{R('自分','じぶん')}の{R('好','す')}きなことを{R('深','ふか')}く{R('探','さぐ')}る{R('時間','じかん')}こそ、{R('今','いま')}の{R('子','こ')}どもに{R('必要','ひつよう')}なのではないか。",
       "english": "Isn't it time to deeply explore what one likes that today's children actually need?"},
    ],
    vocabKey=[
      {"word":"学習","reading":"がくしゅう","meaning":"learning"},
      {"word":"定着","reading":"ていちゃく","meaning":"taking root, settling"},
      {"word":"意欲","reading":"いよく","meaning":"will, motivation"},
      {"word":"課題","reading":"かだい","meaning":"assignment, task"},
      {"word":"探る","reading":"さぐる","meaning":"to explore, probe"},
    ],
    questions=[
      {"prompt":"What is A's core reason for homework?","choices":["It is fun","It builds a study habit and cements learning","Teachers require it","It fills time"],
       "answerIndex":1,"explain":"A: 学習の習慣を身につける…授業の内容が定着する。"},
      {"prompt":"What is B's concern about heavy homework?","choices":["It costs money","It can rob the will to learn","It's too easy","It helps too much"],
       "answerIndex":1,"explain":"B: 学ぶ意欲を奪いかねない。"},
      {"prompt":"On the value of self-directed time, A and B…","choices":["Fully agree","Emphasize different things (habit vs. free exploration)","Both reject it","Say nothing"],
       "answerIndex":1,"explain":"A prizes disciplined study; B prizes exploring one's own interests."},
    ])

add(slug="n1-togo-cashless", jlpt="N1", readingType="統合理解", minutes=7,
    title="Going Cashless: Two Views", titleJa="現金とキャッシュレス（AとB）",
    summary="Two writers weigh cashless payment against cash.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）キャッシュレス{R('化','か')}は、{R('社会','しゃかい')}に{R('多','おお')}くの{R('利点','りてん')}をもたらす。{R('支払','しはら')}いが{R('速','はや')}く、{R('現金','げんきん')}を{R('持','も')}ち{R('歩','ある')}く{R('危険','きけん')}も{R('減','へ')}る。",
       "english": "(A) Going cashless brings many advantages to society. Payment is fast, and the danger of carrying cash decreases."},
      {"furigana": f"お{R('金','かね')}の{R('流','なが')}れが{R('記録','きろく')}に{R('残','のこ')}るため、{R('管理','かんり')}もしやすくなる。",
       "english": "Because the flow of money is recorded, management also becomes easier."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('一方','いっぽう')}、{R('現金','げんきん')}には{R('現金','げんきん')}のよさがある。{R('手','て')}に{R('取','と')}って{R('数','かぞ')}えることで、{R('使','つか')}いすぎを{R('防','ふせ')}ぐことができる。",
       "english": "(B) On the other hand, cash has its own merits. By taking it in hand and counting it, you can prevent overspending."},
      {"furigana": f"また、{R('電気','でんき')}や{R('通信','つうしん')}が{R('止','と')}まれば{R('使','つか')}えなくなる{R('仕組','しく')}みに、すべてを{R('頼','たよ')}るのは{R('危','あぶ')}うい。",
       "english": "Also, relying entirely on a system that becomes unusable if electricity or communications stop is risky."},
    ],
    vocabKey=[
      {"word":"現金","reading":"げんきん","meaning":"cash"},
      {"word":"記録","reading":"きろく","meaning":"record"},
      {"word":"管理","reading":"かんり","meaning":"management"},
      {"word":"防ぐ","reading":"ふせぐ","meaning":"to prevent"},
      {"word":"仕組み","reading":"しくみ","meaning":"system, structure"},
    ],
    questions=[
      {"prompt":"What advantage of cashless does A give?","choices":["It's traditional","Fast payment and less danger from carrying cash","It's slower","It needs no power"],
       "answerIndex":1,"explain":"A: 支払いが速く、現金を持ち歩く危険も減る。"},
      {"prompt":"What risk does B raise?","choices":["Cash is heavy","Reliance fails if power/communications stop","Cash is dirty","Cards are free"],
       "answerIndex":1,"explain":"B: 電気や通信が止まれば使えなくなる仕組みに頼るのは危うい。"},
      {"prompt":"Overall, A and B…","choices":["Both oppose cashless","Present opposing merits of cashless and cash","Both prefer cash","Agree completely"],
       "answerIndex":1,"explain":"A favors cashless; B defends cash."},
    ])

add(slug="n1-togo-zoo", jlpt="N1", readingType="統合理解", minutes=7,
    title="The Purpose of Zoos: Two Views", titleJa="動物園の役割（AとB）",
    summary="Two writers debate whether zoos are justified.",
    labelA="A", labelB="B",
    paragraphs=[
      {"furigana": f"（A）{R('動物園','どうぶつえん')}は、{R('人々','ひとびと')}が{R('動物','どうぶつ')}について{R('学','まな')}ぶ{R('貴重','きちょう')}な{R('場','ば')}である。{R('実際','じっさい')}に{R('見','み')}ることで、{R('自然','しぜん')}を{R('守','まも')}る{R('心','こころ')}が{R('育','そだ')}つ。",
       "english": "(A) Zoos are a precious place for people to learn about animals. By actually seeing them, a heart that protects nature grows."},
      {"furigana": f"{R('絶滅','ぜつめつ')}の{R('恐','おそ')}れがある{R('種','しゅ')}を{R('守','まも')}る{R('役割','やくわり')}も{R('果','は')}たしている。",
       "english": "They also fulfill the role of protecting species at risk of extinction."},
    ],
    paragraphsB=[
      {"furigana": f"（B）{R('しかし','')}、{R('狭','せま')}い{R('檻','おり')}の{R('中','なか')}で{R('暮','く')}らす{R('動物','どうぶつ')}の{R('姿','すがた')}に、{R('疑問','ぎもん')}を{R('感','かん')}じる{R('人','ひと')}も{R('増','ふ')}えている。",
       "english": "(B) However, more people are feeling doubt at the sight of animals living in narrow cages."},
      {"furigana": f"{R('教育','きょういく')}や{R('保護','ほご')}のためだとしても、{R('動物','どうぶつ')}の{R('自由','じゆう')}を{R('奪','うば')}う{R('権利','けんり')}が{R('人間','にんげん')}にあるのか、{R('問','と')}い{R('直','なお')}す{R('必要','ひつよう')}がある。",
       "english": "Even if it's for education or protection, we need to re-examine whether humans have the right to take away animals' freedom."},
    ],
    vocabKey=[
      {"word":"貴重","reading":"きちょう","meaning":"precious"},
      {"word":"絶滅","reading":"ぜつめつ","meaning":"extinction"},
      {"word":"役割","reading":"やくわり","meaning":"role"},
      {"word":"疑問","reading":"ぎもん","meaning":"doubt, question"},
      {"word":"権利","reading":"けんり","meaning":"right"},
    ],
    questions=[
      {"prompt":"What roles does A say zoos fulfill?","choices":["Entertainment only","Education and protecting endangered species","Making money","Nothing useful"],
       "answerIndex":1,"explain":"A: 学ぶ貴重な場／絶滅の恐れがある種を守る役割。"},
      {"prompt":"What does B question?","choices":["Ticket prices","Whether humans have the right to take animals' freedom","Zoo locations","Feeding times"],
       "answerIndex":1,"explain":"B: 動物の自由を奪う権利が人間にあるのか。"},
      {"prompt":"The relationship between A and B is…","choices":["Identical views","A defends zoos, B raises ethical doubt","Both oppose zoos","Unrelated topics"],
       "answerIndex":1,"explain":"A justifies zoos; B questions their ethics."},
    ])

# ── N1 主張理解 ──────────────────────────────────────────────────
add(slug="n1-shucho-convenience", jlpt="N1", readingType="主張理解", minutes=8,
    title="The Price of Convenience", titleJa="便利さの代償",
    summary="An editorial arguing that convenience has hidden costs.",
    paragraphs=[
      {"furigana": f"{R('私','わたし')}たちは、より{R('速','はや')}く、より{R('楽','らく')}にを{R('求','もと')}めて{R('技術','ぎじゅつ')}を{R('発展','はってん')}させてきた。その{R('結果','けっか')}、{R('生活','せいかつ')}は{R('確','たし')}かに{R('豊','ゆた')}かになった。",
       "english": "We have developed technology in pursuit of faster and easier. As a result, life has certainly become richer."},
      {"furigana": f"だが、{R('便利','べんり')}さを{R('手','て')}に{R('入','い')}れる{R('代','か')}わりに、{R('私','わたし')}たちが{R('失','うしな')}ったものはないだろうか。",
       "english": "But in exchange for gaining convenience, is there nothing we have lost?"},
      {"furigana": f"{R('手紙','てがみ')}を{R('書','か')}く{R('手間','てま')}が{R('消','き')}え、{R('相手','あいて')}を{R('思','おも')}う{R('時間','じかん')}も{R('短','みじか')}くなった。{R('待','ま')}つことがなくなり、{R('待','ま')}つ{R('喜','よろこ')}びも{R('薄','うす')}れた。",
       "english": "The effort of writing letters has vanished, and the time spent thinking of the other person has shortened. Waiting has disappeared, and so the joy of waiting has faded."},
      {"furigana": f"{R('便利','べんり')}さそのものが{R('悪','わる')}いのではない。{R('問題','もんだい')}は、それによって{R('何','なに')}が{R('失','うしな')}われたかに{R('気','き')}づかないことである。",
       "english": "Convenience itself is not bad. The problem is failing to notice what has been lost because of it."},
      {"furigana": f"{R('立','た')}ち{R('止','ど')}まり、{R('自分','じぶん')}の{R('暮','く')}らしを{R('見','み')}つめ{R('直','なお')}すこと。それが、{R('豊','ゆた')}かさの{R('本当','ほんとう')}の{R('意味','いみ')}を{R('取','と')}り{R('戻','もど')}す{R('第一歩','だいいっぽ')}となる。",
       "english": "To stop and re-examine one's own life — that becomes the first step to recovering the true meaning of richness."},
    ],
    vocabKey=[
      {"word":"代償","reading":"だいしょう","meaning":"price, compensation"},
      {"word":"手間","reading":"てま","meaning":"effort, trouble"},
      {"word":"薄れる","reading":"うすれる","meaning":"to fade"},
      {"word":"立ち止まる","reading":"たちどまる","meaning":"to stop, pause"},
      {"word":"取り戻す","reading":"とりもどす","meaning":"to recover"},
    ],
    questions=[
      {"prompt":"What is the writer's central claim?","choices":["Convenience is evil","We fail to notice what convenience costs us","Technology should stop","Letters are useless"],
       "answerIndex":1,"explain":"問題は、それによって何が失われたかに気づかないこと。"},
      {"prompt":"What example of a loss is given?","choices":["Money","The joy of waiting","Electricity","Speed"],
       "answerIndex":1,"explain":"待つことがなくなり、待つ喜びも薄れた。"},
      {"prompt":"What first step does the writer propose?","choices":["Buy more gadgets","Stop and re-examine one's life","Write faster","Avoid technology entirely"],
       "answerIndex":1,"explain":"立ち止まり、自分の暮らしを見つめ直すこと。"},
    ])

add(slug="n1-shucho-diversity", jlpt="N1", readingType="主張理解", minutes=8,
    title="Living With Difference", titleJa="違いと生きる",
    summary="An editorial arguing for embracing diversity.",
    paragraphs=[
      {"furigana": f"{R('社会','しゃかい')}が{R('多様化','たようか')}するにつれ、{R('自分','じぶん')}とは{R('異','こと')}なる{R('考','かんが')}えを{R('持','も')}つ{R('人','ひと')}と{R('接','せっ')}する{R('機会','きかい')}が{R('増','ふ')}えている。",
       "english": "As society diversifies, opportunities to interact with people who hold views different from one's own are increasing."},
      {"furigana": f"{R('違','ちが')}いは、ときに{R('対立','たいりつ')}を{R('生','う')}む。だからといって、{R('同','おな')}じ{R('考','かんが')}えの{R('人','ひと')}だけで{R('集','あつ')}まれば{R('安心','あんしん')}だ、というのは{R('危','あぶ')}うい{R('考','かんが')}えだ。",
       "english": "Differences sometimes give rise to conflict. But to think it's safe to gather only with people of the same view is a dangerous idea."},
      {"furigana": f"{R('異','こと')}なる{R('意見','いけん')}に{R('触','ふ')}れることで、{R('私','わたし')}たちは{R('自分','じぶん')}の{R('考','かんが')}えの{R('狭','せま')}さに{R('気','き')}づき、{R('視野','しや')}を{R('広','ひろ')}げることができる。",
       "english": "By coming into contact with differing opinions, we notice the narrowness of our own thinking and can broaden our horizons."},
      {"furigana": f"{R('大切','たいせつ')}なのは、{R('相手','あいて')}を{R('無理','むり')}に{R('変','か')}えようとすることではなく、{R('違','ちが')}いを{R('認','みと')}めた{R('上','うえ')}で{R('共','とも')}に{R('歩','あゆ')}む{R('道','みち')}を{R('探','さが')}すことだ。",
       "english": "What matters is not trying to forcibly change the other person, but seeking a path to walk together while acknowledging differences."},
      {"furigana": f"{R('違','ちが')}いを{R('恐','おそ')}れず、むしろ{R('豊','ゆた')}かさとして{R('受','う')}け{R('入','い')}れること。それが、これからの{R('社会','しゃかい')}に{R('求','もと')}められている。",
       "english": "Not fearing difference, but rather accepting it as richness — that is what the society of the future demands."},
    ],
    vocabKey=[
      {"word":"多様化","reading":"たようか","meaning":"diversification"},
      {"word":"対立","reading":"たいりつ","meaning":"conflict, opposition"},
      {"word":"視野","reading":"しや","meaning":"field of view, horizons"},
      {"word":"認める","reading":"みとめる","meaning":"to acknowledge"},
      {"word":"受け入れる","reading":"うけいれる","meaning":"to accept"},
    ],
    questions=[
      {"prompt":"Why does the writer call gathering only with like-minded people dangerous?","choices":["It's illegal","It misses the chance to broaden one's thinking","It's expensive","It's lonely"],
       "answerIndex":1,"explain":"異なる意見に触れることで…視野を広げることができる。"},
      {"prompt":"What does the writer say matters most?","choices":["Changing the other person","Seeking a path together while acknowledging differences","Winning debates","Avoiding conflict"],
       "answerIndex":1,"explain":"違いを認めた上で共に歩む道を探すことだ。"},
      {"prompt":"How should difference be received, per the writer?","choices":["As a threat","As richness","As a mistake","As unimportant"],
       "answerIndex":1,"explain":"むしろ豊かさとして受け入れること。"},
    ])

add(slug="n1-shucho-mistake-culture", jlpt="N1", readingType="主張理解", minutes=8,
    title="A Society That Allows Mistakes", titleJa="失敗を許す社会",
    summary="An editorial arguing society should tolerate mistakes.",
    paragraphs=[
      {"furigana": f"{R('現代','げんだい')}の{R('社会','しゃかい')}は、{R('他人','たにん')}の{R('失敗','しっぱい')}に{R('厳','きび')}しすぎるのではないだろうか。",
       "english": "Isn't modern society too harsh on other people's mistakes?"},
      {"furigana": f"{R('一度','いちど')}{R('過','あやま')}ちを{R('犯','おか')}した{R('人','ひと')}が、{R('激','はげ')}しく{R('責','せ')}められ、{R('立','た')}ち{R('直','なお')}る{R('機会','きかい')}さえ{R('与','あた')}えられないことがある。",
       "english": "There are cases where someone who once made a mistake is fiercely blamed and not even given the chance to recover."},
      {"furigana": f"しかし、{R('失敗','しっぱい')}を{R('許','ゆる')}さない{R('社会','しゃかい')}では、{R('人々','ひとびと')}は{R('挑戦','ちょうせん')}を{R('恐','おそ')}れ、{R('新','あたら')}しいことに{R('踏','ふ')}み{R('出','だ')}せなくなる。",
       "english": "But in a society that does not forgive mistakes, people fear taking on challenges and become unable to step into anything new."},
      {"furigana": f"{R('失敗','しっぱい')}を{R('責','せ')}めるより、そこから{R('何','なに')}を{R('学','まな')}んだかを{R('問','と')}う。そうした{R('寛容','かんよう')}さこそが、{R('社会','しゃかい')}{R('全体','ぜんたい')}を{R('前','まえ')}へ{R('進','すす')}める。",
       "english": "Rather than blaming failure, we ask what was learned from it. It is precisely such tolerance that moves society as a whole forward."},
      {"furigana": f"{R('誰','だれ')}もが{R('安心','あんしん')}して{R('失敗','しっぱい')}できる。そんな{R('社会','しゃかい')}こそ、{R('本当','ほんとう')}に{R('強','つよ')}い{R('社会','しゃかい')}なのだ。",
       "english": "A society where anyone can fail with peace of mind — that is truly a strong society."},
    ],
    vocabKey=[
      {"word":"過ち","reading":"あやまち","meaning":"error, fault"},
      {"word":"責める","reading":"せめる","meaning":"to blame"},
      {"word":"立ち直る","reading":"たちなおる","meaning":"to recover"},
      {"word":"寛容","reading":"かんよう","meaning":"tolerance"},
      {"word":"全体","reading":"ぜんたい","meaning":"the whole"},
    ],
    questions=[
      {"prompt":"What does the writer criticize about modern society?","choices":["It forgives too easily","It is too harsh on mistakes","It rewards failure","It ignores success"],
       "answerIndex":1,"explain":"他人の失敗に厳しすぎるのではないだろうか。"},
      {"prompt":"What happens in a society that won't forgive mistakes?","choices":["People take more risks","People fear challenges","Everyone succeeds","Nothing changes"],
       "answerIndex":1,"explain":"人々は挑戦を恐れ、新しいことに踏み出せなくなる。"},
      {"prompt":"What does the writer call truly strong?","choices":["A society that punishes failure","A society where anyone can fail with peace of mind","A wealthy society","A fast society"],
       "answerIndex":1,"explain":"誰もが安心して失敗できる。そんな社会こそ、本当に強い。"},
    ])

# ── N1 情報検索 ─────────────────────────────────────────────────
add(slug="n1-joho-conference", jlpt="N1", readingType="情報検索", minutes=5,
    title="Conference Registration Guide", titleJa="学会の参加案内",
    summary="Match attendees to the correct registration option and deadline.",
    paragraphs=[
      {"furigana": f"{R('国際','こくさい')}{R('言語','げんご')}{R('学会','がっかい')}　{R('参加','さんか')}{R('登録','とうろく')}のご{R('案内','あんない')}",
       "english": "International Linguistics Conference — Registration Guide"},
      {"furigana": f"{R('一般','いっぱん')}：１２０００{R('円','えん')}　／　{R('学生','がくせい')}：５０００{R('円','えん')}（{R('学生証','がくせいしょう')}の{R('提示','ていじ')}が{R('必要','ひつよう')}）",
       "english": "General: 12,000 yen / Student: 5,000 yen (student ID must be shown)"},
      {"furigana": f"{R('早期','そうき')}{R('登録','とうろく')}（{R('九月','くがつ')}{R('末','まつ')}まで）は、{R('上記','じょうき')}より２０％{R('割引','わりびき')}。",
       "english": "Early registration (by the end of September) is 20% off the above."},
      {"furigana": f"{R('発表','はっぴょう')}を{R('希望','きぼう')}する{R('方','かた')}は、{R('要旨','ようし')}を{R('八月','はちがつ')}{R('十五日','じゅうごにち')}までに{R('提出','ていしゅつ')}してください。",
       "english": "Those wishing to present must submit an abstract by August 15."},
      {"furigana": f"※{R('懇親会','こんしんかい')}（４０００{R('円','えん')}）への{R('参加','さんか')}は{R('任意','にんい')}です。{R('当日','とうじつ')}の{R('受付','うけつけ')}はできません。",
       "english": "* Participation in the reception (4,000 yen) is optional. Same-day registration is not accepted."},
    ],
    vocabKey=[
      {"word":"学会","reading":"がっかい","meaning":"academic conference"},
      {"word":"登録","reading":"とうろく","meaning":"registration"},
      {"word":"要旨","reading":"ようし","meaning":"abstract, summary"},
      {"word":"任意","reading":"にんい","meaning":"optional"},
      {"word":"当日","reading":"とうじつ","meaning":"the day of"},
    ],
    questions=[
      {"prompt":"A student registering early (by end of September) pays…","choices":["5,000 yen","4,000 yen","12,000 yen","9,600 yen"],
       "answerIndex":1,"explain":"学生5,000円の20%引き = 4,000円。"},
      {"prompt":"By when must a would-be presenter submit an abstract?","choices":["End of September","August 15","On the day","No deadline"],
       "answerIndex":1,"explain":"発表を希望する方は、要旨を8月15日までに提出。"},
    ])

add(slug="n1-joho-insurance", jlpt="N1", readingType="情報検索", minutes=5,
    title="Insurance Plan Comparison", titleJa="保険プランの比較",
    summary="Compare insurance plans against a customer's needs.",
    paragraphs=[
      {"furigana": f"あんしん{R('保険','ほけん')}　プランの{R('比較','ひかく')}",
       "english": "Anshin Insurance — Plan Comparison"},
      {"furigana": f"{R('基本','きほん')}プラン：{R('月','つき')}３０００{R('円','えん')}　／　{R('入院','にゅういん')}のみ{R('保障','ほしょう')}",
       "english": "Basic plan: 3,000 yen/month / covers hospitalization only"},
      {"furigana": f"{R('標準','ひょうじゅん')}プラン：{R('月','つき')}５０００{R('円','えん')}　／　{R('入院','にゅういん')}＋{R('手術','しゅじゅつ')}を{R('保障','ほしょう')}",
       "english": "Standard plan: 5,000 yen/month / covers hospitalization + surgery"},
      {"furigana": f"{R('総合','そうごう')}プラン：{R('月','つき')}８０００{R('円','えん')}　／　{R('通院','つういん')}も{R('含','ふく')}めてすべて{R('保障','ほしょう')}",
       "english": "Comprehensive plan: 8,000 yen/month / covers everything including outpatient visits"},
      {"furigana": f"※{R('加入','かにゅう')}は{R('六十五','ろくじゅうご')}{R('歳','さい')}まで。{R('持病','じびょう')}のある{R('方','かた')}は{R('医師','いし')}の{R('書類','しょるい')}が{R('必要','ひつよう')}です。",
       "english": "* Enrollment is up to age 65. Those with a chronic illness need a doctor's document."},
    ],
    vocabKey=[
      {"word":"保険","reading":"ほけん","meaning":"insurance"},
      {"word":"保障","reading":"ほしょう","meaning":"coverage, guarantee"},
      {"word":"手術","reading":"しゅじゅつ","meaning":"surgery"},
      {"word":"通院","reading":"つういん","meaning":"outpatient visits"},
      {"word":"加入","reading":"かにゅう","meaning":"enrollment"},
    ],
    questions=[
      {"prompt":"Someone who wants surgery covered but not outpatient visits should pick…","choices":["Basic","Standard","Comprehensive","None"],
       "answerIndex":1,"explain":"標準プラン：入院＋手術を保障。"},
      {"prompt":"What do those with a chronic illness need?","choices":["Nothing extra","A doctor's document","To be under 40","A guardian"],
       "answerIndex":1,"explain":"持病のある方は医師の書類が必要。"},
    ])

add(slug="n1-joho-recruit", jlpt="N1", readingType="情報検索", minutes=5,
    title="Job Posting Details", titleJa="求人の詳細",
    summary="Check applicant fit against a detailed job posting.",
    paragraphs=[
      {"furigana": f"{R('株式','かぶしき')}{R('会社','がいしゃ')}みらい　{R('中途','ちゅうと')}{R('採用','さいよう')}のご{R('案内','あんない')}",
       "english": "Mirai Co., Ltd. — Mid-career Recruitment Notice"},
      {"furigana": f"{R('職種','しょくしゅ')}：{R('営業','えいぎょう')}　／　{R('勤務地','きんむち')}：{R('東京','とうきょう')}または{R('大阪','おおさか')}",
       "english": "Position: sales / Work location: Tokyo or Osaka"},
      {"furigana": f"{R('条件','じょうけん')}：{R('営業','えいぎょう')}の{R('経験','けいけん')}が３{R('年','ねん')}{R('以上','いじょう')}。{R('普通','ふつう')}{R('自動車','じどうしゃ')}{R('免許','めんきょ')}が{R('必要','ひつよう')}。",
       "english": "Requirements: 3+ years of sales experience. A standard driver's license is required."},
      {"furigana": f"{R('待遇','たいぐう')}：{R('経験','けいけん')}に{R('応','おう')}じて{R('優遇','ゆうぐう')}。{R('在宅勤務','ざいたくきんむ')}も{R('週','しゅう')}２{R('日','にち')}まで{R('可能','かのう')}。",
       "english": "Terms: favorable treatment according to experience. Remote work possible up to 2 days a week."},
      {"furigana": f"※{R('書類','しょるい')}{R('選考','せんこう')}の{R('後','のち')}、{R('面接','めんせつ')}を２{R('回','かい')}{R('行','おこな')}います。{R('応募','おうぼ')}は{R('締切','しめきり')}{R('厳守','げんしゅ')}。",
       "english": "* After document screening, two interviews are held. Applications must strictly meet the deadline."},
    ],
    vocabKey=[
      {"word":"採用","reading":"さいよう","meaning":"hiring"},
      {"word":"職種","reading":"しょくしゅ","meaning":"job type"},
      {"word":"免許","reading":"めんきょ","meaning":"license"},
      {"word":"待遇","reading":"たいぐう","meaning":"treatment, conditions"},
      {"word":"選考","reading":"せんこう","meaning":"screening, selection"},
    ],
    questions=[
      {"prompt":"Which applicant meets the requirements?","choices":["2 years' sales, has license","4 years' sales, has license","4 years' sales, no license","No experience, has license"],
       "answerIndex":1,"explain":"営業経験3年以上＋普通自動車免許が必要。"},
      {"prompt":"How much remote work is possible?","choices":["None","Up to 2 days a week","Every day","Weekends only"],
       "answerIndex":1,"explain":"在宅勤務も週2日まで可能。"},
    ])


def main():
    outpath = ROOT / "data/raw/reading-import-formats.json"
    # structural validation
    problems=[]; seen=set()
    import collections
    by=collections.Counter()
    for p in PASSAGES:
        by[(p["jlpt"],p["readingType"])]+=1
        if p["slug"] in seen: problems.append(f"dup slug {p['slug']}")
        seen.add(p["slug"])
        allpar = p["paragraphs"] + p.get("paragraphsB",[])
        for para in allpar:
            f=para["furigana"]
            if f.count("<ruby>")!=f.count("</ruby>") or f.count("<rt>")!=f.count("</rt>"):
                problems.append(f"{p['slug']}: unbalanced ruby")
            if "<rt></rt>" in f: problems.append(f"{p['slug']}: empty rt")
            for m in re.finditer(r"<ruby>([^<]*)<rt>",f):
                if re.search(r"[A-Za-z]",m.group(1)): problems.append(f"{p['slug']}: latin in ruby: {m.group(1)}")
        for q in p["questions"]:
            if not (0<=q["answerIndex"]<len(q["choices"])): problems.append(f"{p['slug']}: answerIndex")
            if len(set(q["choices"]))!=len(q["choices"]): problems.append(f"{p['slug']}: dup choices")
        if p["readingType"]=="統合理解" and not p.get("paragraphsB"):
            problems.append(f"{p['slug']}: 統合理解 without paragraphsB")
    print(f"passages: {len(PASSAGES)}")
    for k in sorted(by): print(f"   {k[0]} {k[1]}: {by[k]}")
    if problems:
        print("\n!! PROBLEMS:")
        for x in problems: print("  ",x)
    json.dump(PASSAGES, open(outpath,"w"), ensure_ascii=False, indent=2)
    print(f"\nwrote {outpath}")
    return 1 if problems else 0

if __name__=="__main__":
    sys.exit(main())
