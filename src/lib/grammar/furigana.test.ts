import { describe, expect, it } from "vitest";
import { checkFurigana, highlightRubyHtml, toLangHtml, toPlain, toRubyHtml } from "./furigana";

describe("furigana notation", () => {
  const s = "私[わたし]は学生[がくせい]です。";

  it("derives the plain sentence", () => {
    expect(toPlain(s)).toBe("私は学生です。");
  });

  it("produces semantic ruby markup", () => {
    expect(toRubyHtml(s)).toBe("<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。");
  });

  it("keeps okurigana outside the ruby", () => {
    expect(toRubyHtml("食[た]べます")).toBe("<ruby>食<rt>た</rt></ruby>べます");
  });

  it("escapes HTML in content", () => {
    expect(toRubyHtml("a<b")).toBe("a&lt;b");
  });

  it("accepts well-formed notation", () => {
    expect(checkFurigana(s, true)).toEqual([]);
  });

  it("flags readings that are not kana", () => {
    expect(checkFurigana("私[watashi]は")[0]?.code).toBe("reading");
  });

  it("flags a reading not attached to kanji", () => {
    expect(checkFurigana("です[だ]")[0]?.code).toBe("bracket");
  });

  it("flags unbalanced brackets", () => {
    expect(checkFurigana("私[わたしは")[0]?.code).toBe("bracket");
  });

  it("requires every kanji to be read when asked (N5)", () => {
    expect(checkFurigana("私は学生[がくせい]です。", true)[0]?.code).toBe("unannotated-kanji");
    expect(checkFurigana("私は学生[がくせい]です。", false)).toEqual([]);
  });
});

describe("toLangHtml (mixed UI text)", () => {
  it("marks Japanese runs with lang=ja and ruby, leaving English alone", () => {
    expect(toLangHtml("Choose the particle that makes 私[わたし] the topic.")).toBe(
      'Choose the particle that makes <span lang="ja"><ruby>私<rt>わたし</rt></ruby></span> the topic.',
    );
  });

  it("announces a cloze blank instead of reading out underscores", () => {
    const html = toLangHtml("パン＿＿食[た]べます。");
    expect(html).toContain('<span class="cloze-blank" aria-hidden="true">＿＿</span><span class="sr-only">blank</span>');
    expect(html.startsWith('<span lang="ja">')).toBe(true);
  });

  it("escapes HTML in both languages", () => {
    expect(toLangHtml("<b>x</b> & 〈は〉")).not.toContain("<b>");
    expect(toLangHtml("a < b")).toBe("a &lt; b");
  });
});

describe("highlightRubyHtml", () => {
  const html = toRubyHtml("私[わたし]は学生[がくせい]です。");

  it("marks the target span across ruby words without breaking markup", () => {
    expect(highlightRubyHtml(html, "私は")).toBe("<mark><ruby>私<rt>わたし</rt></ruby>は</mark><ruby>学生<rt>がくせい</rt></ruby>です。");
    expect(highlightRubyHtml(html, "です")).toBe("<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby><mark>です</mark>。");
  });

  it("widens a boundary inside a ruby word to the whole word", () => {
    expect(highlightRubyHtml(html, "生です")).toBe("<ruby>私<rt>わたし</rt></ruby>は<mark><ruby>学生<rt>がくせい</rt></ruby>です</mark>。");
    expect(highlightRubyHtml(html, "は学")).toBe("<ruby>私<rt>わたし</rt></ruby><mark>は<ruby>学生<rt>がくせい</rt></ruby></mark>です。");
  });

  it("leaves the sentence alone when there is no target or it is not found", () => {
    expect(highlightRubyHtml(html, null)).toBe(html);
    expect(highlightRubyHtml(html, "ません")).toBe(html);
  });
});

