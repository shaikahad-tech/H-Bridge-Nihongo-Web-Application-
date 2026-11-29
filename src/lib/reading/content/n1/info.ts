/**
 * N1 情報検索 — about 700字 (accepted 560–840) of structured material, two
 * questions each; every question combines at least two conditions. One per
 * mock section. Original AI drafts awaiting editorial sign-off.
 */
import { cell, heading, item, no, para, passage, q, table, yes } from "../helpers";

export const N1_INFO = [
  passage({
    slug: "n1-info-01-research-grants",
    level: "N1",
    format: "info",
    mock: 1,
    title: "Research grants",
    titleJa: "研究[けんきゅう]助成[じょせい]の公募[こうぼ]",
    purpose: "Use a grant call to work out which grant someone can apply for and what they must submit.",
    genre: "guide",
    segments: [
      heading("みどり学術[がくじゅつ]財団[ざいだん]　2026年度[ねんど]　研究[けんきゅう]助成[じょせい]の公募[こうぼ]について", "Midori Academic Foundation — call for research grants, fiscal 2026"),
      para(
        "当[とう]財団[ざいだん]では、人文[じんぶん]・社会[しゃかい]科学[かがく]分野[ぶんや]における独創[どくそう]的[てき]な研究[けんきゅう]を支援[しえん]するため、下記[かき]のとおり研究[けんきゅう]助成[じょせい]の対象[たいしょう]者[しゃ]を募集[ぼしゅう]します。",
        "To support original research in the humanities and social sciences, the Foundation invites applications for research grants as follows.",
      ),
      table({
        columns: [cell("区分[くぶん]", "Category"), cell("対象[たいしょう]", "Eligibility"), cell("助成[じょせい]額[がく]（上限[じょうげん]）", "Maximum grant"), cell("期間[きかん]", "Period"), cell("採択[さいたく]予定[よてい]件数[けんすう]", "Expected awards")],
        rows: [
          [cell("一般[いっぱん]研究[けんきゅう]", "General research"), cell("国内[こくない]の大学[だいがく]・研究[けんきゅう]機関[きかん]に所属[しょぞく]する研究[けんきゅう]者[しゃ]", "Researchers affiliated with a university or research institution in Japan"), cell("200万[まん]円[えん]", "2 million yen"), cell("1年[ねん]", "1 year"), cell("15件[けん]", "15")],
          [cell("若手[わかて]研究[けんきゅう]", "Early-career research"), cell("応募[おうぼ]時[じ]に40歳[さい]未満[みまん]で、博士[はかせ]号[ごう]を取得[しゅとく]している研究[けんきゅう]者[しゃ]", "Researchers under 40 at the time of application who hold a doctorate"), cell("150万[まん]円[えん]", "1.5 million yen"), cell("2年[ねん]以内[いない]", "Up to 2 years"), cell("10件[けん]", "10")],
          [cell("共同[きょうどう]研究[けんきゅう]", "Joint research"), cell("異[こと]なる機関[きかん]に所属[しょぞく]する3名[めい]以上[いじょう]の研究[けんきゅう]者[しゃ]からなるグループ", "Groups of three or more researchers from different institutions"), cell("500万[まん]円[えん]", "5 million yen"), cell("2年[ねん]以内[いない]", "Up to 2 years"), cell("5件[けん]", "5")],
        ],
        rowHeaders: true,
      }),
      item("応募[おうぼ]は、一人[ひとり]につき1件[けん]に限[かぎ]ります。共同[きょうどう]研究[けんきゅう]の代表[だいひょう]者[しゃ]は、一般[いっぱん]研究[けんきゅう]または若手[わかて]研究[けんきゅう]に同時[どうじ]に応募[おうぼ]することはできません。", "Each person may submit only one application. The representative of a joint research group may not apply for general or early-career research at the same time."),
      item("過去[かこ]3年[ねん]以内[いない]に当[とう]財団[ざいだん]の助成[じょせい]を受[う]けた方[かた]は、応募[おうぼ]できません。", "People who have received a grant from the Foundation within the past three years may not apply."),
      item("応募[おうぼ]には、申請[しんせい]書[しょ]、研究[けんきゅう]計画[けいかく]書[しょ]（4,000字[じ]以内[いない]）、所属[しょぞく]機関[きかん]の長[ちょう]の承諾[しょうだく]書[しょ]が必要[ひつよう]です。若手[わかて]研究[けんきゅう]に応募[おうぼ]する場合[ばあい]は、博士[はかせ]号[ごう]の学位[がくい]記[き]の写[うつ]しも提出[ていしゅつ]してください。", "Applications require an application form, a research plan (up to 4,000 characters) and a letter of consent from the head of the applicant's institution. Applicants for early-career research must also submit a copy of their doctoral degree certificate."),
      item("応募[おうぼ]期間[きかん]は5月[がつ]7日[か]（木[もく]）から6月[がつ]30日[にち]（火[か]）までです。書類[しょるい]はすべて財団[ざいだん]のウェブサイトから電子[でんし]申請[しんせい]で提出[ていしゅつ]してください。郵送[ゆうそう]による応募[おうぼ]は受[う]け付[つ]けません。", "The application period is from Thursday 7 May to Tuesday 30 June. All documents must be submitted electronically via the Foundation's website. Postal applications are not accepted."),
      item("審査[しんさ]結果[けっか]は、9月[がつ]中旬[ちゅうじゅん]までに応募[おうぼ]者[しゃ]本人[ほんにん]に通知[つうち]します。", "Results will be sent to applicants by mid-September."),
      item("採択[さいたく]された方[かた]には、研究[けんきゅう]期間[きかん]の終了[しゅうりょう]後[ご]3か月[げつ]以内[いない]に、研究[けんきゅう]成果[せいか]報告[ほうこく]書[しょ]（8,000字[じ]程度[ていど]）を提出[ていしゅつ]していただきます。", "Successful applicants must submit a research report (about 8,000 characters) within three months of the end of the research period."),
      item("助成[じょせい]金[きん]は、研究[けんきゅう]に直接[ちょくせつ]必要[ひつよう]な経費[けいひ]（図書[としょ]費[ひ]、調査[ちょうさ]旅費[りょひ]、謝金[しゃきん]など）に限[かぎ]って使用[しよう]できます。所属[しょぞく]機関[きかん]の一般[いっぱん]管理[かんり]費[ひ]には充[あ]てられません。", "Grants may be used only for expenses directly necessary for the research (books, research travel, honoraria, etc.). They may not be used for the general overheads of the applicant's institution."),
      item("問[と]い合[あ]わせ先[さき]：みどり学術[がくじゅつ]財団[ざいだん]　助成[じょせい]事業[じぎょう]係[がかり]（平日[へいじつ]10時[じ]～17時[じ]）", "Enquiries: Midori Academic Foundation, Grants Section (weekdays 10:00–17:00)"),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "大学[だいがく]に勤[つと]める38歳[さい]の佐藤[さとう]さんは、博士[はかせ]号[ごう]を持[も]っており、2年[ねん]前[まえ]に当[とう]財団[ざいだん]の助成[じょせい]を受[う]けた。今回[こんかい]、別[べつ]の大学[だいがく]の研究[けんきゅう]者[しゃ]二人[ふたり]と共同[きょうどう]で研究[けんきゅう]を行[おこな]いたいと考[かんが]えている。佐藤[さとう]さんについて正[ただ]しいものはどれか。",
        [
          no("若手[わかて]研究[けんきゅう]に応募[おうぼ]できる。", "He received a grant two years ago, within the three-year limit."),
          yes("今回[こんかい]は、どの区分[くぶん]にも応募[おうぼ]できない。", "Right: a grant within the past three years rules out every category."),
          no("共同[きょうどう]研究[けんきゅう]の代表[だいひょう]者[しゃ]として応募[おうぼ]できる。", "The three-year rule applies to all applicants."),
          no("共同[きょうどう]研究[けんきゅう]と若手[わかて]研究[けんきゅう]の両方[りょうほう]に応募[おうぼ]できる。", "Only one application is allowed, and he is ineligible anyway."),
        ],
        [{ quote: "過去3年以内に当財団の助成を受けた方は、応募できません" }, { cell: [1, 1] }, { cell: [2, 1] }],
        "Sato would meet the early-career and joint conditions, but a grant two years ago bars him from applying this time.",
      ),
      q(
        "q2",
        "condition",
        "35歳[さい]で博士[はかせ]号[ごう]を持[も]つ研究[けんきゅう]者[しゃ]が、初[はじ]めて若手[わかて]研究[けんきゅう]に応募[おうぼ]する。提出[ていしゅつ]しなければならないものとして、正[ただ]しい組[く]み合[あ]わせはどれか。",
        [
          no("申請[しんせい]書[しょ]と研究[けんきゅう]計画[けいかく]書[しょ]だけを、郵送[ゆうそう]で提出[ていしゅつ]する。", "Post is not accepted, and more documents are needed."),
          no("申請[しんせい]書[しょ]、研究[けんきゅう]計画[けいかく]書[しょ]、所属[しょぞく]機関[きかん]の長[ちょう]の承諾[しょうだく]書[しょ]を、郵送[ゆうそう]で提出[ていしゅつ]する。", "Submission is electronic only, and the degree certificate copy is missing."),
          no("申請[しんせい]書[しょ]、研究[けんきゅう]計画[けいかく]書[しょ]、学位[がくい]記[き]の写[うつ]しを、電子[でんし]申請[しんせい]で提出[ていしゅつ]する。", "The consent letter from the head of the institution is missing."),
          yes("申請[しんせい]書[しょ]、研究[けんきゅう]計画[けいかく]書[しょ]、所属[しょぞく]機関[きかん]の長[ちょう]の承諾[しょうだく]書[しょ]、学位[がくい]記[き]の写[うつ]しを、電子[でんし]申請[しんせい]で提出[ていしゅつ]する。", "Right: all three standard documents plus the degree copy, submitted online."),
        ],
        [{ quote: "申請書、研究計画書（4,000字以内）、所属機関の長の承諾書が必要です" }, { quote: "博士号の学位記の写しも提出してください" }, { quote: "財団のウェブサイトから電子申請で提出してください" }],
        "Three conditions combine: the standard documents, the extra degree copy for early-career applicants, and electronic submission.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-info-02-coworking-plans",
    level: "N1",
    format: "info",
    mock: 2,
    title: "Co-working space plans",
    titleJa: "シェアオフィスの料金[りょうきん]プラン",
    purpose: "Use a co-working space's price list to choose a plan and work out a monthly cost.",
    genre: "advert",
    segments: [
      heading("シェアオフィス「ことのは」　料金[りょうきん]プランのご案内[あんない]", "Kotonoha co-working space — price plans"),
      para(
        "駅[えき]から徒歩[とほ]3分[ぷん]。集中[しゅうちゅう]できる個人[こじん]席[せき]から、打[う]ち合[あ]わせに使[つか]える会議[かいぎ]室[しつ]まで、働[はたら]き方[かた]に合[あ]わせてお選[えら]びいただけます。",
        "Three minutes' walk from the station. From individual desks where you can concentrate to meeting rooms for discussions, choose to suit the way you work.",
      ),
      table({
        columns: [cell("プラン", "Plan"), cell("月額[げつがく]料金[りょうきん]（税込[ぜいこみ]）", "Monthly fee (tax incl.)"), cell("利用[りよう]できる時間[じかん]", "Hours"), cell("会議[かいぎ]室[しつ]の利用[りよう]", "Meeting rooms"), cell("住所[じゅうしょ]の登録[とうろく]", "Business address")],
        rows: [
          [cell("ナイト", "Night"), cell("9,800円[えん]", "9,800 yen"), cell("平日[へいじつ]18:00～23:00、土日[どにち]祝[しゅく]終日[しゅうじつ]", "Weekdays 18:00–23:00; all day at weekends and holidays"), cell("1時間[じかん]1,000円[えん]", "1,000 yen per hour"), cell("不可[ふか]", "Not available")],
          [cell("スタンダード", "Standard"), cell("16,500円[えん]", "16,500 yen"), cell("毎日[まいにち]8:00～23:00", "Daily 8:00–23:00"), cell("月[つき]4時間[じかん]まで無料[むりょう]、以降[いこう]1時間[じかん]800円[えん]", "4 hours a month free, then 800 yen per hour"), cell("不可[ふか]", "Not available")],
          [cell("プレミアム", "Premium"), cell("27,500円[えん]", "27,500 yen"), cell("24時間[じかん]", "24 hours"), cell("月[つき]10時間[じかん]まで無料[むりょう]、以降[いこう]1時間[じかん]800円[えん]", "10 hours a month free, then 800 yen per hour"), cell("可[か]", "Available")],
        ],
        rowHeaders: true,
      }),
      item("ご契約[けいやく]時[じ]に、入会[にゅうかい]金[きん]として5,500円[えん]をいただきます。学生[がくせい]証[しょう]をお持[も]ちの方[かた]は、入会[にゅうかい]金[きん]が無料[むりょう]になります。", "A joining fee of 5,500 yen is charged when you sign up. Holders of a student card pay no joining fee."),
      item("専用[せんよう]ロッカーは、どのプランでも月額[げつがく]2,200円[えん]で追加[ついか]できます。", "A personal locker can be added to any plan for 2,200 yen a month."),
      item("住所[じゅうしょ]の登録[とうろく]とは、当[とう]施設[しせつ]の住所[じゅうしょ]を、名刺[めいし]や会社[かいしゃ]の登記[とうき]に使用[しよう]できるサービスです。", "Business address registration is a service allowing you to use this facility's address on business cards and in company registration."),
      item("会議[かいぎ]室[しつ]は、最大[さいだい]6名[めい]までご利用[りよう]いただけます。ご予約[よやく]は、利用[りよう]日[び]の1か月[げつ]前[まえ]から専用[せんよう]サイトで承[うけたまわ]ります。", "Meeting rooms seat up to six people. Bookings are accepted on the dedicated site from one month before the date of use."),
      item("フリードリンク（コーヒー・お茶[ちゃ]）は、すべてのプランでご利用[りよう]いただけます。複合[ふくごう]機[き]の利用[りよう]は、白黒[しろくろ]1枚[まい]10円[えん]、カラー1枚[まい]50円[えん]です。", "Free drinks (coffee and tea) are available on all plans. The multifunction printer costs 10 yen per black-and-white page and 50 yen per colour page."),
      item("ご契約[けいやく]は1か月[げつ]単位[たんい]で、自動的[じどうてき]に更新[こうしん]されます。解約[かいやく]を希望[きぼう]される場合[ばあい]は、前月[ぜんげつ]の末日[まつじつ]までにお申[もう]し出[で]ください。解約[かいやく]の手数料[てすうりょう]はかかりません。", "Contracts run month by month and renew automatically. To cancel, please tell us by the last day of the previous month. There is no cancellation fee."),
      item("月[つき]の途中[とちゅう]でご契約[けいやく]の場合[ばあい]、初月[しょげつ]の料金[りょうきん]は日割[ひわ]りで計算[けいさん]いたします。プランの変更[へんこう]は、翌月[よくげつ]から適用[てきよう]となります。", "If you sign up partway through a month, the first month's fee is calculated by the day. Plan changes take effect from the following month."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "会社[かいしゃ]員[いん]の木村[きむら]さんは、副業[ふくぎょう]として平日[へいじつ]の夜[よる]と週末[しゅうまつ]だけ作業[さぎょう]をしたい。会議[かいぎ]室[しつ]は月[つき]に3時間[じかん]ほど使[つか]う予定[よてい]で、住所[じゅうしょ]の登録[とうろく]は必要[ひつよう]ない。月額[げつがく]料金[りょうきん]と会議[かいぎ]室[しつ]の料金[りょうきん]の合計[ごうけい]が最[もっと]も安[やす]くなるのは、どのプランか。",
        [
          no("スタンダード", "16,500 yen with the meetings free — dearer than Night's 12,800 yen."),
          no("プレミアム", "27,500 yen — far more than needed."),
          yes("ナイト", "Right: 9,800 yen + 3 hours × 1,000 yen = 12,800 yen, the cheapest that fits."),
          no("どのプランも同[おな]じ金額[きんがく]になる。", "The totals differ."),
        ],
        [{ cell: [0, 1] }, { cell: [0, 2] }, { cell: [0, 3] }, { cell: [1, 1] }],
        "Night covers weekday evenings and weekends; with 3 paid meeting hours it totals 12,800 yen, less than Standard's 16,500 yen.",
      ),
      q(
        "q2",
        "condition",
        "学生[がくせい]証[しょう]を持[も]っている大学院生[だいがくいんせい]の森[もり]さんは、プレミアムプランに専用[せんよう]ロッカーを付[つ]けて、月[つき]の初日[しょにち]から契約[けいやく]する。最初[さいしょ]の月[つき]に支払[しはら]う金額[きんがく]はいくらか。",
        [
          yes("29,700円[えん]", "Right: 27,500 + 2,200 locker; the joining fee is waived with a student card."),
          no("35,200円[えん]", "That includes the joining fee, which students don't pay."),
          no("27,500円[えん]", "That leaves out the locker."),
          no("33,000円[えん]", "That adds the joining fee instead of the locker."),
        ],
        [{ cell: [2, 1] }, { quote: "専用ロッカーは、どのプランでも月額2,200円で追加できます" }, { quote: "学生証をお持ちの方は、入会金が無料になります" }],
        "27,500 yen plus the 2,200-yen locker; as a student with a student card, Mori pays no joining fee.",
      ),
    ],
    glossary: [],
  }),

  passage({
    slug: "n1-info-03-conference-fees",
    level: "N1",
    format: "info",
    mock: 3,
    title: "Conference registration",
    titleJa: "年次[ねんじ]大会[たいかい]の参加[さんか]登録[とうろく]",
    purpose: "Use a conference's registration guide to work out the correct fee for a participant.",
    genre: "guide",
    segments: [
      heading("日本[にほん]言語[げんご]文化[ぶんか]学会[がっかい]　第[だい]30回[かい]年次[ねんじ]大会[たいかい]　参加[さんか]登録[とうろく]のご案内[あんない]", "Japan Society for Language and Culture — 30th annual conference registration"),
      para(
        "第[だい]30回[かい]年次[ねんじ]大会[たいかい]を、11月[がつ]14日[か]（土[ど]）・15日[にち]（日[にち]）の2日間[かかん]、さくら大学[だいがく]にて開催[かいさい]いたします。参加[さんか]をご希望[きぼう]の方[かた]は、下記[かき]の要領[ようりょう]で登録[とうろく]をお願[ねが]いいたします。",
        "The 30th annual conference will be held at Sakura University over two days, Saturday 14 and Sunday 15 November. Those wishing to attend are asked to register as follows.",
      ),
      table({
        columns: [cell("区分[くぶん]", "Category"), cell("早期[そうき]登録[とうろく]（9月[がつ]30日[にち]まで）", "Early registration (to 30 Sept)"), cell("通常[つうじょう]登録[とうろく]（10月[がつ]以降[いこう]）", "Standard registration (from October)")],
        rows: [
          [cell("会員[かいいん]（一般[いっぱん]）", "Member (regular)"), cell("6,000円[えん]", "6,000 yen"), cell("8,000円[えん]", "8,000 yen")],
          [cell("会員[かいいん]（学生[がくせい]）", "Member (student)"), cell("2,000円[えん]", "2,000 yen"), cell("3,000円[えん]", "3,000 yen")],
          [cell("非[ひ]会員[かいいん]（一般[いっぱん]）", "Non-member (regular)"), cell("9,000円[えん]", "9,000 yen"), cell("11,000円[えん]", "11,000 yen")],
          [cell("非[ひ]会員[かいいん]（学生[がくせい]）", "Non-member (student)"), cell("4,000円[えん]", "4,000 yen"), cell("5,000円[えん]", "5,000 yen")],
        ],
        rowHeaders: true,
      }),
      item("参加[さんか]費[ひ]は2日間[かかん]共通[きょうつう]です。一日[いちにち]のみ参加[さんか]される場合[ばあい]も、同[おな]じ金額[きんがく]となります。", "The fee covers both days. The same amount applies if you attend only one day."),
      item("研究[けんきゅう]発表[はっぴょう]を行[おこな]う方[かた]は、会員[かいいん]・非[ひ]会員[かいいん]を問[と]わず、早期[そうき]登録[とうろく]期間[きかん]内[ない]に登録[とうろく]を済[す]ませてください。", "Presenters, whether members or not, must complete registration within the early registration period."),
      item("懇親[こんしん]会[かい]（14日[か]夜[よる]）に参加[さんか]される方[かた]は、参加[さんか]費[ひ]とは別[べつ]に5,000円[えん]（学生[がくせい]は3,000円[えん]）を申[もう]し受[う]けます。懇親[こんしん]会[かい]のみの参加[さんか]はできません。", "Those attending the reception (evening of the 14th) pay 5,000 yen (students 3,000 yen) in addition to the registration fee. The reception cannot be attended on its own."),
      item("大会[たいかい]当日[とうじつ]に会場[かいじょう]で入会[にゅうかい]手続[てつづ]きを行[おこな]った方[かた]は、会員[かいいん]の参加[さんか]費[ひ]が適用[てきよう]されます。ただし、早期[そうき]登録[とうろく]の料金[りょうきん]は適用[てきよう]されません。", "People who join the society at the venue on the day are charged the member fee. However, the early registration rate does not apply."),
      item("登録[とうろく]後[ご]のキャンセルについては、10月[がつ]31日[にち]までにご連絡[れんらく]いただいた場合[ばあい]に限[かぎ]り、参加[さんか]費[ひ]を返金[へんきん]いたします。", "Fees are refunded for cancellations after registration only if we are notified by 31 October."),
      item("学生[がくせい]の区分[くぶん]で登録[とうろく]される方[かた]は、受付[うけつけ]で学生[がくせい]証[しょう]をご提示[ていじ]ください。提示[ていじ]がない場合[ばあい]は、一般[いっぱん]の参加[さんか]費[ひ]との差額[さがく]をお支払[しはら]いいただきます。", "Those registering as students must show a student card at reception. Without one, you will be asked to pay the difference from the regular fee."),
      item("登録[とうろく]は、学会[がっかい]のウェブサイトの専用[せんよう]フォームから行[おこな]ってください。参加[さんか]費[ひ]は、登録[とうろく]後[ご]2週間[しゅうかん]以内[いない]に指定[してい]の口座[こうざ]にお振[ふ]り込[こ]みください。", "Register using the form on the society's website. Please transfer the fee to the designated account within two weeks of registering."),
      item("大会[たいかい]の詳[くわ]しいプログラムは、10月[がつ]中旬[ちゅうじゅん]に学会[がっかい]のウェブサイトで公開[こうかい]します。", "The detailed conference programme will be published on the society's website in mid-October."),
    ],
    questions: [
      q(
        "q1",
        "condition",
        "非[ひ]会員[かいいん]の大学院生[だいがくいんせい]の田村[たむら]さんは、10月[がつ]10日[か]に参加[さんか]登録[とうろく]をし、懇親[こんしん]会[かい]にも参加[さんか]したい。田村[たむら]さんが支払[しはら]う金額[きんがく]は合[あ]わせていくらか。",
        [
          no("7,000円[えん]", "That uses the early rate (4,000 yen), but Tamura registers after 30 September."),
          no("10,000円[えん]", "That charges the regular reception fee; students pay 3,000 yen."),
          no("5,000円[えん]", "That leaves out the reception fee."),
          yes("8,000円[えん]", "Right: standard non-member student fee 5,000 yen + student reception fee 3,000 yen."),
        ],
        [{ cell: [3, 2] }, { quote: "懇親会（14日夜）に参加される方は、参加費とは別に5,000円（学生は3,000円）を申し受けます" }],
        "Registering on 10 October means the standard rate (5,000 yen); the student reception fee adds 3,000 yen.",
      ),
      q(
        "q2",
        "condition",
        "非[ひ]会員[かいいん]の研究[けんきゅう]者[しゃ]が、大会[たいかい]で研究[けんきゅう]発表[はっぴょう]を行[おこな]う予定[よてい]である。この人[ひと]について正[ただ]しいものはどれか。",
        [
          no("10月[がつ]中[ちゅう]に通常[つうじょう]登録[とうろく]をすれば、発表[はっぴょう]することができる。", "Presenters must register within the early period."),
          yes("9月[がつ]30日[にち]までに登録[とうろく]しなければならず、参加[さんか]費[ひ]は9,000円[えん]になる。", "Right: presenters register early, and the non-member early fee is 9,000 yen."),
          no("会員[かいいん]ではないので、発表[はっぴょう]することはできない。", "Presenters may be members or non-members."),
          no("当日[とうじつ]に入会[にゅうかい]すれば、会員[かいいん]の早期[そうき]登録[とうろく]料金[りょうきん]6,000円[えん]が適用[てきよう]される。", "Joining on the day gives the member fee but not the early rate — and the presenter must register early anyway."),
        ],
        [{ quote: "研究発表を行う方は、会員・非会員を問わず、早期登録期間内に登録を済ませてください" }, { cell: [2, 1] }],
        "Presenters must register by 30 September, so a non-member regular presenter pays the early non-member fee of 9,000 yen.",
      ),
    ],
    glossary: [],
  }),
];
