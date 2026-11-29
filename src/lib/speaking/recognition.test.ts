import { describe, expect, it } from "vitest";
import { keywordForms, keywordHits } from "./recognition";

describe("keyword coverage", () => {
  it("accepts a keyword as written, in kana, or by its stem", () => {
    expect(keywordForms("減[へ]らす")).toEqual(expect.arrayContaining(["減らす", "へらす", "減ら"]));
    expect(keywordHits("広告をへらしたほうがいいと思います", ["広告[こうこく]", "減[へ]らす", "予算[よさん]"])).toEqual([0, 1]);
  });

  it("ignores spaces, punctuation and katakana/hiragana differences", () => {
    expect(keywordHits("ネットで　宣伝する。", ["ねっと", "宣伝[せんでん]"])).toEqual([0, 1]);
    expect(keywordHits("", ["宣伝[せんでん]"])).toEqual([]);
  });
});
