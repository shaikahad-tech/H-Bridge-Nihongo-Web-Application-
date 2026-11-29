/**
 * A small conjugation engine for checking pattern drills (pure; unit-tested).
 *
 * It works on kana. A drill step names the verb's dictionary form in kana
 * (`base`, e.g. "のむ"); the validator checks that the kana reading of the
 * step's answer contains the form the engine produces. Verbs ending in
 * -iru/-eru are ichidan unless listed as godan here, and an ambiguous verb
 * can say so: "かえる:godan" (帰る) vs "かえる" (変える).
 */
import type { Transform } from "./contract";

const U_ROW = "うくぐすつぬぶむる";
const ROWS: Record<string, { a: string; i: string; e: string; o: string }> = {
  う: { a: "わ", i: "い", e: "え", o: "お" },
  く: { a: "か", i: "き", e: "け", o: "こ" },
  ぐ: { a: "が", i: "ぎ", e: "げ", o: "ご" },
  す: { a: "さ", i: "し", e: "せ", o: "そ" },
  つ: { a: "た", i: "ち", e: "て", o: "と" },
  ぬ: { a: "な", i: "に", e: "ね", o: "の" },
  ぶ: { a: "ば", i: "び", e: "べ", o: "ぼ" },
  む: { a: "ま", i: "み", e: "め", o: "も" },
  る: { a: "ら", i: "り", e: "れ", o: "ろ" },
};
const TE: Record<string, [string, string]> = {
  う: ["って", "った"],
  つ: ["って", "った"],
  る: ["って", "った"],
  む: ["んで", "んだ"],
  ぶ: ["んで", "んだ"],
  ぬ: ["んで", "んだ"],
  く: ["いて", "いた"],
  ぐ: ["いで", "いだ"],
  す: ["して", "した"],
};
const I_E_ROW = new Set("いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ");

/**
 * Godan verbs that end in -iru/-eru (the common ones learners meet). Kana
 * that are two different verbs — かえる (変える / 帰る), きる (着る / 切る),
 * いる (居る / 要る), ねる (寝る / 練る) — default to ichidan and take
 * ":godan" for the other.
 */
const GODAN_IRU_ERU = new Set([
  "はいる", "はしる", "しる", "へる", "すべる", "しゃべる", "にぎる", "ける", "てる", "しげる",
  "まいる", "かぎる", "ちる", "いじる", "あせる", "よみがえる", "ひねる", "まじる",
]);
/** Honorific -aru verbs: ます-stem in い (いらっしゃいます, not ×いらっしゃります). */
const ARU_HONORIFIC = /(いらっしゃ|おっしゃ|なさ|くださ|ござ)る$/;

export type VerbClass = "ichidan" | "godan" | "suru" | "kuru";

export function parseBase(base: string): { kana: string; cls: VerbClass } {
  const [kana, hint] = base.split(":") as [string, string | undefined];
  if (kana === "する" || (kana.endsWith("する") && kana.length > 2)) return { kana, cls: "suru" };
  if (kana === "くる") return { kana, cls: "kuru" };
  if (hint === "godan") return { kana, cls: "godan" };
  if (hint === "ichidan") return { kana, cls: "ichidan" };
  const last = kana.slice(-1);
  if (!U_ROW.includes(last)) throw new Error(`not a verb in dictionary form: ${base}`);
  if (last === "る" && I_E_ROW.has(kana.slice(-2, -1)) && !GODAN_IRU_ERU.has(kana)) return { kana, cls: "ichidan" };
  return { kana, cls: "godan" };
}

const IKU = /(^|[てで])いく$/;

/** The plain forms and the ます-stem of a verb. */
function stems(base: string) {
  const { kana, cls } = parseBase(base);
  const last = kana.slice(-1);
  const body = kana.slice(0, -1);
  if (cls === "suru") {
    const p = kana.slice(0, -2);
    return { cls, masu: `${p}し`, nai: `${p}しない`, te: `${p}して`, ta: `${p}した`, pot: `${p}できる`, vol: `${p}しよう`, pass: `${p}される`, caus: `${p}させる`, ba: `${p}すれば` };
  }
  if (cls === "kuru")
    return { cls, masu: "き", nai: "こない", te: "きて", ta: "きた", pot: "こられる", vol: "こよう", pass: "こられる", caus: "こさせる", ba: "くれば" };
  if (cls === "ichidan")
    return { cls, masu: body, nai: `${body}ない`, te: `${body}て`, ta: `${body}た`, pot: `${body}られる`, vol: `${body}よう`, pass: `${body}られる`, caus: `${body}させる`, ba: `${body}れば` };
  const r = ROWS[last]!;
  const [te, ta] = IKU.test(kana) ? ["って", "った"] : TE[last]!;
  return {
    cls,
    masu: ARU_HONORIFIC.test(kana) ? `${body}い` : body + r.i,
    nai: kana === "ある" ? "ない" : `${body}${r.a}ない`,
    te: body + te,
    ta: body + ta,
    pot: `${body}${r.e}る`,
    vol: `${body}${r.o}う`,
    pass: `${body}${r.a}れる`,
    caus: `${body}${r.a}せる`,
    ba: `${body}${r.e}ば`,
  };
}

