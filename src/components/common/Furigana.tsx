import { rubyHtml } from "@/lib/japanese/ruby-html";
import { cn } from "@/lib/cn";

export function Furigana({
  html,
  plain,
  className,
}: {
  html?: string | null;
  plain: string;
  className?: string;
}) {
  // lang="ja" makes screen readers switch to a Japanese voice — essential in a
  // bilingual UI, where the default (English) voice mangles kana and kanji.
  if (html) {
    return (
      <span lang="ja" className={cn("jp", className)} dangerouslySetInnerHTML={{ __html: rubyHtml(html) }} />
    );
  }
  return (
    <span lang="ja" className={cn("jp", className)}>
      {plain}
    </span>
  );
}
