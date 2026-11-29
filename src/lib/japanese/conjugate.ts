/** Lightweight, display-oriented forms for the word detail page.
 *
 * This is intentionally a small helper rather than a general Japanese parser:
 * the part-of-speech data tells us when an entry is a verb or adjective, and
 * we expose the handful of forms a new learner needs to immediately use it.
 */
export interface VocabularyForm {
  label: string;
  value: string;
}

const GODAN: Record<string, { polite: string; negative: string; past: string; te: string }> = {
  う: { polite: "い", negative: "わ", past: "った", te: "って" },
  く: { polite: "き", negative: "か", past: "いた", te: "いて" },
  ぐ: { polite: "ぎ", negative: "が", past: "いだ", te: "いで" },
  す: { polite: "し", negative: "さ", past: "した", te: "して" },
  つ: { polite: "ち", negative: "た", past: "った", te: "って" },
  ぬ: { polite: "に", negative: "な", past: "んだ", te: "んで" },
  ぶ: { polite: "び", negative: "ば", past: "んだ", te: "んで" },
  む: { polite: "み", negative: "ま", past: "んだ", te: "んで" },
  る: { polite: "り", negative: "ら", past: "った", te: "って" },
};

function forms(polites: string, negative: string, past: string, te: string): VocabularyForm[] {
  return [
    { label: "Polite", value: polites },
    { label: "Negative", value: negative },
    { label: "Past", value: past },
    { label: "て-form", value: te },
  ];
}

/** いく (行く, 逝く, …ていく) takes った/って, not the regular いた/いて. */
const IKU = /(?:^いく|行く|逝く|[てで]いく)$/;
/** ある's plain negative is ない, not ×あらない. */
const ARU = new Set(["ある", "有る", "在る"]);

export function usefulVocabularyForms(word: string, partsOfSpeech: string[]): VocabularyForm[] {
  if (partsOfSpeech.includes("VERB_IRREGULAR")) {
    if (word === "来る") return forms("来ます", "来ない", "来た", "来て");
    if (word === "くる") return forms("きます", "こない", "きた", "きて");
    if (word.endsWith("する")) {
      const stem = word.slice(0, -2);
      return forms(`${stem}します`, `${stem}しない`, `${stem}した`, `${stem}して`);
    }
  }

  if (partsOfSpeech.includes("VERB_RU") && word.endsWith("る")) {
    const stem = word.slice(0, -1);
    return forms(`${stem}ます`, `${stem}ない`, `${stem}た`, `${stem}て`);
  }

  if (partsOfSpeech.includes("VERB_U")) {
    const ending = word.at(-1);
    const rule = ending ? GODAN[ending] : undefined;
    if (rule) {
      const stem = word.slice(0, -1);
      // 行く／いく is the standard exception to the く pattern.
      const isIku = IKU.test(word);
      return forms(
        `${stem}${rule.polite}ます`,
        ARU.has(word) ? "ない" : `${stem}${rule.negative}ない`,
        `${stem}${isIku ? "った" : rule.past}`,
        `${stem}${isIku ? "って" : rule.te}`,
      );
    }
  }

  if (partsOfSpeech.includes("I_ADJECTIVE") && word.endsWith("い")) {
    // いい (and compounds like かっこいい) conjugate from よい: よくない, よかった.
    const stem = word.endsWith("いい") ? `${word.slice(0, -2)}よ` : word.slice(0, -1);
    return [
      { label: "Polite", value: `${word}です` },
      { label: "Negative", value: `${stem}くない` },
      { label: "Past", value: `${stem}かった` },
    ];
  }

  if (partsOfSpeech.includes("NA_ADJECTIVE")) {
    return [
      { label: "Polite", value: `${word}です` },
      { label: "Negative", value: `${word}じゃない` },
      { label: "Past", value: `${word}でした` },
    ];
  }

  return [];
}
