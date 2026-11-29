import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { plainOf } from "@/lib/reading/annotate";
import { getSpeakingItem } from "@/lib/speaking/queries";
import { KIND_INFO } from "@/lib/speaking/standards";
import { SetupNotice } from "@/components/common/SetupNotice";
import { ReadingText } from "@/components/reading/ReadingText";
import { SpeakingPlayer } from "@/components/speaking/SpeakingPlayer";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const routeParams = await params;
  const { data } = await safeQuery(() => getSpeakingItem(routeParams.slug, null), null);
  return { title: data ? `${plainOf(data.titleJa)} · Speaking` : "Speaking" };
}

export default async function SpeakingItemPage({ params }: Props) {
  
  const routeParams = await params;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const { data: item, ok } = await safeQuery(() => getSpeakingItem(routeParams.slug, userId), null);
  if (!ok) return <SetupNotice />;
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-[length:var(--text-sm)]">
        <Link href={`/speaking?level=${item.level.toLowerCase()}&kind=${item.kind}#library`} className="inline-flex min-h-11 items-center font-semibold text-link hover:underline">
          ← Speaking · {item.level} · {KIND_INFO[item.kind].en}
        </Link>
      </nav>
      <header className="mb-6">
        <p className="eyebrow">
          {KIND_INFO[item.kind].en} <span lang="ja">{KIND_INFO[item.kind].ja}</span> · {item.level}
        </p>
        <h1 className="mt-1">
          <ReadingText text={item.titleJa} className="block font-display text-[length:var(--text-2xl)] font-semibold" />
          <span className="block text-[length:var(--text-lg)]">{item.title}</span>
        </h1>
        <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{item.purpose}</p>
        {item.canDo.length ? (
          <p className="mt-1 text-[length:var(--text-xs)] text-muted-foreground">Can-do: {item.canDo.map((c) => c.summary).join(" · ")}</p>
        ) : null}
        {item.history.attempts ? (
          <p className="mt-1 text-[length:var(--text-xs)] text-muted-foreground">
            Practised {item.history.attempts}× {item.history.lastComfortable ? "· last time comfortable" : ""}
          </p>
        ) : null}
      </header>
      <SpeakingPlayer item={item} />
    </div>
  );
}
