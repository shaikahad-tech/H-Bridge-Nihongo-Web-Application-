import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { safeQuery } from "@/lib/safe-query";
import { SetupNotice } from "@/components/common/SetupNotice";
import { SettingsForm } from "@/components/settings/SettingsForm";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";

export const metadata: Metadata = { title: "Settings" };

// Preferences are per-request state; never serve them from the route cache.
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  if (!(await getCurrentFirebaseUid())) redirect("/login");
  const { data: saved } = await safeQuery(() => readUserSettings(), null);
  if (!saved) return <SetupNotice />;

  return (
    <div className="mx-auto max-w-[56rem]">
      <header className="mb-5 sm:mb-6">
        <p lang="ja" className="jp text-xs text-muted-foreground">設定</p>
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Settings</h1>
      </header>
      <SettingsForm initial={saved} />
    </div>
  );
}
