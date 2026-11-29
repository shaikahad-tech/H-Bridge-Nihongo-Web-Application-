/**
 * N5 内容理解（短文） — about 80字 (accepted 64–96), one question each,
 * written with spaces between phrases as the N5 test booklet is. Two per
 * mock section. Original AI drafts awaiting editorial sign-off.
 */
import { no, para, passage, q, yes } from "../helpers";

export const N5_SHORT = [
  passage({
    slug: "n5-short-01-note-from-mum",
    level: "N5",
    format: "short",
    mock: 1,
    title: "A note from Mum",
    titleJa: "母[はは]の　メモ",
    purpose: "Read a note left at home and find out what Yuko has to do after dinner.",
    genre: "memo",
    segments: [
      para("ゆうこへ", "Dear Yuko,"),
      para(
        "きょうは　しごとで　おそく　かえります。れいぞうこに　カレーが　あります。それを　食[た]べて　ください。それから、ばんごはんの　あとで、おふろを　そうじして　ください。",
        "I'll be home late from work today. There's curry in the fridge. Please eat that. And after dinner, please clean the bath.",
      ),
      para("母[はは]より", "Love, Mum"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "ゆうこさんは　ばんごはんの　あとで、なにを　しますか。",
        [
          no("カレーを　つくります。", "The curry is already in the fridge; Yuko only eats it."),
          yes("おふろを　そうじします。", "Right: ばんごはんの あとで、おふろを そうじして ください."),
          no("しごとに　行[い]きます。", "It is Mum who is at work."),
          no("れいぞうこを　そうじします。", "The fridge is where the curry is; nobody is asked to clean it."),
        ],
        ["ばんごはんの　あとで、おふろを　そうじして　ください"],
        "The note asks Yuko to clean the bath after dinner.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-02-film-tomorrow",
    level: "N5",
    format: "short",
    mock: 1,
    title: "The film tomorrow",
    titleJa: "あしたの　えいが",
    purpose: "Read an email from a friend and find out what Maria has to do tomorrow.",
    genre: "email",
    segments: [
      para("マリアさん", "Maria,"),
      para(
        "あしたの　えいがは　3時[じ]からです。2時[じ]半[はん]に　えきの　まえで　あいましょう。わたしは　チケットを　かいます。マリアさんは　のみものを　かって　ください。",
        "Tomorrow's film starts at 3. Let's meet in front of the station at 2:30. I'll buy the tickets. Please buy some drinks.",
      ),
      para("けんた", "Kenta"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "マリアさんは　あした　なにを　しますか。",
        [
          no("3時[じ]に　えきの　まえへ　行[い]きます。", "They meet at 2:30; the film starts at 3."),
          no("チケットを　かいます。", "Kenta is buying the tickets."),
          yes("のみものを　かいます。", "Right: Kenta asks Maria to buy drinks."),
          no("えいがかんで　けんたさんを　まちます。", "They meet in front of the station, not at the cinema."),
        ],
        ["マリアさんは　のみものを　かって　ください"],
        "Kenta buys the tickets; Maria is asked to buy drinks.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-03-classroom-change",
    level: "N5",
    format: "short",
    mock: 2,
    title: "A different classroom",
    titleJa: "きょうしつが　かわります",
    purpose: "Read a notice on a classroom door and find out where tomorrow afternoon's class will be.",
    genre: "notice",
    segments: [
      para("学生[がくせい]の　みなさんへ", "To all students"),
      para(
        "あしたの　ごご、この　きょうしつは　つかいません。ごごの　じゅぎょうは、2かいの　201きょうしつで　します。本[ほん]と　ノートを　わすれないで　ください。",
        "Tomorrow afternoon this classroom will not be used. The afternoon class will be in room 201 on the second floor. Don't forget your book and notebook.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "あしたの　ごごの　じゅぎょうは　どこで　しますか。",
        [
          yes("2かいに　ある　201きょうしつ", "Right: the afternoon class moves to room 201 on the second floor."),
          no("この　きょうしつ", "This classroom will not be used tomorrow afternoon."),
          no("1かいに　ある　201きょうしつ", "Room 201 is on the second floor."),
          no("2かいに　ある　としょかん", "The library is not mentioned."),
        ],
        ["ごごの　じゅぎょうは、2かいの　201きょうしつで　します"],
        "The notice gives the new room: 2かいの 201きょうしつ.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-04-cold-day",
    level: "N5",
    format: "short",
    mock: 2,
    title: "A cold day",
    titleJa: "さむい　日[ひ]",
    purpose: "Read a short diary entry and find out why the writer stayed home.",
    genre: "diary",
    segments: [
      para(
        "きのうは　とても　さむかったから、わたしは　どこへも　行[い]かないで、いえで　本[ほん]を　読[よ]みました。ゆうがた、ともだちから　でんわが　あって、すこし　話[はな]しました。きょうは　あたたかいです。こうえんへ　あそびに　行[い]きます。",
        "Yesterday was very cold, so I didn't go anywhere and read a book at home. In the evening a friend phoned and we talked for a while. Today is warm. I'm going to the park to play.",
      ),
    ],
    questions: [
      q(
        "q1",
        "reason",
        "この　人[ひと]は、きのう　どうして　どこへも　行[い]きませんでしたか。",
        [
          no("本[ほん]を　読[よ]みたかったから", "Reading was what the writer did at home, not the reason for staying in."),
          no("ともだちから　でんわが　あったから", "The call came in the evening, after the writer had stayed home."),
          yes("とても　さむかったから", "Right: とても さむかったから — the cold is the reason."),
          no("あたたかかったから", "It was cold yesterday; today is warm."),
        ],
        ["きのうは　とても　さむかったから"],
        "〜から gives the reason: it was very cold, so the writer stayed home.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-05-shop-closed",
    level: "N5",
    format: "short",
    mock: 3,
    title: "The shop is closed",
    titleJa: "みせの　やすみ",
    purpose: "Read a sign on a shop door and find out when the shop opens again.",
    genre: "notice",
    segments: [
      para("みなさんへ", "To all our customers"),
      para(
        "この　みせは　7月[がつ]11日[にち]から　15日[にち]まで　やすみです。やすみの　日[ひ]に、みせの　中[なか]を　きれいに　します。16日[にち]の　あさ　10時[じ]から、また　あきます。",
        "This shop is closed from 11 to 15 July. On those days we will clean the inside of the shop. We open again at 10 a.m. on the 16th.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "この　みせは　いつ　また　あきますか。",
        [
          no("7月[がつ]11日[にち]の　あさ", "The shop closes on the 11th."),
          no("7月[がつ]15日[にち]の　あさ", "The 15th is the last day it is closed."),
          no("7月[がつ]16日[にち]の　よる", "It opens on the 16th, but in the morning."),
          yes("7月[がつ]16日[にち]の　あさ", "Right: 16日の あさ 10時から、また あきます."),
        ],
        ["16日の　あさ　10時から、また　あきます"],
        "The last sentence says when the shop reopens: 10 a.m. on the 16th.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-06-party-saturday",
    level: "N5",
    format: "short",
    mock: 3,
    title: "A party on Saturday",
    titleJa: "土[ど]よう日[び]の　パーティー",
    purpose: "Read an invitation and find out what Anna should do when she arrives at the station.",
    genre: "email",
    segments: [
      para("アンナさん", "Anna,"),
      para(
        "つぎの　土[ど]よう日[び]に、わたしの　いえで　パーティーを　します。ごご　6時[じ]からです。ばんごはんは　わたしが　つくります。なにも　もって　こなくても　いいですよ。えきに　ついてから、でんわして　ください。",
        "This Saturday I'm having a party at my place, from 6 p.m. I'm cooking dinner. You don't need to bring anything. When you get to the station, please give me a call.",
      ),
      para("ゆき", "Yuki"),
    ],
    questions: [
      q(
        "q1",
        "content",
        "アンナさんは　えきに　ついてから、なにを　しますか。",
        [
          no("ばんごはんを　かいます。", "Yuki is cooking dinner; Anna brings nothing."),
          no("ひとりで　ゆきさんの　いえへ　行[い]きます。", "Anna is asked to phone, not to go to the house on her own."),
          yes("ゆきさんに　でんわします。", "Right: えきに ついてから、でんわして ください."),
          no("パーティーの　ものを　かいます。", "なにも もって こなくても いい — Anna doesn't need to bring anything."),
        ],
        ["えきに　ついてから、でんわして　ください"],
        "Yuki asks Anna to phone when she arrives at the station.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-07-my-room",
    level: "N5",
    format: "short",
    mock: 4,
    title: "My room",
    titleJa: "わたしの　へや",
    purpose: "Read a description of a room and find out where things are.",
    genre: "diary",
    segments: [
      para(
        "わたしの　へやは　あまり　大[おお]きく　ありません。まどの　そばに　つくえが　あって、つくえの　上[うえ]に　テレビが　あります。ベッドは　ドアの　ちかくに　あります。ほんだなの　上[うえ]には、かぞくの　しゃしんが　あります。",
        "My room is not very big. There is a desk by the window, and a TV on the desk. The bed is near the door. On the bookshelf there is a photo of my family.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "テレビは　どこに　ありますか。",
        [
          no("まどの　そば", "The desk is by the window; the TV is on the desk."),
          no("ドアの　ちかく", "The bed is near the door."),
          yes("つくえの　上[うえ]", "Right: つくえの 上に テレビが あります."),
          no("ほんだなの　上[うえ]", "The family photo is on the bookshelf."),
        ],
        ["つくえの　上に　テレビが　あります"],
        "The TV is on the desk (which is by the window).",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n5-short-08-homework-box",
    level: "N5",
    format: "short",
    mock: 4,
    title: "Handing in homework",
    titleJa: "しゅくだいの　出[だ]しかた",
    purpose: "Read a teacher's note and find out how to hand in the homework.",
    genre: "notice",
    segments: [
      para("みなさんへ", "To everyone"),
      para(
        "しゅくだいは、らいしゅうの　月[げつ]よう日[び]に　出[だ]して　ください。じゅぎょうの　まえに、先生[せんせい]の　へやの　まえの　はこに　入[い]れて　ください。メールで　出[だ]さないで　ください。",
        "Please hand in your homework next Monday. Put it in the box in front of the teacher's room before class. Please don't send it by email.",
      ),
    ],
    questions: [
      q(
        "q1",
        "content",
        "しゅくだいは　どう　しますか。",
        [
          no("メールで　先生[せんせい]に　出[だ]します。", "The note says not to send it by email."),
          no("じゅぎょうの　あとで、先生[せんせい]に　わたします。", "It goes in the box, before class."),
          no("月[げつ]よう日[び]の　じゅぎょうで　先生[せんせい]に　出[だ]します。", "It is not handed in during class; it goes in the box."),
          yes("月[げつ]よう日[び]の　じゅぎょうの　まえに、はこに　入[い]れます。", "Right: on Monday, before class, in the box in front of the teacher's room."),
        ],
        ["らいしゅうの　月よう日に　出して　ください", "じゅぎょうの　まえに、先生の　へやの　まえの　はこに　入れて　ください"],
        "Hand it in next Monday before class by putting it in the box outside the teacher's room — not by email.",
      ),
    ],
    glossary: [],
  }),
];
