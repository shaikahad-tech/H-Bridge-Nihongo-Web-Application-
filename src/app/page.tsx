import { currentFirebaseSession } from "@/lib/firebase/session";
import { redirect } from "next/navigation";
import { safeQuery } from "@/lib/safe-query";
import { getFirestoreHomeSummary } from "@/lib/firebase/learner-dashboard";
import { SetupNotice } from "@/components/common/SetupNotice";
import { HomeDashboard } from "@/components/home/HomeDashboard";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Still up";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default async function HomePage() {
  const session = currentFirebaseSession();
  if (!(await session)) redirect("/login");
  const { data } = await safeQuery(() => getFirestoreHomeSummary(session), null);

  const estMinutes = Math.max(5, Math.round((data?.due ?? 0) * 0.5 + (data?.fresh ?? 0)));
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {data ? <HomeDashboard data={data} greeting={greeting()} today={today} estMinutes={estMinutes} /> : <SetupNotice />}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
        <span>Developer: Shaik Ahad</span>
        <a href="mailto:techtube374@gmail.com" className="underline underline-offset-4">Support and issue reports: techtube374@gmail.com</a>
      </footer>
    </>
  );
}
