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

  if (!data) return <SetupNotice />;

  const estMinutes = Math.max(5, Math.round(data.due * 0.5 + data.fresh));
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <HomeDashboard
      data={data}
      greeting={greeting()}
      today={today}
      estMinutes={estMinutes}
    />
  );
}
