import { describe, expect, it } from "vitest";
import { conjugate, kanaOf, parseBase } from "./conjugate";

describe("verb classes", () => {
  it("tells ichidan from godan, with hints for ambiguous kana", () => {
    expect(parseBase("たべる").cls).toBe("ichidan");
    expect(parseBase("のむ").cls).toBe("godan");
    expect(parseBase("はいる").cls).toBe("godan");
    expect(parseBase("かえる").cls).toBe("ichidan"); // 変える
    expect(parseBase("かえる:godan").cls).toBe("godan"); // 帰る
    expect(parseBase("べんきょうする").cls).toBe("suru");
    expect(parseBase("くる").cls).toBe("kuru");
  });
});

describe("conjugate", () => {
  it("makes polite and plain forms", () => {
    expect(conjugate("のむ", "masu")).toEqual(["のみます"]);
    expect(conjugate("たべる", "masu-past-negative")).toEqual(["たべませんでした"]);
    expect(conjugate("かく", "te")).toEqual(["かいて"]);
    expect(conjugate("いく", "te")).toEqual(["いって"]);
    expect(conjugate("およぐ", "ta")).toEqual(["およいだ"]);
    expect(conjugate("はなす", "te")).toEqual(["はなして"]);
    expect(conjugate("あう", "nai")).toEqual(["あわない"]);
    expect(conjugate("ある", "nai")).toEqual(["ない"]);
    expect(conjugate("くる", "te")).toEqual(["きて"]);
    expect(conjugate("べんきょうする", "masu")).toEqual(["べんきょうします"]);
    expect(conjugate("かえる:godan", "masu")).toEqual(["かえります"]);
  });

  it("makes potential, volitional, passive, causative and conditional forms", () => {
    // Plain form, plus the stem every other form starts with (よめます, よめなくて).
    expect(conjugate("よむ", "potential")).toEqual(["よめる", "よめ"]);
    expect(conjugate("みる", "potential")).toEqual(["みられる", "みられ"]);
    expect(conjugate("する", "potential")).toEqual(["できる", "でき"]);
    expect(conjugate("いく", "volitional")).toEqual(["いこう", "いきましょう"]);
    expect(conjugate("たべる", "volitional")).toEqual(["たべよう", "たべましょう"]);
    expect(conjugate("いう", "passive")).toEqual(["いわれる", "いわれ"]);
    expect(conjugate("まつ", "causative")).toEqual(["またせる", "またせ"]);
    expect(conjugate("くる", "causative")).toEqual(["こさせる", "こさせ"]);
    expect(conjugate("いく", "ba")).toEqual(["いけば"]);
    expect(conjugate("たべる", "ba")).toEqual(["たべれば"]);
  });

  it("accepts the special and the regular keigo verbs, in dictionary and ます form", () => {
    expect(conjugate("いく", "honorific")).toContain("いらっしゃいます");
    expect(conjugate("いう", "honorific")).toContain("おっしゃいます");
    expect(conjugate("まつ", "honorific")).toContain("おまちになります");
    expect(conjugate("する", "honorific")).toContain("なさいます");
    expect(conjugate("たべる", "humble")).toContain("いただきます");
    expect(conjugate("もつ", "humble")).toContain("おもちします");
    expect(conjugate("せつめいする", "humble")).toContain("せつめいいたします");
  });
});

describe("kanaOf", () => {
  it("reads annotated runs as kana without spaces", () => {
    expect(kanaOf([{ text: "毎朝", reading: "まいあさ" }, { text: "　コーヒーを　" }, { text: "飲", reading: "の" }, { text: "みます。" }])).toBe("まいあさコーヒーをのみます。");
  });
});

describe("keigo in context", () => {
  it("accepts keigo verbs in て form and before たい / ながら", () => {
    expect(conjugate("たべる", "honorific")).toContain("めしあがって");
    expect(conjugate("あう", "humble")).toContain("おめにかかり");
    expect(conjugate("かける", "honorific")).toContain("おかけになって");
    expect(conjugate("もらう", "humble")).toContain("ちょうだいいたします");
  });
});
