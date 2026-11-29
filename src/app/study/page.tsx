import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, CheckCircle2, Circle, CircleDot } from "lucide-react";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { safeQuery } from "@/lib/safe-query";
import { getCurriculum } from "@/lib/content/curriculum";
import { PageHeader } from "@/components/common/PageHeader";
import { SetupNotice } from "@/components/common/SetupNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { Card } from "@/components/ui/Card";
import { JlptBadge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Study" };

const KIND_LABEL: Record<string, string> = {
  INTRO: "Intro",
  CONCEPT: "Concept",
  PRACTICE: "Practice",
  REVIEW: "Review",
  SKILL: "Skill",
  DIAGNOSTIC: "Diagnostic",
  READING: "Reading",
  LISTENING: "Listening",
};

export default async function StudyPage() {
  const { data, ok } = await safeQuery(async () => {
    const userId = await getCurrentFirebaseUid();
    return getCurriculum(userId);
  }, []);

  if (!ok) return <SetupNotice />;

  const courses = data;
  if (!courses.length) {
    return (
      <div>
        <PageHeader
          title="Study"
          titleJa="学習"
          description="Your structured path through the language."
        />
        <EmptyState
          title="No courses published yet"
          description="No study courses are available right now. Please check back soon."
        />
      </div>
    );
  }

  // The next thing to do: first lesson whose taught items aren't all started.
  const all = courses.flatMap((c) =>
    c.units.flatMap((u) => u.lessons.map((l) => ({ ...l, courseSlug: c.slug }))),
  );
  const nextUp = all.find((l) => l.taught === 0 || l.started < l.taught) ?? all[0];

  return (
    <div>
      <PageHeader
        title="Study"
        titleJa="学習"
        description="A sequenced path from kana to your first sentences. Progress is measured by what you actually retain, not by pages visited."
      />

      {nextUp ? (
        <Card className="mb-6 border-accent/30 bg-accent-soft/40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="eyebrow mb-1">Continue where you left off</div>
              <h2 className="text-[length:var(--text-lg)] font-semibold">{nextUp.title}</h2>
              {nextUp.objective ? (
                <p className="mt-1 max-w-prose text-[length:var(--text-sm)] text-muted-foreground">
                  {nextUp.objective}
                </p>
              ) : null}
            </div>
            <Link
              href={`/study/${nextUp.courseSlug}/${nextUp.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-accent shadow-sm px-5 py-2.5 text-[length:var(--text-base)] font-semibold text-[color:var(--color-accent-foreground)] shadow-sm hover:shadow-md"
            >
              Start lesson <ArrowRight size={17} />
            </Link>
          </div>
        </Card>
      ) : null}

      {courses.map((course) => {
        const lessons = course.units.flatMap((u) => u.lessons);
        const totalMin = lessons.reduce((s, l) => s + l.estMinutes, 0);
        return (
          <section key={course.id} className="mb-10">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <h2 className="text-[length:var(--text-xl)] font-semibold tracking-tight">
                {course.title}
              </h2>
              <JlptBadge level={course.level} />
              <span className="text-[length:var(--text-xs)] text-muted-foreground">
                {course.units.length} units · {lessons.length} lessons · ~{totalMin} min
              </span>
            </div>
            {course.description ? (
              <p className="mb-5 max-w-prose text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">
                {course.description}
              </p>
            ) : null}

            <ol className="space-y-6">
              {course.units.map((unit, ui) => (
                <li key={unit.id}>
                  <div className="mb-3 flex items-baseline gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[length:var(--text-xs)] font-semibold tabular-nums text-muted-foreground">
                      {ui + 1}
                    </span>
                    <div>
                      <h3 className="text-[length:var(--text-base)] font-semibold">{unit.title}</h3>
                      {unit.summary ? (
                        <p className="text-[length:var(--text-sm)] text-muted-foreground">
                          {unit.summary}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <ul className="ml-10 space-y-2">
                    {unit.lessons.map((lesson) => {
                      const done = lesson.taught > 0 && lesson.mastered === lesson.taught;
                      const inProgress = lesson.started > 0 && !done;
                      const Icon = done ? CheckCircle2 : inProgress ? CircleDot : Circle;
                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/study/${course.slug}/${lesson.slug}`}
                            className="group flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 hover:border-border hover:shadow-sm"
                          >
                            <Icon
                              size={18}
                              className={
                                done
                                  ? "shrink-0 text-muted-foreground"
                                  : inProgress
                                    ? "shrink-0 text-muted-foreground"
                                    : "shrink-0 text-muted-foreground"
                              }
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[length:var(--text-base)] font-semibold">
                                {lesson.title}
                              </span>
                              {lesson.objective ? (
                                <span className="block truncate text-[length:var(--text-xs)] text-muted-foreground">
                                  {lesson.objective}
                                </span>
                              ) : null}
                            </span>
                            {lesson.taught > 0 ? (
                              <span className="hidden shrink-0 items-center gap-2 sm:flex">
                                <span className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                                  <span
                                    className="bar-fill block h-full rounded-full"
                                    style={{
                                      width: `${Math.round((lesson.started / lesson.taught) * 100)}%`,
                                    }}
                                  />
                                </span>
                                <span className="w-12 text-right text-[length:var(--text-2xs)] tabular-nums text-muted-foreground">
                                  {lesson.started}/{lesson.taught}
                                </span>
                              </span>
                            ) : null}
                            <span className="hidden shrink-0 items-center gap-1 text-[length:var(--text-2xs)] text-muted-foreground md:flex">
                              <Clock size={12} /> {lesson.estMinutes}m
                            </span>
                            <span className="hidden shrink-0 rounded-full bg-muted px-2 py-0.5 text-[length:var(--text-2xs)] text-muted-foreground lg:block">
                              {KIND_LABEL[lesson.kind] ?? lesson.kind}
                            </span>
                            <BookOpen
                              size={15}
                              className="shrink-0 text-muted-foreground group-hover:text-accent"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
