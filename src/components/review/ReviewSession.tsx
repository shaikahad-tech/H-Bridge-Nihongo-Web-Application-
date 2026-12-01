"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { AlertTriangle, Check, Home, RotateCcw } from "lucide-react";
import type { ReviewCard } from "@/lib/content/queries";
import { gradeReviewItem } from "@/lib/actions/review";
import type { Grade } from "@/lib/srs/engine";
import { cn } from "@/lib/cn";
import { springDefault, springMomentum, project } from "@/lib/motion";
import { WordAudioButton } from "@/components/vocabulary/WordAudioButton";
import { Furigana } from "@/components/common/Furigana";
import { JpText } from "@/components/grammar/JpText";
import { SpeakingCardBack } from "@/components/speaking/SpeakingCardBack";

const GRADES: { g: Grade; label: string; color: string; key: string }[] = [
  { g: 0, label: "Again", color: "var(--color-secondary)", key: "1" },
  { g: 1, label: "Hard", color: "var(--color-tertiary)", key: "2" },
  { g: 2, label: "Good", color: "var(--color-accent)", key: "3" },
  { g: 3, label: "Easy", color: "var(--color-quaternary)", key: "4" },
];

const TYPE_LABEL: Record<ReviewCard["itemType"], string> = {
  KANA: "Kana",
  KANJI: "Kanji",
  VOCABULARY: "Vocabulary",
  GRAMMAR: "Grammar",
  SPEAKING: "Speaking",
};

/** Past this projected landing distance, a release commits the grade. */
const COMMIT = 110;

