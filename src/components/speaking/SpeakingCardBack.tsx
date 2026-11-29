"use client";

import Link from "next/link";
import type { ReviewCardSpeaking } from "@/lib/review/cards";
import { PlayButton } from "./PlayButton";
import { useLineAudio } from "./useLineAudio";

/** The back of a spoken-phrase review card: what to say, its English, and the model audio. */
export function SpeakingCardBack({ answer, speaking }: { answer: string; speaking: ReviewCardSpeaking }) {
  const audio = useLineAudio();
  return (
    <div className="mx-auto max-w-md space-y-2">
      <p lang="ja" className="jp text-[length:var(--text-lg)] font-semibold">
        {answer}
      </p>
      <p className="text-[length:var(--text-sm)] text-muted-foreground">{speaking.answerGloss}</p>
      <p className="text-[length:var(--text-xs)] text-muted-foreground">
        {speaking.kind === "QUICK_RESPONSE" ? "You heard" : "Situation"}: {speaking.promptGloss}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <PlayButton line={{ audioId: speaking.audioId, plain: answer }} audio={audio} label="Hear the model" />
        <Link href={`/speaking/${speaking.slug}`} className="inline-flex min-h-11 items-center px-3 text-[length:var(--text-sm)] font-semibold underline underline-offset-4">
          Practise it
        </Link>
      </div>
    </div>
  );
}
