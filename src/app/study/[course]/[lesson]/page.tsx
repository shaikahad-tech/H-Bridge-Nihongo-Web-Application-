import { rubyHtml } from "@/lib/japanese/ruby-html";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Target } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getLesson, type ResolvedBlock } from "@/lib/content/curriculum";
import { SetupNotice } from "@/components/common/SetupNotice";
import { Furigana } from "@/components/common/Furigana";
import { AskTutorButton } from "@/components/common/AskTutorButton";
import { LessonQuiz } from "@/components/study/LessonQuiz";
import { JlptBadge } from "@/components/ui/Badge";

interface Params {
  params: Promise<{ course: string; lesson: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await safeQuery(() => getLesson(routeParams.course, routeParams.lesson), null);
  return { title: data?.title ?? "Lesson" };
}

const CALLOUT_TONE: Record<string, string> = {
  indigo: "border-accent/35 bg-accent-soft/40",
  gold: "border-border/35 bg-[color-mix(in_srgb,var(--color-tertiary)_10%,transparent)]",
  vermilion: "border-accent/35 bg-[color-mix(in_srgb,var(--color-secondary)_10%,transparent)]",
  matcha: "border-border/35 bg-[color-mix(in_srgb,var(--color-quaternary)_10%,transparent)]",
};

function SentenceSet({ paragraphs, label }: { paragraphs: { html: string; english: string }[]; label: string | null }) {
  return (
    <div className="surface p-5">
      {label ? <p className="mb-2 text-[length:var(--text-sm)] font-semibold">{label}</p> : null}
      <div className="space-y-4">
        {paragraphs.map((p, i) => (
          <div key={i}>
            {/* Ruby HTML from the old build scripts, reduced to <ruby>/<rt>/<rp> (safeRubyHtml). */}
            <p lang="ja" className="jp text-[length:var(--text-lg)] leading-loose" dangerouslySetInnerHTML={{ __html: rubyHtml(p.html) }} />
            {p.english ? (
              <details className="mt-1">
                <summary className="inline-flex min-h-11 cursor-pointer items-center text-[length:var(--text-sm)] font-semibold text-muted-foreground">Translation</summary>
                <p className="text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{p.english}</p>
              </details>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function Block({ block, seed }: { block: ResolvedBlock; seed: string }) {
  switch (block.kind) {
    case "prose":
      return (
        <p className="max-w-prose text-[length:var(--text-base)] leading-relaxed text-foreground">
          {block.text}
        </p>
      );

    case "callout":
      return (
        <div
          className={`rounded-lg border px-4 py-3.5 ${CALLOUT_TONE[block.tone] ?? CALLOUT_TONE.indigo}`}
        >
          <div className="mb-1 text-[length:var(--text-sm)] font-semibold">{block.title}</div>
          <p className="max-w-prose text-[length:var(--text-sm)] leading-relaxed text-foreground">
            {block.text}
          </p>
        </div>
      );

    case "kana-table":
      return (
        <div className="surface p-4">
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 md:grid-cols-10">
            {block.rows.map((k) => (
              <div
                key={k.literal + k.romaji}
                className="flex flex-col items-center rounded-lg border border-border bg-background py-2"
              >
                <span className="jp-serif text-[length:var(--text-xl)] leading-none">
                  {k.literal}
                </span>
                <span className="mt-1 text-[length:var(--text-2xs)] text-muted-foreground">
                  {k.romaji}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "kanji-card":
      return (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((k) => (
            <Link
              key={k.literal}
              href={`/kanji/${encodeURIComponent(k.literal)}`}
              className="group flex gap-3 rounded-lg border border-border bg-background p-3 hover:border-border hover:shadow-sm"
            >
              <span className="jp-serif text-[length:var(--text-3xl)] leading-none">
                {k.literal}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="truncate text-[length:var(--text-sm)] font-semibold">
                    {k.meanings[0]}
                  </span>
                  <JlptBadge level={k.jlpt} />
                </span>
                <span className="mt-0.5 block truncate text-[length:var(--text-2xs)] text-muted-foreground">
                  {[k.on, k.kun].filter(Boolean).join("· ") || `${k.strokeCount} strokes`}
                </span>
              </span>
            </Link>
          ))}
        </div>
      );

    case "vocab-list":
      return (
        <div className="surface divide-y divide-border">
          {block.items.map((v) => (
            <div key={v.word} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-2.5">
              <span className="jp-serif text-[length:var(--text-lg)]">{v.word}</span>
              <span className="jp text-[length:var(--text-sm)] text-muted-foreground">
                {v.reading}
              </span>
              <span className="text-[length:var(--text-sm)] text-foreground">
                {v.meanings.slice(0, 3).join(", ")}
              </span>
            </div>
          ))}
        </div>
      );

    case "grammar-point":
      if (!block.point) return null;
      return (
        <div className="surface p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="jp text-[length:var(--text-lg)] font-semibold">{block.point.title}</h3>
            <JlptBadge level={block.point.jlpt} />
          </div>
          <div className="mb-3 inline-block rounded-lg bg-muted px-3 py-1.5 font-mono text-[length:var(--text-sm)]">
            {block.point.structure}
          </div>
          <p className="max-w-prose text-[length:var(--text-base)] leading-relaxed text-foreground">
            {block.point.explanation}
          </p>
          <div className="mt-4">
            <AskTutorButton
              itemType="GRAMMAR"
              itemRef={block.point.slug}
              label={block.point.title}
            />
          </div>
        </div>
      );

    case "example":
      return (
        <div className="space-y-2">
          {block.items.map((s) => (
            <div
              key={s.japanese}
              className="rounded-lg border border-border bg-background px-4 py-3"
            >
              <Furigana
                html={s.furigana}
                plain={s.japanese}
                className="text-[length:var(--text-lg)]"
              />
              <p className="mt-1.5 text-[length:var(--text-sm)] text-muted-foreground">
                {s.english}
              </p>
            </div>
          ))}
        </div>
      );

    case "browse":
      return (
        <Link
          href={block.href}
          className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-5 py-4 hover:border-accent hover:shadow-sm"
        >
          <span>
            <span className="block text-[length:var(--text-base)] font-semibold">
              {block.label}
            </span>
            {block.sublabel ? (
              <span className="mt-0.5 block text-[length:var(--text-sm)] text-muted-foreground">
                {block.sublabel}
              </span>
            ) : null}
          </span>
          <ArrowRight
            size={18}
            className="shrink-0 text-muted-foreground group-hover:text-accent"
          />
        </Link>
      );

    case "quiz":
      return <LessonQuiz questions={block.questions} seed={seed} />;

    case "passage":
      return (
        <div className="space-y-3">
          {block.titleJa ? (
            <h2 lang="ja" className="jp text-[length:var(--text-lg)] font-semibold">
              {block.titleJa}
            </h2>
          ) : null}
          <SentenceSet paragraphs={block.paragraphs} label={block.labelA} />
          {block.paragraphsB.length ? <SentenceSet paragraphs={block.paragraphsB} label={block.labelB} /> : null}
        </div>
      );

    case "vocab-key":
      return block.words.length ? (
        <div className="surface p-5">
          <h2 className="eyebrow mb-3">Words</h2>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {block.words.map((w) => (
              <div key={w.word} className="flex flex-wrap items-baseline gap-x-2">
                <dt lang="ja" className="jp text-[length:var(--text-base)] font-semibold">
                  {w.word} <span className="font-normal text-muted-foreground">{w.reading}</span>
                </dt>
                <dd className="text-[length:var(--text-sm)]">{w.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null;

    default:
      return null;
  }
}

export default async function LessonPage({ params }: Params) {
  const routeParams = await params;
  const { data, ok } = await safeQuery(() => getLesson(routeParams.course, routeParams.lesson), null);
  if (!ok) return <SetupNotice />;
  if (!data) notFound();

  return (
    <article>
      <Link
        href="/study"
        className="mb-4 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={15} /> {data.courseTitle}
      </Link>

      <header className="mb-7">
        <div className="jp eyebrow mb-1">{data.unitTitle}</div>
        <h1 className="text-[length:var(--text-2xl)] font-semibold tracking-tight">{data.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-[length:var(--text-sm)] text-muted-foreground">
          {data.objective ? (
            <span className="inline-flex items-center gap-1.5">
              <Target size={14} /> {data.objective}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> {data.estMinutes} min
          </span>
        </div>
      </header>

      <div className="space-y-6">
        {data.blocks.map((b, i) => (
          <Block key={i} block={b} seed={`${data.courseSlug}/${data.slug}`} />
        ))}
      </div>

      <nav className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5">
        {data.prev ? (
          <Link
            href={`/study/${data.courseSlug}/${data.prev.slug}`}
            className="inline-flex min-w-0 items-center gap-2 text-[length:var(--text-sm)] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={15} className="shrink-0" />
            <span className="truncate">{data.prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {data.next ? (
          <Link
            href={`/study/${data.courseSlug}/${data.next.slug}`}
            className="inline-flex min-w-0 items-center gap-2 rounded-full border border-border bg-accent shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] hover:shadow-md"
          >
            <span className="truncate">{data.next.title}</span>
            <ArrowRight size={15} className="shrink-0" />
          </Link>
        ) : (
          <Link
            href="/review"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-accent shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] hover:shadow-md"
          >
            Review what you learned <ArrowRight size={15} />
          </Link>
        )}
      </nav>
    </article>
  );
}
