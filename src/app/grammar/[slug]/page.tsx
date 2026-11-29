import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getGrammarPoint } from "@/lib/grammar/queries";
import { highlightRubyHtml } from "@/lib/grammar/furigana";
import { SetupNotice } from "@/components/common/SetupNotice";
import { AskTutorButton } from "@/components/common/AskTutorButton";
import { Badge, JlptBadge } from "@/components/ui/Badge";
import { WordAudioButton } from "@/components/vocabulary/WordAudioButton";
import { GrammarBanner } from "@/components/grammar/GrammarBanner";
import { GrammarComparison, GrammarLinks } from "@/components/grammar/GrammarComparison";
import { JpText } from "@/components/grammar/JpText";
import { PointLearningPanel } from "@/components/grammar/PointLearningPanel";
import { PointStateBadge } from "@/components/grammar/GrammarProgress";

interface Params {
  params: Promise<{ slug: string }>;
}

async function load(slug: string) {
  return safeQuery(async () => getGrammarPoint(await getCurrentFirebaseUid(), slug), null);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await load(decodeURIComponent(routeParams.slug));
  return { title: data?.kind === "found" ? data.page.title : "Grammar" };
}

/**
 * Grammar point page, in the spec's exact instructional order (§3):
 * 1 pattern + meaning · 2 formation · 3 meaning and use · 4 examples ·
 * 5 contrast/prerequisite cards · 6 check · 7 add to review / state / tutor ·
 * 8 next steps and source/revision.
 */
