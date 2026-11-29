import { toLangHtml } from "@/lib/grammar/furigana";
import { cn } from "@/lib/cn";

type Tag = "span" | "p" | "div" | "h2" | "h3" | "li" | "legend";

/**
 * Mixed English/Japanese text from the grammar content graph. Japanese runs
 * get `lang="ja"` and <ruby> furigana; a cloze blank is announced as "blank".
 * Input is escaped by toLangHtml, and only ever comes from our own content —
 * never route learner-typed text through here.
 */
export function JpText({
  text,
  as: As = "span",
  className,
  blankLabel,
}: {
  text: string;
  as?: Tag;
  className?: string;
  blankLabel?: string;
}) {
  return <As className={cn(className)} dangerouslySetInnerHTML={{ __html: toLangHtml(text, blankLabel) }} />;
}
