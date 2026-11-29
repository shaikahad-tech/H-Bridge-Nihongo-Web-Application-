/**
 * The instruction line printed above each part of the test, per level and
 * format (Exam mode). Written in the register the test uses: spaced kana
 * for N5/N4, なさい-form from N3 up.
 */
import type { JlptLevel } from "@/lib/types";
import type { ReadingFormat } from "./standards";

export function examInstruction(level: JlptLevel, format: ReadingFormat): string {
  const beginner = level === "N5" || level === "N4";
  if (beginner)
    return format === "info"
      ? "つぎの　ページを　見[み]て、しつもんに　こたえて　ください。こたえは、１・２・３・４から　いちばん　いい　ものを　一[ひと]つ　えらんで　ください。"
      : "つぎの　ぶんしょうを　よんで、しつもんに　こたえて　ください。こたえは、１・２・３・４から　いちばん　いい　ものを　一[ひと]つ　えらんで　ください。";
  if (level === "N3")
    return format === "info"
      ? "次[つぎ]の資料[しりょう]を見[み]て、質問[しつもん]に答[こた]えなさい。答[こた]えは、１・２・３・４から最[もっと]もよいものを一[ひと]つえらびなさい。"
      : "次[つぎ]の文章[ぶんしょう]を読[よ]んで、質問[しつもん]に答[こた]えなさい。答[こた]えは、１・２・３・４から最[もっと]もよいものを一[ひと]つえらびなさい。";
  if (format === "integrated")
    return "次[つぎ]のＡとＢの文章[ぶんしょう]を読[よ]んで、後[あと]の問[と]いに対[たい]する答[こた]えとして最[もっと]もよいものを、１・２・３・４から一[ひと]つ選[えら]びなさい。";
  if (format === "info")
    return "次[つぎ]の資料[しりょう]を読[よ]んで、後[あと]の問[と]いに対[たい]する答[こた]えとして最[もっと]もよいものを、１・２・３・４から一[ひと]つ選[えら]びなさい。";
  return "次[つぎ]の文章[ぶんしょう]を読[よ]んで、後[あと]の問[と]いに対[たい]する答[こた]えとして最[もっと]もよいものを、１・２・３・４から一[ひと]つ選[えら]びなさい。";
}