export default async function GrammarPointPage({ params }: Params) {
  
  const routeParams = await params;
  const slug = decodeURIComponent(routeParams.slug);
  const { data, ok } = await load(slug);
  if (!ok) return <SetupNotice />;
  if (!data || data.kind === "missing") notFound();
  if (data.kind === "redirect") redirect(`/grammar/${encodeURIComponent(data.slug)}`);
  const g = data.page;
  const v = g.visibility;
  const nextHref = g.place?.next
    ? { href: `/grammar/${encodeURIComponent(g.place.next.slug)}`, label: `Next: ${g.place.next.title}` }
    : g.place
      ? { href: `/grammar/tracks/${encodeURIComponent(g.place.track)}`, label: "Back to the track" }
      : null;

  return (
    <article className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-5">
        <Link
          href={g.place ? `/grammar/tracks/${encodeURIComponent(g.place.track)}` : g.jlpt ? `/grammar?level=${g.jlpt}` : "/grammar"}
          className="inline-flex min-h-11 items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} aria-hidden="true" /> {g.place ? g.place.trackTitle : g.jlpt ? `${g.jlpt} grammar` : "Grammar"}
        </Link>
      </nav>

      {/* 1. Pattern and one-sentence meaning */}
      <header className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <JlptBadge level={g.jlpt} />
          {g.category ? <Badge>{g.category.label}</Badge> : null}
          {g.registerLabel ? <Badge tone="secondary">{g.registerLabel}</Badge> : null}
          {v.learnable ? <PointStateBadge state={g.progress.state} complete={g.progress.complete} /> : null}
        </div>
        <h1 lang="ja" className="jp-display text-[length:var(--text-3xl)] font-semibold leading-tight">
          {g.title}
        </h1>
        <p className="mt-3 text-[length:var(--text-lg)] leading-relaxed text-foreground">{g.summary}</p>
      </header>

      <GrammarBanner banner={v.banner} preview={g.preview} className="mb-6" />

      <div className="grid gap-6">
        {/* 2. Formation / connection rules, with linked forms */}
        <section aria-labelledby="formation-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
          <h2 id="formation-heading" className="eyebrow mb-2">
            How to form it
          </h2>
          <JpText as="p" text={g.structure} className="rounded-lg bg-surface-1 px-4 py-3 text-[length:var(--text-md)] leading-relaxed" />
          {g.prerequisites.length ? (
            <p className="mt-3 text-[length:var(--text-sm)] text-muted-foreground">
              Builds on:{" "}
              {g.prerequisites.map((p, i) => (
                <span key={p.slug}>
                  {i ? ", " : ""}
                  <Link href={`/grammar/${encodeURIComponent(p.slug)}`} className="font-semibold text-link underline-offset-4 hover:underline">
                    <span lang="ja">{p.title}</span>
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
        </section>

        {/* 3. Meaning and use, register and restrictions */}
        {g.explanation ? (
          <section aria-labelledby="use-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
            <h2 id="use-heading" className="eyebrow mb-2">
              Meaning and use
            </h2>
            <JpText as="p" text={g.explanation} className="max-w-prose text-[length:var(--text-base)] leading-relaxed" />
            {g.registerLabel ? (
              <p className="mt-4 text-[length:var(--text-sm)]">
                <span className="font-semibold">Register: </span>
                {g.registerLabel}
              </p>
            ) : null}
            {g.restrictions.length ? (
              <div className="mt-4">
                <h3 className="mb-1.5 text-[length:var(--text-sm)] font-semibold">Limits to remember</h3>
                <ul className="grid list-disc gap-1 pl-5 text-[length:var(--text-sm)] leading-relaxed">
                  {g.restrictions.map((r) => (
                    <JpText key={r} as="li" text={r} />
                  ))}
                </ul>
              </div>
            ) : null}
            {g.usageNotes ? (
              <div className="mt-4 flex gap-3 rounded-lg border border-border bg-accent-soft px-4 py-3">
                <Lightbulb size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p className="text-[length:var(--text-sm)] leading-relaxed">
                  <span className="font-semibold">Usage: </span>
                  <JpText text={g.usageNotes} />
                </p>
              </div>
            ) : null}
            {g.commonMistakes ? (
              <div className="mt-3 flex gap-3 rounded-lg border border-border bg-warning-soft px-4 py-3">
                <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p className="text-[length:var(--text-sm)] leading-relaxed">
                  <span className="font-semibold">Common mistake: </span>
                  <JpText text={g.commonMistakes} />
                </p>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* 4. Examples with furigana, optional audio, translation reveal */}
        {g.examples.length ? (
          <section aria-labelledby="examples-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
            <h2 id="examples-heading" className="eyebrow mb-3">
              Examples
            </h2>
            <ol className="grid gap-4">
              {g.examples.map((ex, i) => (
                <li key={`${ex.japanese}-${i}`} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p
                      lang="ja"
                      className="jp grammar-example text-[length:var(--text-lg)] leading-loose"
                      dangerouslySetInnerHTML={{ __html: highlightRubyHtml(ex.furigana ?? ex.japanese, ex.highlight) }}
                    />
                    <WordAudioButton text={ex.japanese} className="min-h-11 px-3" />
                  </div>
                  <details className="mt-1">
                    <summary className="inline-flex min-h-11 cursor-pointer items-center text-[length:var(--text-sm)] font-semibold text-link">
                      Show translation
                    </summary>
                    <p className="text-[length:var(--text-sm)] leading-relaxed text-foreground">{ex.english}</p>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* 5. Contrast and prerequisite cards */}
        <GrammarComparison point={{ title: g.title, summary: g.summary }} contrasts={g.contrasts} />
        {g.prerequisites.length || g.leadsTo.length ? (
          <section aria-labelledby="path-heading" className="grid gap-4 rounded-lg border border-border bg-card p-5 sm:grid-cols-2 sm:p-6">
            <h2 id="path-heading" className="sr-only">
              Where this fits
            </h2>
            <GrammarLinks title="Learn first" items={g.prerequisites} empty="Nothing — this is a starting point." />
            <GrammarLinks title="Builds on this" items={g.leadsTo} empty="Nothing yet at this level." />
          </section>
        ) : null}

        {/* 6–7. Check for understanding, then add to review / state / tutor */}
        {v.learnable ? (
          <PointLearningPanel
            slug={g.slug}
            items={g.practice}
            initial={g.progress}
            next={nextHref}
            tutor={<AskTutorButton itemType="GRAMMAR" itemRef={g.slug} label={g.title} className="min-h-11" />}
          />
        ) : (
          <section aria-labelledby="check-heading" className="rounded-lg border border-border bg-surface-1 p-5">
            <h2 id="check-heading" className="font-display text-[length:var(--text-lg)] font-semibold">
              Practice
            </h2>
            <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
              {v.banner === "legacy"
                ? "Reference only — practice and review arrive with this level's tracks."
                : "Practice and review open once an editor signs this point off."}
            </p>
            <div className="mt-3">
              <AskTutorButton itemType="GRAMMAR" itemRef={g.slug} label={g.title} className="min-h-11" />
            </div>
          </section>
        )}

        {/* 8. Next steps, related points, source and revision */}
        <section aria-labelledby="next-heading" className="grid gap-4 rounded-lg border border-border bg-card p-5 sm:p-6">
          <h2 id="next-heading" className="font-display text-[length:var(--text-lg)] font-semibold">
            Next steps
          </h2>
          {g.place ? (
            <p className="text-[length:var(--text-sm)]">
              Taught in{" "}
              <Link href={`/grammar/tracks/${encodeURIComponent(g.place.track)}`} className="font-semibold text-link underline-offset-4 hover:underline">
                {g.place.trackTitle}
              </Link>{" "}
              · {g.place.lessonTitle}
            </p>
          ) : null}
          {nextHref ? (
            <Link
              href={nextHref.href}
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              {nextHref.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
          {g.similar.length ? <GrammarLinks title="Similar points" items={g.similar} /> : null}
          <dl className="grid gap-1 border-t border-border pt-3 text-[length:var(--text-xs)] text-muted-foreground sm:grid-cols-[auto_1fr] sm:gap-x-4">
            <dt className="font-semibold text-foreground">Classification</dt>
            <dd>
              {g.jlpt ? `${g.jlpt} in the H-Bridge syllabus — an editorial classification, not an official JLPT list.` : "Unclassified."}
            </dd>
            <dt className="font-semibold text-foreground">Source</dt>
            <dd>{g.provenance.source ?? "Imported reference record."}</dd>
            <dt className="font-semibold text-foreground">Revision</dt>
            <dd>
              Version {g.provenance.version}
              {g.provenance.revisedAt ? ` · revised ${g.provenance.revisedAt.slice(0, 10)}` : ""}
            </dd>
            <dt className="font-semibold text-foreground">Editorial review</dt>
            <dd>
              {g.provenance.reviewedBy && g.provenance.reviewedAt
                ? `Approved by ${g.provenance.reviewedBy} on ${g.provenance.reviewedAt.slice(0, 10)}`
                : "Not yet reviewed"}
            </dd>
          </dl>
        </section>
      </div>
    </article>
  );
}
