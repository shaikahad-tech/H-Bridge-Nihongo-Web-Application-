/**
 * Readings that follow fixed rules rather than the dictionary (pure;
 * unit-tested): counters after a written number and weekday marks. Used by
 * the word-boundary script (to check authored readings) and the furigana
 * authoring aid (to write them).
 */

/**
 * Counters after a written number have rule-based readings the analyzer
 * often gets wrong (10月 is がつ, not つき). Returns the acceptable readings
 * of the counter's kanji, an error when the reading cannot be shown on the
 * kanji alone (1日 ついたち, 20日 はつか, 1人 ひとり), or null for other words.
 */
export function counterReadings(n: number, counter: string): string[] | { error: string } | null {
  const last = n % 10;
  const special = [2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 24];
  switch (counter) {
    case "月":
      return ["がつ"];
    case "日":
      if (n === 1 || n === 20) return { error: `${n}日 is read ${n === 1 ? "ついたち/いちにち" : "はつか"}, which ruby on 日 cannot show — write ${n === 1 ? "一日[ついたち] or 一日[いちにち]" : "二十日[はつか]"}` };
      return special.includes(n) ? ["か"] : ["にち"];
    case "日間":
      if (n === 1) return ["にちかん"];
      if (n === 20) return { error: "20日間 is はつかかん — write 二十日間[はつかかん]" };
      return special.includes(n) ? ["かかん"] : ["にちかん"];
    case "人":
      if (n === 1 || n === 2) return { error: `${n}人 is read ${n === 1 ? "ひとり" : "ふたり"} — write ${n === 1 ? "一人[ひとり]" : "二人[ふたり]"}` };
      return ["にん"];
    case "時":
      return ["じ"];
    case "時間":
      return ["じかん"];
    case "分":
      return n % 10 === 8 ? ["ふん", "ぷん"] : [1, 3, 4, 6, 0].includes(last) ? ["ぷん"] : ["ふん"];
    case "分間":
      return n % 10 === 8 ? ["ふんかん", "ぷんかん"] : [1, 3, 4, 6, 0].includes(last) ? ["ぷんかん"] : ["ふんかん"];
    case "本":
      return [1, 6, 8, 0].includes(last) ? ["ぽん"] : last === 3 ? ["ぼん"] : ["ほん"];
    case "杯":
      return [1, 6, 8, 0].includes(last) ? ["ぱい"] : last === 3 ? ["ばい"] : ["はい"];
    case "匹":
      return [1, 6, 8, 0].includes(last) ? ["ぴき"] : last === 3 ? ["びき"] : ["ひき"];
    case "泊":
      return [1, 6, 8, 0].includes(last) ? ["ぱく"] : last === 3 ? ["ぱく", "はく"] : last === 4 ? ["はく", "ぱく"] : ["はく"];
    case "階建て":
    case "階建":
      return last === 3 ? ["がいだて", "かいだて"] : ["かいだて"];
    case "階":
      return last === 3 ? ["がい", "かい"] : ["かい"];
    case "円":
      return ["えん"];
    case "年":
      return ["ねん"];
    case "年間":
      return ["ねんかん"];
    case "年生":
      return ["ねんせい"];
    case "歳":
    case "才":
      return ["さい"];
    case "回":
      return ["かい"];
    case "回目":
      return ["かいめ"];
    case "番":
      return ["ばん"];
    case "番目":
      return ["ばんめ"];
    case "枚":
      return ["まい"];
    case "台":
      return ["だい"];
    case "冊":
      return ["さつ"];
    case "個":
      return ["こ"];
    case "度":
      return ["ど"];
    case "週":
      return ["しゅう"];
    case "週間":
      return ["しゅうかん"];
    case "名":
      return ["めい"];
    case "点":
      return ["てん"];
    case "件":
      return ["けん"];
    case "倍":
      return ["ばい"];
    case "割":
      return ["わり"];
    case "号":
      return ["ごう"];
    case "号室":
      return ["ごうしつ"];
    case "位":
      return ["い"];
    case "ヶ月":
      return ["かげつ"];
    case "か月":
      return ["げつ"];
    default:
      return null;
  }
}

/** A weekday mark — 9月11日（木） — and the 〜よう日 spelling of N5/N4: the kanji's reading. */
export const WEEKDAY: Record<string, string> = { 月: "げつ", 火: "か", 水: "すい", 木: "もく", 金: "きん", 土: "ど", 日: "にち" };
