import type { SpeakingItem } from "../../contract";
import { g, l, m, ng, ok, qr, ve } from "../helpers";

export const N4_PILOT: SpeakingItem[] = [
  qr({
    slug: "n4-qr-001-offer-help",
    level: "N4",
    title: "Someone offers to help",
    titleJa: "手伝[てつだ]いましょうか",
    purpose: "Accept an offer of help politely.",
    canDo: [14],
    cue: l("その　荷物[にもつ]、持[も]ちましょうか。", "Shall I carry that bag for you?", "A"),
    models: [m("すみません。じゃあ、お願[ねが]いします。", "Thank you. Then, yes please."), m("ありがとう。じゃあ、お願[ねが]い。", "Thanks. Yes please.", "casual")],
    choices: [
      ok("すみません。じゃあ、お願[ねが]いします。", "Thank you. Then, yes please.", "Right: accepting an offer — すみません (thanks for the trouble) + お願いします."),
      ng("はい、持[も]ちましょう。", "Yes, let's carry it.", "That repeats the offer as if you were the helper."),
      ng("いいえ、どういたしまして。", "No, you're welcome.", "どういたしまして answers thanks, not an offer."),
    ],
  }),
  ve({
    slug: "n4-ve-001-late-for-class",
    level: "N4",
    title: "Late for class",
    titleJa: "授業[じゅぎょう]に　おくれて",
    purpose: "Apologise for arriving late.",
    canDo: [13],
    situation: l("授業[じゅぎょう]に　おくれて　教室[きょうしつ]に　入[はい]ります。先生[せんせい]に　何[なん]と　言[い]いますか。", "You arrive late and go into the classroom. What do you say to the teacher?"),
    models: [m("おくれて、すみません。", "Sorry I'm late.")],
    choices: [
      ng("お先[さき]に　失礼[しつれい]します。", "Excuse me for leaving first.", "Said when you leave before others, not when you arrive."),
      ng("お待[ま]たせしました。", "Sorry to have kept you waiting.", "Polite, but said to someone waiting for you, e.g. a customer."),
      ok("おくれて、すみません。", "Sorry I'm late.", "Right: 〜て、すみません apologises for what you did — being late."),
    ],
    glossary: [g("お先に", "おさきに", "before others (お先に失礼します: excuse me for leaving first)")],
  }),
];
