import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Headphones, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { PILOT_EPISODES } from "@/lib/episodes/content";

export const metadata: Metadata = { title: "Episodes" };

export default function EpisodesPage() {
  return <div><PageHeader title="Episodes" titleJa="エピソード" description="Short, authored stories that move from meaning to response. Each pilot works with text and playback alone; live character voice is an optional future layer, never a gate." /><div className="grid gap-4 lg:grid-cols-2">{PILOT_EPISODES.map((episode) => <article key={episode.slug} className="surface flex flex-col p-6"><div className="flex items-start justify-between gap-4"><div><p className="eyebrow">{episode.eyebrow}</p><h2 className="mt-1 text-[length:var(--text-xl)] font-semibold">{episode.title}</h2><p lang="ja" className="jp mt-1 text-[length:var(--text-sm)] text-muted-foreground">{episode.titleJa}</p></div><span className="rounded-full bg-muted px-2.5 py-1 text-[length:var(--text-2xs)] font-semibold">{episode.level}</span></div><p className="mt-4 max-w-prose text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{episode.premise}</p><ul className="mt-5 space-y-2 text-[length:var(--text-sm)]">{episode.objectives.map((objective) => <li key={objective} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-progress" />{objective}</li>)}</ul><div className="mt-auto flex items-center justify-between gap-3 pt-6 text-[length:var(--text-xs)] text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Clock size={13} />{episode.duration} min</span><span className="inline-flex items-center gap-1.5">{episode.language === "ja" ? <Headphones size={13} /> : <MessageCircle size={13} />}{episode.language === "ja" ? "English → Japanese" : "English in context"}</span></div><Link href={`/episodes/${episode.slug}`} className="cta mt-5 w-full">Start episode <ArrowRight size={16} /></Link></article>)}</div></div>;
}
