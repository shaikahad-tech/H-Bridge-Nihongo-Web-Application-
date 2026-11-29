import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle, Lightbulb } from "lucide-react";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreVocabularyDetail } from "@/lib/firebase/vocabulary-catalog";
import { getReviewCard } from "@/lib/firebase/review-store";
import { SetupNotice } from "@/components/common/SetupNotice";
import { Furigana } from "@/components/common/Furigana";
import { AskTutorButton } from "@/components/common/AskTutorButton";
import { JlptBadge } from "@/components/ui/Badge";
import { POS_LABELS } from "@/lib/labels";
import { usefulVocabularyForms } from "@/lib/japanese/conjugate";
import { WordAudioButton } from "@/components/vocabulary/WordAudioButton";
import { VocabularyReviewButton } from "@/components/vocabulary/VocabularyReviewButton";
import { VocabularyRecallCheck } from "@/components/vocabulary/VocabularyRecallCheck";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await safeQuery(() => getFirestoreVocabularyDetail(Number(routeParams.id)), null);
  return { title: data ? `${data.word} · Vocabulary` : "Vocabulary" };
}

export default async function VocabDetailPage({ params }: { params: Promise<{ id: string }> }) {
  
  const routeParams = await params;
  const id = Number(routeParams.id);
  const { data, ok } = await safeQuery(async () => {
    const item = await getFirestoreVocabularyDetail(id);
    if (!item) return null;
    const uid = await getCurrentFirebaseUid();
    const review = uid ? await getReviewCard(uid, `vocabulary:${id}`) : null;
    return { ...item, mastery: review?.mastery, review: review ? {
      id: review.id, status: review.status, dueAt: review.dueAt.toISOString(), suspended: review.suspended,
    } : null };
  }, null);
  if (!ok) return <SetupNotice />;
  if (!data) notFound();
  const forms = usefulVocabularyForms(data.word, data.pos);
  const savedForReview = Boolean(data.review && !data.review.suspended);
  const masteryPercent = data.mastery === undefined ? null : Math.round(data.mastery * 100);

  return (
    <article className="mx-auto max-w-2xl">
      <Link
        href={data.jlpt ? `/vocabulary?level=${data.jlpt}` : "/vocabulary"}
        className="mb-5 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={15} /> {data.jlpt ? `${data.jlpt} Vocabulary` : "Vocabulary"}
      </Link>

      {/* Headword */}
      <div className="sticker p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 lang="ja" className="jp-serif text-[length:var(--text-display)] leading-none">
              {data.word}
            </h1>
            <p
              lang="ja"
              className="jp mt-3 text-[length:var(--text-lg)] font-semibold text-muted-foreground"
            >
              {data.reading}
              {data.altReadings.length ? (
                <span className="ml-2 text-[length:var(--text-sm)] font-semibold">
                  · also {data.altReadings.join("、")}
                </span>
              ) : null}
            </p>
          </div>
          <JlptBadge level={data.jlpt} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {data.pos.map((p) => (
            <span
              key={p}
              className="rounded-full border border-border bg-surface-1 px-3 py-0.5 text-[length:var(--text-2xs)] font-semibold uppercase"
            >
              {POS_LABELS[p] ?? p.toLowerCase()}
            </span>
          ))}
          {data.frequency ? (
            <span className="rounded-full border border-border bg-card px-3 py-0.5 text-[length:var(--text-2xs)] font-semibold">
              freq #{data.frequency.toLocaleString()}
            </span>
          ) : null}
          {data.pitchAccent !== null ? (
            <span className="rounded-full border border-border bg-card px-3 py-0.5 text-[length:var(--text-2xs)] font-semibold">
              {data.pitchAccent === 0 ? "pitch: no drop" : `pitch drop after mora ${data.pitchAccent}`}
            </span>
          ) : null}
        </div>
        {data.pitchAccent !== null ? (
          <p className="mt-2 text-[length:var(--text-2xs)] text-muted-foreground">
            Pitch accent provided by Uros O. through his free Kanjium database (CC BY-SA 4.0).
          </p>
        ) : null}

        <ul className="mt-5 space-y-1.5">
          {data.meanings.map((m, i) => (
            <li key={i} className="flex gap-2 text-[length:var(--text-md)]">
              <span className="font-display font-semibold text-muted-foreground">{i + 1}.</span>
              {m}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <WordAudioButton text={data.word} audioUrl={data.audioUrl} />
          <VocabularyReviewButton vocabularyId={data.id} saved={savedForReview} />
          <AskTutorButton itemType="VOCABULARY" itemRef={String(data.id)} label={data.word} />
        </div>

        {masteryPercent !== null ? (
          <p className="mt-4 text-[length:var(--text-sm)] text-muted-foreground">
            {masteryPercent >= 80
              ? `Mastered · ${masteryPercent}% retention strength`
              : savedForReview
                ? `In your review queue · ${masteryPercent}% retention strength`
                : `${masteryPercent}% retention strength`}
          </p>
        ) : null}
      </div>

      <VocabularyRecallCheck
        word={data.word}
        reading={data.reading}
        meaning={data.meanings[0] ?? "—"}
        audioUrl={data.audioUrl}
      />

      {data.usageNotes ? (
        <section className="mt-6 flex gap-3 rounded-lg border border-accent/30 bg-accent-soft/40 px-4 py-3">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <h2 className="mb-0.5 text-[length:var(--text-sm)] font-semibold">How to use it</h2>
            <p className="text-[length:var(--text-sm)] leading-relaxed">{data.usageNotes}</p>
          </div>
        </section>
      ) : null}

      {forms.length ? (
        <section className="mt-6">
          <h2 className="eyebrow mb-3">Useful forms</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {forms.map((form) => (
              <div key={form.label} className="rounded-lg border border-border bg-card px-3.5 py-3">
                <span className="block text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide text-muted-foreground">
                  {form.label}
                </span>
                <span lang="ja" className="jp mt-1 block text-[length:var(--text-lg)] font-semibold">
                  {form.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Provenance / classification honesty (steps 5, 9, 30) */}
      {data.jlptConflict ||
      data.needsReview ||
      (data.jlptSources && Object.keys(data.jlptSources).length) ? (
        <div className="mt-5 rounded-lg border border-border bg-muted p-4 text-[length:var(--text-sm)]">
          <div className="mb-1 flex items-center gap-1.5 font-display font-semibold">
            {data.jlptConflict ? (
              <AlertTriangle size={15} className="text-muted-foreground" />
            ) : null}
            Classification
          </div>
          {data.jlptSources && Object.keys(data.jlptSources).length ? (
            <p className="text-muted-foreground">
              Level by source:{" "}
              {Object.entries(data.jlptSources).map(([s, l], i) => (
                <span key={s}>
                  {i ? "· " : ""}
                  <span className="font-semibold text-foreground">{s}</span> → {l}
                </span>
              ))}
              {data.jlptConflict ? " — sources disagree; the easier level is shown above." : ""}
            </p>
          ) : null}
          <p className="mt-1 text-[length:var(--text-2xs)] text-muted-foreground">
            Source{data.source.length > 1 ? "s" : ""}: {data.source.join(", ") || "—"}.
            {data.needsReview ? " Flagged for manual review (not in JMdict)." : ""} No official JLPT
            list exists; levels are community-sourced.
          </p>
        </div>
      ) : null}

      {/* Kanji breakdown */}
      {data.kanji.length ? (
        <section className="mt-6">
          <h2 className="eyebrow mb-3">Kanji</h2>
          <div className="flex flex-wrap gap-3">
            {data.kanji.map((k) => (
              <Link
                key={k.literal}
                href={`/kanji/${encodeURIComponent(k.literal)}`}
                className=" flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm"
              >
                <span lang="ja" className="jp-serif text-[length:var(--text-2xl)] leading-none">
                  {k.literal}
                </span>
                <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                  {k.meanings.slice(0, 2).join(", ")}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {data.collocations.length ? (
        <section className="mt-6">
          <h2 className="eyebrow mb-3">Common pairings</h2>
          <div className="flex flex-wrap gap-2">
            {data.collocations.map((word) => (
              <Link
                key={`${word.id}-${word.note ?? ""}`}
                href={`/vocabulary/${word.id}`}
                className="rounded-lg border border-border bg-card px-3 py-2 hover:bg-surface-1"
              >
                <span lang="ja" className="jp block text-[length:var(--text-base)] font-semibold">
                  {word.word}
                </span>
                <span className="block text-[length:var(--text-2xs)] text-muted-foreground">
                  {word.reading} · {word.meanings[0]}
                </span>
                {word.note ? (
                  <span className="mt-1 block text-[length:var(--text-2xs)] text-muted-foreground">{word.note}</span>
                ) : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {data.tags.length ? (
        <section className="mt-6">
          <h2 className="eyebrow mb-3">Themes</h2>
          <div className="flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <span
                key={`${tag.kind}:${tag.label}`}
                className="rounded-full border border-border bg-surface-1 px-3 py-1 text-[length:var(--text-xs)] font-semibold"
              >
                {tag.label}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {/* Example sentences */}
      <section className="mt-6">
        <h2 className="eyebrow mb-3">In context</h2>
        {data.sentences.length ? (
          <div className="space-y-2">
            {data.sentences.map((s, i) => (
              <div key={i} className="rounded-lg border border-border bg-card px-4 py-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <Furigana
                    html={s.furigana}
                    plain={s.japanese}
                    className="text-[length:var(--text-lg)]"
                  />
                  <WordAudioButton
                    text={s.japanese}
                    audioUrl={s.audioUrl}
                    label="Listen"
                    className="min-h-9 px-3"
                  />
                </div>
                <p className="mt-1.5 text-[length:var(--text-sm)] text-muted-foreground">
                  {s.english}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-surface-1 p-4">
            <p className="text-[length:var(--text-sm)] text-muted-foreground">
              No curated example is linked yet. Ask the tutor for a sentence tailored to a situation you know.
            </p>
            <AskTutorButton
              itemType="VOCABULARY"
              itemRef={String(data.id)}
              label={data.word}
              className="mt-3 bg-card"
            >
              Make an example
            </AskTutorButton>
          </div>
        )}
      </section>
    </article>
  );
}
