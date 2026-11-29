import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Settings2 } from "lucide-react";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreProfileStats } from "@/lib/firebase/learner-dashboard";
import { SetupNotice } from "@/components/common/SetupNotice";
import { SKILL_LABELS } from "@/lib/labels";
import { currentFirebaseSession } from "@/lib/firebase/session";

export const metadata: Metadata = { title: "Profile" };

const SKILL_LINKS = {
  KANA: "/writing",
  KANJI: "/kanji",
  VOCABULARY: "/vocabulary",
  GRAMMAR: "/grammar",
  READING: "/reading",
  LISTENING: "/listening",
} as const;
const SKILLS = Object.keys(SKILL_LINKS) as (keyof typeof SKILL_LINKS)[];
const percent = (value: unknown) => typeof value === "number" && Number.isFinite(value)
  ? Math.round(Math.max(0, Math.min(value, 1)) * 100)
  : null;
const formatPercent = (value: unknown) => {
  const result = percent(value);
  return result === null ? "—" : `${result}%`;
};
const number = new Intl.NumberFormat("en-US");
const date = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function ProfilePage() {
  const session = currentFirebaseSession();
  if (!(await session)) redirect("/login");
  const { data } = await safeQuery(() => getFirestoreProfileStats(session), null);

  if (!data) return <SetupNotice />;

  const { learner } = data;
  const mastery = (learner?.skillMastery ?? {}) as Record<string, unknown>;
  const displayName = data.displayName.trim() || "Learner";
  const initials = Array.from(displayName).slice(0, 2).join("").toLocaleUpperCase();
  const targetDate = learner?.targetDate;
  const activity = [
    { label: "XP", value: number.format(learner?.xp ?? 0) },
    { label: "Review sessions", value: number.format(data.sessions) },
    { label: "Mastered items", value: number.format(data.mastered) },
    { label: "Items in review", value: number.format(data.totalItems) },
    { label: "Reviews in the last 7 days", value: number.format(data.reviews7) },
    { label: "Review accuracy", value: formatPercent(learner?.reviewAccuracy) },
    { label: "Estimated retention", value: formatPercent(learner?.retentionRate) },
    { label: "Reading speed", value: learner?.readingWpm ? `${number.format(learner.readingWpm)} cpm` : "—" },
  ];

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="grid min-w-0 overflow-hidden rounded-[24px] border border-border bg-surface-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div className="flex min-w-0 flex-col items-start justify-center px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex w-full min-w-0 items-center gap-3.5 sm:gap-4">
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-card font-display text-lg font-semibold sm:size-16 sm:text-2xl">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">Learner profile</p>
              <h1 className="mt-1 break-words font-display text-3xl font-semibold tracking-tight sm:text-4xl">{displayName}</h1>
            </div>
          </div>
          <Link href="/settings" className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold hover:bg-surface-2">
            <Settings2 size={15} aria-hidden="true" /> Edit profile
          </Link>
        </div>

        <section aria-labelledby="profile-goal" className="flex flex-col justify-center border-t border-border bg-foreground px-5 py-6 text-background sm:px-7 lg:border-l lg:border-t-0">
          <h2 id="profile-goal" className="text-sm font-medium !text-background">JLPT goal</h2>
          <div className="my-4 flex items-center gap-4">
            <div>
              <p className="text-xs opacity-80">Current</p>
              <p className="mt-1 text-2xl font-medium">{learner?.currentLevel ?? "N5"}</p>
            </div>
            <ArrowRight size={19} aria-hidden="true" className="shrink-0 opacity-75" />
            <div>
              <p className="text-xs opacity-80">Target</p>
              <p className="mt-1 text-2xl font-medium">{learner?.targetLevel ?? "N4"}</p>
            </div>
          </div>
          <p className="flex items-center gap-2 text-sm opacity-90">
            <CalendarDays size={15} aria-hidden="true" className="shrink-0" />
            {targetDate ? <time dateTime={targetDate.toISOString().slice(0, 10)}>{date.format(targetDate)}</time> : "Target date unset"}
          </p>
        </section>
      </header>

      <div className="mt-5 grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="profile-mastery" className="min-w-0 overflow-hidden rounded-[20px] border border-border bg-card">
          <div className="px-4 py-4 sm:px-5">
            <h2 id="profile-mastery" className="text-xl font-semibold">Skill mastery</h2>
          </div>
          <ul className="divide-y divide-border border-t border-border">
            {SKILLS.map(skill => {
              const value = percent(mastery[skill]);
              const label = SKILL_LABELS[skill];
              return (
                <li key={skill}>
                  <Link href={SKILL_LINKS[skill]} className="group grid min-h-12 grid-cols-[minmax(0,1fr)_3rem_1rem] items-center gap-2 px-4 py-2.5 hover:bg-surface-1 focus-visible:outline-offset-[-3px] sm:grid-cols-[6.5rem_minmax(0,1fr)_3rem_1rem] sm:gap-3 sm:px-5">
                    <span className="min-w-0 break-words text-sm font-medium">{label}</span>
                    <span
                      role={value === null ? undefined : "meter"}
                      aria-label={value === null ? undefined : `${label} mastery`}
                      aria-valuemin={value === null ? undefined : 0}
                      aria-valuemax={value === null ? undefined : 100}
                      aria-valuenow={value ?? undefined}
                      className="col-start-1 row-start-2 h-1.5 overflow-hidden rounded-full bg-surface-2 sm:col-start-auto sm:row-start-auto"
                    >
                      <span className="block h-full rounded-full bg-foreground" style={{ width: `${value ?? 0}%` }} />
                    </span>
                    <span className="col-start-2 row-start-1 text-right text-sm tabular-nums text-muted-foreground sm:col-start-auto sm:row-start-auto">
                      {value === null ? "—" : `${value}%`}
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" className="col-start-3 row-start-1 text-muted-foreground group-hover:text-foreground sm:col-start-auto sm:row-start-auto" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="profile-activity" className="min-w-0 overflow-hidden rounded-[20px] border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-5">
            <h2 id="profile-activity" className="text-xl font-semibold">Study activity</h2>
            <Link href="/review" className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold hover:bg-surface-1">Review <ArrowUpRight size={13} aria-hidden="true" /></Link>
          </div>
          <dl className="grid grid-cols-2 border-t border-border">
            <div className="col-span-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border bg-surface-1 px-4 py-3 sm:px-5">
              <dt className="text-sm font-medium">Day streak</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums">{number.format(learner?.streakDays ?? 0)}</dd>
            </div>
            {activity.map(({ label, value }, index) => (
              <div key={label} className={`flex min-w-0 flex-col gap-1 px-4 py-2.5 sm:px-5 ${index % 2 ? "border-l border-border" : ""} ${index < activity.length - 2 ? "border-b border-border" : ""}`}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="break-words text-base font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
