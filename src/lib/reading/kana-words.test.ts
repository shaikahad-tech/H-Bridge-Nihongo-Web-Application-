import { describe, expect, it } from "vitest";
import { endsWithTe, kanaPhraseWord, phrases } from "./kana-words";

/** A tiny word list (0 = N5 … 4 = N1) so the rules are tested without the real table. */
const LIST: Record<string, number> = {
  れいぞうこ: 0,
  たべる: 0,
  のむ: 0,
  さむい: 0,
  いく: 0,
  あした: 0,
  あしる: 2,
  おきる: 0,
  おく: 0,
  そうじ: 0,
  そうじする: 0,
  おかあさん: 0,
  きょうしつ: 0,
  あそび: 1,
  あそぶ: 0,
  かいもの: 0,
  かい: 2,
  かう: 0,
  わかる: 0,
  する: 0,
  たのむ: 0,
  わたす: 0,
  ほう: 2,
  いける: 4,
};
const levelOf = (kana: string) => LIST[kana] ?? null;
const word = (phrase: string, ...rest: [boolean?, string[]?, boolean?]) => kanaPhraseWord(phrase, levelOf, ...rest);

describe("kanaPhraseWord", () => {
  it("peels particles and endings off the end of a phrase", () => {
    expect(word("れいぞうこに")).toEqual({ start: 0, end: 5, base: "れいぞうこ", pos: "n" });
    expect(word("れいぞうこには")).toMatchObject({ base: "れいぞうこ" });
  });

  it("undoes conjugation to the dictionary form", () => {
    expect(word("たべました")).toMatchObject({ base: "たべる", pos: "v" });
    expect(word("のみたいです")).toMatchObject({ base: "のむ", pos: "v" });
    expect(word("さむかったです")).toMatchObject({ base: "さむい", pos: "a" });
    expect(word("いきません")).toMatchObject({ base: "いく", pos: "v" });
  });

  it("keeps every way of peeling and lets the easiest reading win", () => {
    // かいもの + に, not かいも + のに
    expect(word("かいものに")).toMatchObject({ base: "かいもの", end: 4 });
    // あした (N5) beats あしる + た (N3)
    expect(word("あした")).toMatchObject({ base: "あした" });
  });

  it("leaves a tie between different words unresolved unless the analyzer agrees", () => {
    expect(word("おきます")).toBeNull();
    expect(word("おきます", false, ["おきる"])).toMatchObject({ base: "おきる" });
  });

  it("treats a noun and its する verb as one word and keeps the noun", () => {
    expect(word("そうじします")).toMatchObject({ base: "そうじ" });
    expect(word("そうじして")).toMatchObject({ base: "そうじ" });
  });

  it("reads a verb stem + に before a verb of motion as a purpose", () => {
    expect(word("あそびに", false, [], true)).toMatchObject({ base: "あそぶ", pos: "v" });
    expect(word("あそびに")).toMatchObject({ base: "あそび", pos: "n" });
  });

  it("returns 'function' for grammar, auxiliaries, counters and names", () => {
    expect(word("ください")).toBe("function");
    expect(word("います", true)).toBe("function");
    expect(word("2かい")).toBe("function");
    expect(word("ゆうこさんは")).toBe("function");
    // A listed word ending in さん is still a word.
    expect(word("おかあさんは")).toMatchObject({ base: "おかあさん" });
  });

  it("undoes たら / たり, conditionals, and passive or potential verbs", () => {
    expect(word("わかったら")).toMatchObject({ base: "わかる" });
    expect(word("たべたり")).toMatchObject({ base: "たべる" });
    expect(word("のめば")).toMatchObject({ base: "のむ" });
    expect(word("しなければ")).toMatchObject({ base: "する" });
    expect(word("たのまれましたか")).toMatchObject({ base: "たのむ" });
    expect(word("のめます")).toMatchObject({ base: "のむ" });
  });

  it("treats grammar words as grammar even with particles after them", () => {
    expect(word("が")).toBe("function");
    expect(word("いけません")).toBe("function");
    expect(word("なかったから")).toBe("function");
    expect(word("ほうが")).toBe("function");
    // An auxiliary after a て-form, with an ending: しまうように
    expect(word("しまうように", true)).toBe("function");
  });

  it("skips a leading number", () => {
    expect(word("201きょうしつで")).toMatchObject({ start: 3, end: 8, base: "きょうしつ" });
  });

  it("returns null when no listed word fits", () => {
    expect(word("なつまつり")).toBeNull();
  });
});

describe("phrases", () => {
  it("splits on spaces and punctuation, keeping offsets", () => {
    expect(phrases("あした、えきで　あいましょう。")).toEqual([
      [0, "あした"],
      [4, "えきで"],
      [8, "あいましょう"],
    ]);
  });

  it("knows a て/で form", () => {
    expect(endsWithTe("のんで")).toBe(true);
    expect(endsWithTe("のみます")).toBe(false);
  });
});
