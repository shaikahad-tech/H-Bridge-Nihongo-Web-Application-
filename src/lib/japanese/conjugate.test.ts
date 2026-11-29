import { describe, expect, it } from "vitest";
import { usefulVocabularyForms } from "./conjugate";

describe("usefulVocabularyForms", () => {
  it("shows the core forms for an ichidan verb", () => {
    expect(usefulVocabularyForms("食べる", ["VERB_RU"])).toEqual([
      { label: "Polite", value: "食べます" },
      { label: "Negative", value: "食べない" },
      { label: "Past", value: "食べた" },
      { label: "て-form", value: "食べて" },
    ]);
  });

  it("handles godan forms and 行く's て-form exception", () => {
    expect(usefulVocabularyForms("持つ", ["VERB_U"])[3]).toEqual({ label: "て-form", value: "持って" });
    expect(usefulVocabularyForms("行く", ["VERB_U"])[2]).toEqual({ label: "Past", value: "行った" });
  });

  it("shows adjective forms and leaves nouns alone", () => {
    expect(usefulVocabularyForms("大きい", ["I_ADJECTIVE"])[1]).toEqual({ label: "Negative", value: "大きくない" });
    expect(usefulVocabularyForms("水", ["NOUN"])).toEqual([]);
  });

  it("conjugates いい from よい, including compounds", () => {
    expect(usefulVocabularyForms("いい", ["I_ADJECTIVE"]).slice(1)).toEqual([
      { label: "Negative", value: "よくない" },
      { label: "Past", value: "よかった" },
    ]);
    expect(usefulVocabularyForms("かっこいい", ["I_ADJECTIVE"])[2]).toEqual({ label: "Past", value: "かっこよかった" });
    expect(usefulVocabularyForms("良い", ["I_ADJECTIVE"])[1]).toEqual({ label: "Negative", value: "良くない" });
  });

  it("gives ある the negative ない", () => {
    expect(usefulVocabularyForms("ある", ["VERB_U"])).toEqual([
      { label: "Polite", value: "あります" },
      { label: "Negative", value: "ない" },
      { label: "Past", value: "あった" },
      { label: "て-form", value: "あって" },
    ]);
  });

  it("applies the いく exception to hiragana いく but not to other く verbs", () => {
    expect(usefulVocabularyForms("いく", ["VERB_U"]).slice(2)).toEqual([
      { label: "Past", value: "いった" },
      { label: "て-form", value: "いって" },
    ]);
    expect(usefulVocabularyForms("書く", ["VERB_U"])[3]).toEqual({ label: "て-form", value: "書いて" });
    expect(usefulVocabularyForms("歩く", ["VERB_U"])[2]).toEqual({ label: "Past", value: "歩いた" });
  });

  it("handles hiragana くる", () => {
    expect(usefulVocabularyForms("くる", ["VERB_IRREGULAR"])[1]).toEqual({ label: "Negative", value: "こない" });
  });
});
