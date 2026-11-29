import { describe, expect, it } from "vitest";
import { isListedReading, kanaLevel, kanjiLevelOf, vocabLevel } from "./levels";

describe("level tables", () => {
  it("keeps the exam kanji sets near the JLPT's own size", () => {
    expect(kanjiLevelOf("日")).toBe("N5");
    expect(kanjiLevelOf("館")).toBe("N4");
    // 乳 is in an N5 word (牛乳) but is not an N5 kanji — the stricter list level wins.
    expect(kanjiLevelOf("乳")).not.toBe("N5");
    // Unlisted, not taught in elementary school → treated as N1.
    expect(kanjiLevelOf("誰")).toBe("N1");
  });

  it("finds words despite the list's okurigana and kana spellings", () => {
    expect(vocabLevel("集まる", "あつまる")).toBe("N4"); // listed as 集る
    expect(vocabLevel("子ども", "こども")).toBe("N5"); // listed as 子供
    expect(vocabLevel("楽しむ", "たのしむ")).toBe("N4"); // 楽しむ N1 / 楽む N4: the easier wins
    expect(vocabLevel("いい", "いい")).toBe("N5"); // corrected in the build script
  });

  it("uses the reading to pick between same-spelling entries", () => {
    expect(vocabLevel("一人", "ひとり")).toBe("N5");
    expect(vocabLevel("一人", "いちにん")).toBe("N1");
  });

  it("tries the honorific prefix and the potential verb", () => {
    expect(vocabLevel("お知らせ", "おしらせ")).toBe("N3");
    expect(vocabLevel("断れる", "ことわれる")).toBe("N3");
  });

  it("returns null for words that are not on the list", () => {
    expect(vocabLevel("ほげほげ", "ほげほげ")).toBeNull();
  });

  it("un-voices a rendaku reading only for kanji spellings", () => {
    expect(vocabLevel("会社", "がいしゃ")).toBe(vocabLevel("会社", "かいしゃ"));
    // In kana, ずっと is not the listed すっと.
    expect(vocabLevel("ずっと", "ずっと")).toBeNull();
  });

  it("levels kana words by spelling or reading, katakana only by spelling", () => {
    expect(kanaLevel("れいぞうこ")).toBe("N5"); // the reading of 冷蔵庫
    expect(kanaLevel("おゆ")).toBe("N4"); // お + 湯
    expect(kanaLevel("パン")).toBe("N5");
    // A katakana name is not the kanji word with the same sound (皿 さら).
    expect(kanaLevel("さら")).not.toBeNull();
    expect(kanaLevel("サラ")).toBeNull();
  });

  it("includes the N5 corrections", () => {
    expect(vocabLevel("母", "はは")).toBe("N5");
    expect(vocabLevel("父", "ちち")).toBe("N5");
    expect(vocabLevel("日本語", "にほんご")).toBe("N5");
  });

  it("recognises listed readings", () => {
    expect(isListedReading("一人", "ひとり")).toBe(true);
    expect(isListedReading("一人", "かずと")).toBe(false);
  });
});
