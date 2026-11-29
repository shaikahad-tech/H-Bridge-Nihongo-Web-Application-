import Link from "next/link";
import { READING_OBJECTIVES, READING_STRATEGIES } from "@/lib/reading/curriculum";
import { FORMAT_INFO, formatsFor } from "@/lib/reading/standards";
import type { ReadingDashboardData } from "@/lib/reading/types";

export function ReadingStudyPath({ data }: { data: ReadingDashboardData }) {
  return (
    <section aria-labelledby="reading-path" className="mb-8 space-y-4">
      <div>
        <h2 id="reading-path" className="font-display text-[length:var(--text-xl)] font-semibold">Your {data.level} reading path</h2>
        <p className="mt-1 text-muted-foreground">{READING_OBJECTIVES[data.level]}</p>
      </div>
      <ol className="grid gap-3 md:grid-cols-3">
        {[
          ["1. Learn with support", "Use Study mode. Read once for the message, then check unfamiliar words and explain your answer with evidence."],
          ["2. Read independently", "Use Exam mode to hide translations and most reading aids. Review why each wrong option fails, then revisit missed passages."],
          ["3. Check transfer", "Try an unseen passage under the suggested time budget. Use mixed mock sections when reviewed content is available; repeated texts measure practice, not unseen performance."],
        ].map(([title, body]) => <li key={title} className="rounded-lg border border-border bg-card p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{body}</p></li>)}
      </ol>
      <Link className="inline-flex min-h-11 items-center font-semibold text-link" href={`/reading?level=${data.level}&collection=practice#library`}>Start independent practice →</Link>
      <div className="grid gap-3 md:grid-cols-2">
        {formatsFor(data.level).map((format) => {
          const strategy = READING_STRATEGIES[format];
          const progress = data.progress.find((p) => p.format === format);
          return <details key={format} className="rounded-lg border border-border p-4">
            <summary className="cursor-pointer font-semibold">{FORMAT_INFO[format].en} <span className="font-normal text-muted-foreground">· {progress?.done ?? 0}/{progress?.available ?? 0} read</span></summary>
            <p className="mt-3 font-medium">{strategy.goal}</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">{strategy.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <p className="mt-3 text-sm text-muted-foreground">Watch for: {strategy.trap}</p>
            <Link className="mt-2 inline-flex min-h-11 items-center font-semibold text-link" href={`/reading?level=${data.level}&format=${format}#library`}>Practise this format →</Link>
          </details>;
        })}
      </div>
      <p className="text-sm text-muted-foreground">Reading completion is not a JLPT pass prediction. Build vocabulary, grammar and listening alongside reading. Timing here is a practice estimate: the JLPT shares reading time with language knowledge.</p>
    </section>
  );
}