/** Special honorific (尊敬語) and humble (謙譲語) verbs, by dictionary form. */
const HONORIFIC: Record<string, string[]> = {
  いる: ["いらっしゃる"],
  いく: ["いらっしゃる"],
  くる: ["いらっしゃる", "おいでになる", "みえる"],
  いう: ["おっしゃる"],
  たべる: ["めしあがる"],
  のむ: ["めしあがる"],
  みる: ["ごらんになる"],
  する: ["なさる"],
  くれる: ["くださる"],
  ねる: ["おやすみになる"],
  しる: ["ごぞんじ"],
  きる: ["おめしになる"],
};
const HUMBLE: Record<string, string[]> = {
  いる: ["おる"],
  いく: ["まいる", "うかがう"],
  くる: ["まいる"],
  いう: ["もうす", "もうしあげる"],
  たべる: ["いただく"],
  のむ: ["いただく"],
  もらう: ["いただく", "ちょうだいする", "ちょうだいいたす"],
  みる: ["はいけんする"],
  する: ["いたす"],
  あう: ["おめにかかる"],
  きく: ["うかがう", "うけたまわる"],
  たずねる: ["うかがう"],
  しる: ["ぞんじる", "ぞんじあげる"],
  あげる: ["さしあげる"],
  みせる: ["おめにかける", "ごらんにいれる"],
  わかる: ["しょうちする", "かしこまる"],
};

/** Polite (ます) forms of a dictionary form. */
function masuForms(dict: string): string[] {
  try {
    return [`${stems(dict).masu}ます`];
  } catch {
    return [];
  }
}

/**
 * Every acceptable kana form of `base` under `transform`. Honorific and humble
 * forms include the special verbs and the regular お〜になる / お〜する,
 * each in dictionary and ます form, so a drill may use either.
 */
export function conjugate(base: string, transform: Transform): string[] {
  const s = stems(base);
  const kana = parseBase(base).kana;
  switch (transform) {
    case "masu":
      return [`${s.masu}ます`];
    case "masu-negative":
      return [`${s.masu}ません`];
    case "masu-past":
      return [`${s.masu}ました`];
    case "masu-past-negative":
      return [`${s.masu}ませんでした`];
    case "te":
      return [s.te];
    case "ta":
      return [s.ta];
    case "nai":
      return [s.nai];
    // These forms are ichidan verbs themselves, so a drill may use them in any
    // form (のめる, のめます, のめなくて): the stem without る is what is checked.
    case "potential":
      // ら抜き (たべれる) is common speech but not the standard the test uses.
      return [s.pot, s.pot.slice(0, -1)];
    case "volitional":
      return [s.vol, `${s.masu}ましょう`];
    case "passive":
      return [s.pass, s.pass.slice(0, -1)];
    case "causative":
      return [s.caus, s.caus.slice(0, -1)];
    case "ba":
      return [s.ba];
    case "honorific": {
      const special = HONORIFIC[kana] ?? [];
      const regular = s.cls === "suru" && kana !== "する" ? [`${kana.slice(0, -2)}なさる`] : [`お${s.masu}になる`];
      return keigoForms([...special, ...regular]);
    }
    case "humble": {
      const special = HUMBLE[kana] ?? [];
      const regular = s.cls === "suru" && kana !== "する" ? [`${kana.slice(0, -2)}いたす`] : [`お${s.masu}する`];
      return keigoForms([...special, ...regular]);
    }
  }
}

/**
 * Every form a keigo verb is said in: dictionary and ます forms, the stem that
 * ました / ましょう / たい / ながら continue (おめにかかり), and the て form
 * (めしあがって ください).
 */
function keigoForms(dict: string[]): string[] {
  const masu = dict.flatMap(masuForms);
  const te = dict.flatMap((d) => {
    try {
      return [stems(d).te];
    } catch {
      return [];
    }
  });
  return [...dict, ...masu, ...masu.map((m) => m.slice(0, -1)), ...masu.map((m) => m.slice(0, -2)), ...te];
}

/** The kana reading of annotated text (読[よ]みます → よみます), spaces removed. */
export function kanaOf(runs: { text: string; reading?: string }[]): string {
  return runs
    .map((r) => r.reading ?? r.text)
    .join("")
    .replace(/[\s　]/g, "");
}