export function ReviewSession({ cards }: { cards: ReviewCard[] }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  // Grades are saved in the background so the session keeps flowing — but a
  // failed save is never silently dropped: it is kept here, shown, and retried.
  const [saving, setSaving] = useState(0);
  const [unsaved, setUnsaved] = useState<{ id: string; g: Grade; key: string; prompt: string }[]>([]);
  const [retrying, setRetrying] = useState(false);

  // The card's live horizontal position — the single source the whole gesture
  // reads from, so rotation and tint stay glued 1:1 to the finger.
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 0, 260], [-8, 0, 8]);
  const goodTint = useTransform(x, [30, 170], [0, 1]);
  const againTint = useTransform(x, [-30, -170], [0, 1]);

  const card = cards[i];

  const persist = useCallback((c: ReviewCard, g: Grade) => {
    const key = crypto.randomUUID();
    setSaving((n) => n + 1);
    const failed = () => setUnsaved((u) => (u.some((x) => x.id === c.id) ? u : [...u, { id: c.id, g, key, prompt: c.prompt }]));
    gradeReviewItem(c.id, g, key)
      .then((r) => {
        if (!r.ok) failed();
      })
      .catch(failed)
      .finally(() => setSaving((n) => n - 1));
  }, []);

  const retryUnsaved = useCallback(async () => {
    setRetrying(true);
    const still: typeof unsaved = [];
    for (const u of unsaved) {
      try {
        const r = await gradeReviewItem(u.id, u.g, u.key);
        if (!r.ok) still.push(u);
      } catch {
        still.push(u);
      }
    }
    setUnsaved(still);
    setRetrying(false);
  }, [unsaved]);

  const advance = useCallback(
    (g: Grade) => {
      setReviewed((r) => r + 1);
      if (g >= 2) setCorrect((c) => c + 1);
      setRevealed(false);
      x.set(0);
      if (i + 1 >= cards.length) setDone(true);
      else setI(i + 1);
      setSubmitting(false);
    },
    [i, cards.length, x],
  );

  const grade = useCallback(
    async (g: Grade) => {
      if (!card || submitting) return;
      setSubmitting(true);
      persist(card, g);
      advance(g);
    },
    [card, submitting, advance, persist],
  );

  // Flick/drag the card off-screen at the release velocity, then grade.
  const flyOut = useCallback(
    (dir: 1 | -1, g: Grade, velocity: number) => {
      if (!card || submitting) return;
      setSubmitting(true);
      persist(card, g);
      const width = typeof window !== "undefined" ? window.innerWidth : 800;
      animate(x, dir * (width * 0.9), {
        type: "spring",
        bounce: 0,
        duration: 0.32,
        velocity, // hand off the finger's exact velocity — no visible seam
      }).then(() => advance(g));
    },
    [card, submitting, x, advance, persist],
  );

  const onDragEnd = useCallback(
    (_e: unknown, info: PanInfo) => {
      // Project where the flick is *heading*, not where it was released.
      const projected = info.offset.x + project(info.velocity.x);
      if (projected > COMMIT)
        flyOut(1, 2, info.velocity.x); // right → Good
      else if (projected < -COMMIT)
        flyOut(-1, 0, info.velocity.x); // left → Again
      else animate(x, 0, { type: "spring", bounce: 0, duration: 0.4 }); // snap home
    },
    [flyOut, x],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        grade((Number(e.key) - 1) as Grade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, done, grade]);

  const unsavedNotice = unsaved.length ? (
    <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-danger bg-danger-soft px-4 py-3 text-left">
      <p className="text-[length:var(--text-sm)] font-semibold text-foreground">
        <AlertTriangle size={16} aria-hidden="true" className="mr-1.5 inline" />
        {unsaved.length === 1 ? "1 review wasn't saved" : `${unsaved.length} reviews weren't saved`} — your grades are kept here.
      </p>
      <button
        type="button"
        onClick={retryUnsaved}
        disabled={retrying}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-muted disabled:opacity-60"
      >
        <RotateCcw size={15} aria-hidden="true" /> {retrying ? "Saving…" : "Retry saving"}
      </button>
    </div>
  ) : null;

  if (done) {
    const acc = reviewed ? Math.round((correct / reviewed) * 100) : 0;
    const saved = reviewed - unsaved.length;
    return (
      <motion.div
        initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springDefault}
        className="surface mx-auto mt-8 max-w-md p-8 text-center"
      >
        <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--color-quaternary)_18%,transparent)] text-muted-foreground">
          <Check size={26} />
        </div>
        {unsavedNotice}
        <h2 className="text-[length:var(--text-xl)] font-semibold">
          {saving > 0 ? "Saving your reviews…" : unsaved.length ? "Session finished — not all saved" : "Session complete"}
        </h2>
        <p role="status" className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
          {saved} of {reviewed} saved · {acc}% recalled on the first pass.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => router.refresh()}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] transition-transform active:scale-95 hover:shadow-md"
          >
            <RotateCcw size={15} /> Load more due
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold transition-transform active:scale-95 hover:bg-muted"
          >
            <Home size={15} /> Home
          </Link>
        </div>
      </motion.div>
    );
  }

  if (!card) return null;

  const canDrag = revealed && !reduced && !submitting;

  return (
    <div className="mx-auto max-w-xl">
      {unsavedNotice}
      {/* Progress */}
      <div className="mb-6 flex items-center gap-3">
        <div className="h-4 flex-1 overflow-hidden rounded-full border border-border bg-muted">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${(i / cards.length) * 100}%` }}
            transition={springDefault}
          />
        </div>
        <span className="font-display text-[length:var(--text-sm)] font-semibold tabular-nums">
          {i + 1}/{cards.length}
        </span>
      </div>

      {/* Card — a physical object you can grab, tilt, and throw. */}
      <div className="relative">
        <motion.div
          key={i}
          drag={canDrag ? "x" : false}
          dragSnapToOrigin
          dragElastic={0.5}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={onDragEnd}
          style={{ x, rotate }}
          initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={springDefault}
          onClick={() => !revealed && setRevealed(true)}
          className={cn(
            "relative flex min-h-[21rem] flex-col items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-8 text-center shadow-lg",
            canDrag ? "cursor-grab active:cursor-grabbing" : !revealed ? "cursor-pointer" : "",
          )}
        >
          {/* Live swipe tints — continuous feedback during the gesture. */}
          {canDrag ? (
            <>
              <motion.span
                style={{ opacity: goodTint }}
                className="pointer-events-none absolute inset-0 bg-success-soft"
              />
              <motion.span
                style={{ opacity: againTint }}
                className="pointer-events-none absolute inset-0 bg-danger-soft"
              />
              <motion.span
                style={{ opacity: goodTint, rotate: -8 }}
                className="pointer-events-none absolute right-5 top-5 rounded-full bg-success px-4 py-1.5 text-[length:var(--text-sm)] font-semibold uppercase tracking-wide text-white shadow-sm"
              >
                Good
              </motion.span>
              <motion.span
                style={{ opacity: againTint, rotate: 8 }}
                className="pointer-events-none absolute left-5 top-5 rounded-full bg-danger px-4 py-1.5 text-[length:var(--text-sm)] font-semibold uppercase tracking-wide text-white shadow-sm"
              >
                Again
              </motion.span>
            </>
          ) : null}

          <span className="mb-5 rounded-full bg-surface-1 px-3 py-0.5 text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide text-muted-foreground">
            {TYPE_LABEL[card.itemType]}
          </span>
          <div
            lang="ja"
            className={cn(
              "jp-display leading-none",
              card.itemType === "SPEAKING" ? "text-[length:var(--text-xl)] leading-snug" : "text-[length:var(--text-display)]",
            )}
          >
            {card.prompt}
          </div>
          {card.itemType === "VOCABULARY" ? (
            <WordAudioButton text={card.prompt} audioUrl={card.audioUrl} className="mt-5 min-h-9 px-3" />
          ) : null}

          {revealed ? (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springDefault}
              className="mt-6 space-y-1"
            >
              {card.itemType === "SPEAKING" && card.speaking ? (
                <SpeakingCardBack answer={card.answer} speaking={card.speaking} />
              ) : null}
              {card.itemType !== "SPEAKING" && card.reading ? (
                <div
                  lang="ja"
                  className="jp text-[length:var(--text-lg)] font-semibold text-muted-foreground"
                >
                  {card.reading}
                </div>
              ) : null}
              {card.itemType !== "SPEAKING" ? (
                <div className="font-display text-[length:var(--text-lg)] font-semibold">{card.answer}</div>
              ) : null}
              {card.itemType === "GRAMMAR" && card.grammar ? (
                <div className="mx-auto mt-4 max-w-md space-y-3 text-left">
                  {card.grammar.formation ? (
                    <div>
                      <div className="eyebrow mb-1">Formation</div>
                      <JpText as="p" text={card.grammar.formation} className="rounded-lg bg-surface-1 px-3 py-2 text-[length:var(--text-sm)]" />
                    </div>
                  ) : null}
                  {card.grammar.example ? (
                    <div>
                      <div className="eyebrow mb-1">Example</div>
                      <Furigana html={card.grammar.example.furigana} plain={card.grammar.example.japanese} className="text-[length:var(--text-base)]" />
                      <p className="mt-0.5 text-[length:var(--text-sm)] text-muted-foreground">{card.grammar.example.english}</p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          ) : (
            <p className="mt-6 text-[length:var(--text-sm)] text-muted-foreground">
              {card.itemType === "GRAMMAR"
                ? "Recall what it means and how it's formed…"
                : card.itemType === "SPEAKING"
                  ? "Say your reply aloud, then check…"
                  : "Recall the reading and meaning…"}
            </p>
          )}
        </motion.div>
      </div>

      {/* Controls */}
      <div className="mt-5">
        {!revealed ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            transition={springDefault}
            onClick={() => setRevealed(true)}
            className="h-14 w-full rounded-full border border-border bg-accent font-display text-[length:var(--text-md)] font-semibold text-accent-foreground shadow-sm transition-all duration-base ease-standard hover:shadow-md"
          >
            Show answer <span className="opacity-70">· Space</span>
          </motion.button>
        ) : (
          <>
            {!reduced ? (
              <p className="mb-3 text-center text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                Swipe the card ← Again · Good → &nbsp;·&nbsp; or pick a grade
              </p>
            ) : null}
            <div className="grid grid-cols-4 gap-2.5">
              {GRADES.map((b) => (
                <motion.button
                  key={b.g}
                  whileTap={{ scale: 0.95 }}
                  transition={springDefault}
                  onClick={() => grade(b.g)}
                  disabled={submitting}
                  className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-full border border-border py-3 font-display text-[length:var(--text-sm)] font-semibold text-foreground shadow-sm transition-all duration-base ease-standard hover:shadow-md disabled:opacity-50 motion-reduce:transform-none"
                  style={{ background: b.color }}
                >
                  {b.label}
                  <span className="text-[length:var(--text-2xs)] opacity-70">{b.key}</span>
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
