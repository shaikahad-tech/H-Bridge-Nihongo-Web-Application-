// JLPT 聴解 exercise detail.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getPublishedListening } from "@/lib/content/listening";
import { SetupNotice } from "@/components/common/SetupNotice";
import { ListeningExercise } from "@/components/listening/ListeningExercise";
import { JlptBadge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const routeParams = await params;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const { data } = await safeQuery(() => getPublishedListening(decodeURIComponent(routeParams.slug), userId), null);
  return { title: data?.title ?? "Listening" };
}

export default async function ListeningDetailPage({ params }: Params) {
  
  const routeParams = await params;
  const userId = await getCurrentFirebaseUid().catch(() => null);
  const { data, ok } = await safeQuery(() => getPublishedListening(decodeURIComponent(routeParams.slug), userId), null);
  if (!ok) return <SetupNotice />;
  if (!data) notFound();

  return (
    <article>
      <Link
        href="/listening"
        className="mb-4 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={15} /> Listening
      </Link>

      <header className="mb-6">
        <div className="jp eyebrow mb-1">{data.titleJa}</div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[length:var(--text-2xl)] font-semibold tracking-tight">
            {data.title}
          </h1>
          <JlptBadge level={data.jlpt} />
          <span className="jp rounded-full bg-surface-1 px-2.5 py-0.5 text-[length:var(--text-2xs)] font-semibold text-muted-foreground">
            {data.listeningType}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-muted-foreground">
            <Clock size={14} /> {data.minutes} min
          </span>
        </div>
        {data.summary ? (
          <p className="mt-1.5 max-w-prose text-[length:var(--text-base)] text-muted-foreground">
            {data.summary}
          </p>
        ) : null}
      </header>

      <ListeningExercise data={data} />

      <nav className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5">
        {data.prev ? (
          <Link
            href={`/listening/${data.prev.slug}`}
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
            href={`/listening/${data.next.slug}`}
            className="inline-flex min-w-0 items-center gap-2 rounded-full bg-accent px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] shadow-sm hover:shadow-md"
          >
            <span className="truncate">{data.next.title}</span>
            <ArrowRight size={15} className="shrink-0" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
