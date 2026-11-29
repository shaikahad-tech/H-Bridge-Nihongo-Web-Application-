import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Flame, RotateCcw, Target, Trophy, Zap } from "lucide-react";
import { JlptBadge } from "@/components/ui/Badge";
import { BrandBand } from "./BrandBand";
import { SkillCarousel } from "./SkillCarousel";
import { SKILL_LABELS } from "@/lib/labels";
import type { JlptLevel } from "@/lib/types";

const number = new Intl.NumberFormat("en-US");

export interface HomeData {
  displayName: string;
  due: number;
  learning: number;
  fresh: number;
  masteredKanji: number;
  learner: {
    skillMastery?: unknown;
    weakAreas?: unknown;
    streakDays?: number;
    longestStreak?: number;
    xp?: number;
    currentLevel?: JlptLevel;
    targetLevel?: JlptLevel;
  } | null;
  recentKanji: { literal: string; meanings: string[]; mastery?: number }[];
}

const masteryPercent = (value: unknown) => typeof value === "number" && Number.isFinite(value)
  ? Math.round(Math.min(1, Math.max(0, value)) * 100)
  : null;

export function HomeDashboard({ data, greeting, today, estMinutes }: {
  data: HomeData;
  greeting: string;
  today: string;
  estMinutes: number;
}) {
  const weak = Array.isArray(data.learner?.weakAreas)
    ? [...new Set(data.learner.weakAreas.filter((value): value is string => typeof value === "string"))]
    : [];
  const caughtUp = data.due === 0;

  return (
    <div className="mx-auto max-w-[74rem] space-y-6 pb-8 sm:space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{today}</p>
          <h1 className="mt-1 break-words font-display text-[clamp(1.85rem,3.6vw,2.8rem)] !font-medium tracking-tight">
            {greeting}, {data.displayName}
          </h1>
        </div>
        <Link href="/profile" className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3.5 text-sm font-medium hover:bg-surface-1">
          View profile <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </header>

      <section aria-labelledby="today-study" className="grid overflow-hidden rounded-[26px] border border-border bg-surface-1 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,36%)]">
        <div className="flex flex-col items-start justify-center px-5 py-6 sm:px-8 sm:py-9">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-xs font-medium">
            {caughtUp ? <Check size={14} aria-hidden="true" /> : <RotateCcw size={14} aria-hidden="true" />}
            Today’s review
          </div>
          <h2 id="today-study" className="font-display text-[clamp(1.7rem,3.6vw,2.6rem)] !font-medium tracking-tight">
            {caughtUp ? "You’re all caught up" : `${number.format(data.due)} ${data.due === 1 ? "review" : "reviews"} due`}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {caughtUp ? "You have room to learn something new today." : `About ${number.format(estMinutes)} minutes${data.fresh > 0 ? ` · ${number.format(data.fresh)} new waiting` : ""}`}
          </p>
          <Link href={caughtUp ? "/study" : "/review"} className="cta group mt-5 min-h-11 gap-2">
            {caughtUp ? "Learn something new" : "Start review"}
            <ArrowRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="home-orb-stage" aria-hidden="true">
          <span className="home-orb-guide" />
          <span className="orb home-orb" data-tone={caughtUp ? "3" : "0"} />
        </div>
      </section>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-border bg-border xl:grid-cols-4">
        <Stat icon={<Flame size={16} aria-hidden="true" />} label="Day streak" value={number.format(data.learner?.streakDays ?? 0)} detail={`Best ${number.format(data.learner?.longestStreak ?? 0)} days`} />
        <Stat icon={<Target size={16} aria-hidden="true" />} label="JLPT goal"
          value={<span className="inline-flex flex-wrap items-center gap-2">
            <JlptBadge level={data.learner?.currentLevel ?? "N5"} />
            <ArrowRight size={13} aria-hidden="true" className="text-muted-foreground" />
            <JlptBadge level={data.learner?.targetLevel ?? "N4"} />
          </span>}
          detail={`${number.format(data.masteredKanji)} kanji mastered`} />
        <Stat icon={<Zap size={16} aria-hidden="true" />} label="Learning" value={number.format(data.learning)} detail="In progress" />
        <Stat icon={<Trophy size={16} aria-hidden="true" />} label="XP" value={number.format(data.learner?.xp ?? 0)} detail="All time" />
      </dl>

        <section aria-labelledby="home-focus" className="overflow-hidden rounded-[20px] border border-border bg-surface-1">
          <h2 id="home-focus" className="px-4 py-4 text-xl font-semibold sm:px-5">Focus next</h2>
          {weak.length ? (
            <ul className="divide-y divide-border border-t border-border bg-card">
              {weak.slice(0, 4).map(skill => (
                <li key={skill}>
                  <Link href="/review" className="group flex min-h-12 items-center justify-between gap-3 px-4 py-2 text-sm font-medium hover:bg-surface-1 focus-visible:outline-offset-[-3px] sm:px-5">
                    <span className="min-w-0 break-words">{SKILL_LABELS[skill as keyof typeof SKILL_LABELS] ?? skill}</span>
                    <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="border-t border-border bg-card px-4 py-4 text-sm text-muted-foreground sm:px-5">No skills flagged for extra practice.</p>}
        </section>
      

      {data.recentKanji.length > 0 && (
        <section aria-labelledby="recent-study">
          <h2 id="recent-study" className="mb-3 text-xl font-semibold">Recently studied</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {data.recentKanji.slice(0, 6).map(item => (
              <Link key={item.literal} href={`/kanji/${encodeURIComponent(item.literal)}`}
                className="flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 hover:bg-surface-1">
                <span lang="ja" className="jp-display text-2xl">{item.literal}</span>
                <span className="w-full truncate text-center text-xs text-muted-foreground">{item.meanings[0]}</span>
                <span aria-hidden="true" className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
                  <span className="block h-full rounded-full bg-foreground" style={{ width: `${masteryPercent(item.mastery) ?? 0}%` }} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SkillCarousel />
      <BrandBand />
    </div>
  );
}

function Stat({ icon, label, value, detail }: {
  icon: React.ReactNode; label: string; value: React.ReactNode; detail: string;
}) {
  return (
    <div className="min-w-0 bg-card px-4 py-3.5 sm:px-5">
      <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">{icon}{label}</dt>
      <dd className="mt-2 flex min-h-7 items-center break-words text-xl font-semibold leading-tight tabular-nums">{value}</dd>
      <dd className="mt-1 text-xs text-muted-foreground">{detail}</dd>
    </div>
  );
}
