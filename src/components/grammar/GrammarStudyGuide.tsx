import { guideUnits, type STUDY_GUIDE } from "@/lib/grammar/study-guide";

import { GuidePractice } from "./GuidePractice";

export function GrammarStudyGuide({ level }: { level: keyof typeof STUDY_GUIDE }) {
  return <section aria-labelledby="guide-title" className="space-y-4">
    <h2 id="guide-title" className="text-xl">{level} grammar study guide</h2>
    <p className="text-muted-foreground">Work through the units in order. Read the examples, then try the question before revealing its explanation. The practice check below gives feedback on form, sentence order and grammar in context.</p>
    {guideUnits(level).map(({ title, points, prompt, feedback }, index) => <details key={title} className="rounded-lg border border-border bg-card p-4">
      <summary className="cursor-pointer font-semibold">{index + 1}. {title} · {points.length} patterns</summary>
      {points.map(p => <article key={p.slug} className="mt-5 space-y-2 border-t border-border pt-4">
        <h3>{p.title}</h3><p>{p.summary}</p><p className="rounded-md bg-surface-1 p-2">{p.structure}</p><p>{p.explanation}</p>
        {p.examples?.map(e => <div key={e.japanese} className="border-l-2 border-border pl-3"><p lang="ja">{e.japanese}</p><p className="text-sm text-muted-foreground">{e.english}</p></div>)}
        {p.usageNotes && <p>{p.usageNotes}</p>}{p.commonMistakes && <p><strong>Common mistake</strong> · {p.commonMistakes}</p>}
      </article>)}
      <div className="mt-5 rounded-lg bg-surface-1 p-4"><h3>Check your understanding</h3><p className="my-2">{prompt}</p><details><summary className="cursor-pointer">Show explanation</summary><p className="mt-2">{feedback}</p></details></div>
    </details>)}
    <GuidePractice key={level} level={level} />
  </section>;
}
