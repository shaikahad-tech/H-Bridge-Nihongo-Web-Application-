import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { safeQuery } from "@/lib/safe-query";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getGrammarTrack } from "@/lib/grammar/queries";
import { SetupNotice } from "@/components/common/SetupNotice";
import { GrammarTrack } from "@/components/grammar/GrammarTrack";

interface Params {
  params: Promise<{ track: string }>;
}

async function load(track: string) {
  return safeQuery(async () => getGrammarTrack(await getCurrentFirebaseUid(), track), null);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await load(decodeURIComponent(routeParams.track));
  return { title: data ? `${data.track.title} · Grammar` : "Grammar track" };
}

export default async function GrammarTrackRoute({ params }: Params) {
  
  const routeParams = await params;
  const { data, ok } = await load(decodeURIComponent(routeParams.track));
  if (!ok) return <SetupNotice />;
  if (!data) notFound();
  return <GrammarTrack data={data} />;
}
