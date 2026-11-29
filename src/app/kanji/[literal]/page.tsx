import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreKanjiDetail } from "@/lib/firebase/kanji-catalog";
import { SetupNotice } from "@/components/common/SetupNotice";
import { Card } from "@/components/ui/Card";
import { JlptBadge } from "@/components/ui/Badge";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { KanjiWriter } from "@/components/kanji/KanjiWriter";
import { AskTutorButton } from "@/components/common/AskTutorButton";
import { Furigana } from "@/components/common/Furigana";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ literal: string }>;
}): Promise<Metadata> {
  const routeParams = await params;
  return { title: `${decodeURIComponent(routeParams.literal)} · Kanji` };
}

export default async function KanjiDetailPage({ params }: { params: Promise<{ literal: string }> }) {
  
  const routeParams = await params;
  const literal = decodeURIComponent(routeParams.literal);
  const { data, ok } = await safeQuery(() => getFirestoreKanjiDetail(literal), null);

  if (!ok) return <SetupNotice />;
  if (!data) notFound();

  const on = data.readings.filter((r) => r.kind === "ON");
  const kun = data.readings.filter((r) => r.kind === "KUN");

  return (
    <div className="space-y-5">
      <Link
        href="/kanji"
        className="inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={15} /> All kanji
      </Link>

      {/* Hero */}
      <Card className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="jp-serif grid h-40 w-40 shrink-0 place-items-center rounded-lg bg-muted text-[length:var(--text-display)] leading-none">
          {data.literal}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <JlptBadge level={data.jlpt} />
            <span className="text-[length:var(--text-2xs)] text-muted-foreground">
              {data.strokeCount} strokes
            </span>
            {data.grade ? (
              <span className="text-[length:var(--text-2xs)] text-muted-foreground">
                · Grade {data.grade}
              </span>
            ) : null}
            {data.frequency ? (
              <span className="text-[length:var(--text-2xs)] text-muted-foreground">
                · Freq #{data.frequency}
              </span>
            ) : null}
          </div>
          <h1 className="text-[length:var(--text-2xl)] font-semibold capitalize">
            {data.meanings.join(", ")}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[length:var(--text-sm)]">
            <Reading label="On" items={on.map((r) => r.reading)} />
            <Reading label="Kun" items={kun.map((r) => r.reading)} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <AskTutorButton itemType="KANJI" itemRef={`kanji:${data.literal}`} label={data.literal}>
              Ask about {data.literal}
            </AskTutorButton>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-1">
          <ProgressRing
            value={data.mastery ?? 0}
            size={76}
            color="var(--color-quaternary)"
            label={`${Math.round((data.mastery ?? 0) * 100)}%`}
          />
          <span className="text-[length:var(--text-2xs)] text-muted-foreground">mastery</span>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Study column */}
        <div className="space-y-5 lg:col-span-5">
          <Card>
            <div className="eyebrow mb-3">Writing practice</div>
            <KanjiWriter
              literal={data.literal}
              strokeCount={data.strokeCount}
              strokeData={data.strokeData}
            />
            <p className="mt-3 text-center text-[length:var(--text-2xs)] text-muted-foreground">
              Trace over the guide. Stroke-order playback unlocks when KanjiVG data is imported.
            </p>
          </Card>

          <Card>
            <div className="eyebrow mb-3">Radicals & components</div>
            {data.radicals.length ? (
              <ul className="space-y-2">
                {data.radicals.map((r) => (
                  <li key={r.literal} className="flex items-center gap-3">
                    <span className="jp-serif grid h-10 w-10 place-items-center rounded-lg bg-muted text-[length:var(--text-lg)]">
                      {r.literal}
                    </span>
                    <span className="text-[length:var(--text-sm)]">{r.meaning}</span>
                    {r.isPrimary ? (
                      <span className="ml-auto text-[length:var(--text-2xs)] text-accent">
                        classifier
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[length:var(--text-sm)] text-muted-foreground">
                Radical data loads with the importer.
              </p>
            )}
          </Card>
        </div>

        {/* Content column */}
        <div className="space-y-5 lg:col-span-7">
          {data.mnemonic ? (
            <Card>
              <div className="eyebrow mb-2">Mnemonic</div>
              <p className="text-[length:var(--text-base)] leading-relaxed">{data.mnemonic}</p>
            </Card>
          ) : null}

          <Card>
            <div className="eyebrow mb-3">Example words</div>
            {data.compounds.length ? (
              <ul className="divide-y divide-border">
                {data.compounds.map((c) => (
                  <li key={c.word} className="flex items-baseline gap-3 py-2.5">
                    <span className="jp-serif text-[length:var(--text-lg)]">{c.word}</span>
                    <span className="jp text-[length:var(--text-xs)] text-muted-foreground">
                      {c.reading}
                    </span>
                    <span className="ml-auto truncate text-right text-[length:var(--text-sm)] text-foreground">
                      {c.meanings.slice(0, 2).join(", ")}
                    </span>
                    <JlptBadge level={c.jlpt} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[length:var(--text-sm)] text-muted-foreground">
                No linked words yet — import JMdict to expand.
              </p>
            )}
          </Card>

          {data.similar.length ? (
            <Card>
              <div className="eyebrow mb-3">Easily confused with</div>
              <div className="flex flex-wrap gap-2">
                {data.similar.map((s) => (
                  <Link
                    key={s.literal}
                    href={`/kanji/${encodeURIComponent(s.literal)}`}
                    title={s.reason ?? undefined}
                    className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 hover:border-border hover:bg-muted"
                  >
                    <span className="jp-serif text-[length:var(--text-xl)]">{s.literal}</span>
                    <span className="text-[length:var(--text-xs)] text-muted-foreground">
                      {s.meanings[0]}
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          ) : null}

          {data.examples.length ? (
            <Card>
              <div className="eyebrow mb-3">In context</div>
              <ul className="space-y-3">
                {data.examples.map((e, i) => (
                  <li key={i} className="border-l border-accent-soft pl-3">
                    <Furigana
                      html={e.furigana}
                      plain={e.japanese}
                      className="block text-[length:var(--text-md)] leading-relaxed"
                    />
                    <span className="mt-0.5 block text-[length:var(--text-sm)] text-muted-foreground">
                      {e.english}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Reading({ label, items }: { label: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <span className="text-[length:var(--text-2xs)] uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <div className="jp text-[length:var(--text-md)]">{items.join("・")}</div>
    </div>
  );
}
