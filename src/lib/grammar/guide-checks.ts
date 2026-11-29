export type GuideLevel = "N4" | "N3" | "N2" | "N1";
type Question = { task: string; prompt: string; choices: string[]; answer: string; explanation: string };

export const GUIDE_CHECKS: Record<GuideLevel, Question[]> = {
  N4: [
    { task: "Choose the form", prompt: "先生の話では、来月テストが（　）そうです。", choices: ["あり", "ある", "あって", "あれば"], answer: "ある", explanation: "先生の話では identifies a source. The report uses a plain clause before そうです. ありそうです would instead express apparent likelihood." },
    { task: "Build the sentence", prompt: "駅に着いたら、＿＿ ＿＿ ★ ＿＿ ください。 Which fragment belongs at ★?", choices: ["電話", "私", "して", "に"], answer: "電話", explanation: "駅に着いたら、私に電話してください。私に identifies the person receiving the call, and 電話して connects to ください." },
    { task: "Read in context", prompt: "金曜日に先生がレポートを集めます。木曜日に出してもかまいませんが、金曜日（　）出してください。", choices: ["から", "の間", "までに", "ほど"], answer: "までに", explanation: "Early submission is allowed. Friday is the deadline for one act of submission, so use までに." },
  ],
  N3: [
    { task: "Choose the form", prompt: "改札を出た（　）、急に名前を呼ばれた。", choices: ["うちに", "とたん", "最中に", "たびに"], answer: "とたん", explanation: "出たとたん places the unexpected call immediately after leaving the gate. たびに would describe a repeated event." },
    { task: "Build the sentence", prompt: "駅に近づく ＿＿ ＿＿ ★ ＿＿ きた。 Which fragment belongs at ★?", choices: ["増えて", "通行人", "につれて", "が"], answer: "が", explanation: "駅に近づくにつれて通行人が増えてきた。につれて links two gradual changes. が marks the people increasing in number." },
    { task: "Read in context", prompt: "隣の席の人が立ち上がった。降りるのかと思って道を空けたが、棚の荷物を取っただけだった。立ったからといって、必ずしも降りる（　）。", choices: ["に違いない", "しかなかった", "わけではない", "ことにした"], answer: "わけではない", explanation: "The passenger provides a counterexample. 必ずしも〜わけではない rejects the inference that everyone who stands up is getting off." },
  ],
  N2: [
    { task: "Choose the form", prompt: "この報告書には初めて公開される資料が多く、じっくり読む（　）。", choices: ["にあたって", "に先立って", "に応じる", "に値する"], answer: "に値する", explanation: "The unpublished material makes the report worth reading. 読む attaches directly to に値する." },
    { task: "Build the sentence", prompt: "契約書に署名した ＿＿ ＿＿ ★ ＿＿ ならない。 Which fragment belongs at ★?", choices: ["すべての条件を", "だけでは", "ことには", "理解した"], answer: "理解した", explanation: "契約書に署名しただけでは、すべての条件を理解したことにはならない。The signature alone fails to establish understanding." },
    { task: "Read in context", prompt: "この山小屋は通常は予約不要だ。ただし連休中（　）、予約した人しか泊まれない。普段どおりと思って出かけると困る。", choices: ["を問わず", "をもとに", "に限り", "に応えて"], answer: "に限り", explanation: "The reservation requirement applies exclusively to the holiday period. を問わず would erase the very distinction made by ただし." },
  ],
  N1: [
    { task: "Choose the form", prompt: "全国での導入（　）、二つの市で新制度の試験運用が始まった。", choices: ["を余儀なくされ", "に先駆けて", "を禁じ得ず", "に堪えず"], answer: "に先駆けて", explanation: "The two cities started early. 全国での導入 is the later event against which the trial is positioned." },
    { task: "Build the sentence", prompt: "手順どおりに行ったのだから、この結果は ＿＿ ＿＿ ★ ＿＿ ない。 Which fragment belongs at ★?", choices: ["当たら", "特に", "には", "驚く"], answer: "には", explanation: "この結果は特に驚くには当たらない。The procedure gave the expected result, so surprise is unwarranted." },
    { task: "Read in context", prompt: "この制度を評価するには、利用件数だけを見ても足りない。申請に至らなかった人の事情（　）初めて、制度全体の姿が見えてくる。", choices: ["を顧みることなく", "はさておき", "に目を向けて", "をよそに"], answer: "に目を向けて", explanation: "The writer asks evaluators to consider people missing from the figures. に目を向けて初めて makes that attention necessary for a full picture. The other forms set those circumstances aside." },
  ],
};
