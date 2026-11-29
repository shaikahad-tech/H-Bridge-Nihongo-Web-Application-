import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EpisodePlayer } from "@/components/episodes/EpisodePlayer";
import { getPilotEpisode, PILOT_EPISODES } from "@/lib/episodes/content";

interface Params { params: Promise<{ slug: string }> }
export function generateStaticParams() { return PILOT_EPISODES.map((episode) => ({ slug: episode.slug })); }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const routeParams = await params; const episode = getPilotEpisode(routeParams.slug); return { title: episode?.title ?? "Episode" }; }
export default async function EpisodePage({ params }: Params) {
  const routeParams = await params;
  const episode = getPilotEpisode(routeParams.slug); if (!episode) notFound(); return <EpisodePlayer episode={episode} />; }
