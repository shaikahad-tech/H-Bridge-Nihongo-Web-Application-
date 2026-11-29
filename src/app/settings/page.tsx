import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { safeQuery } from "@/lib/safe-query";
import { SetupNotice } from "@/components/common/SetupNotice";
import { SettingsForm } from "@/components/settings/SettingsForm";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { AccountActions } from "@/components/settings/AccountActions";
import { currentFirebaseSession } from "@/lib/firebase/session";

export const metadata: Metadata = { title: "Settings" };

// Preferences are per-request state; never serve them from the route cache.
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = currentFirebaseSession();
  if (!(await session)) redirect("/login");
  const { data: saved } = await safeQuery(() => readUserSettings(session), null);

  return (
    <div className="mx-auto max-w-[56rem]">
      <header className="mb-5 sm:mb-6">
        <p lang="ja" className="jp text-xs text-muted-foreground">設定</p>
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Settings</h1>
      </header>
      {saved ? <SettingsForm initial={saved} /> : <SetupNotice />}
      <AccountActions />
      <section aria-labelledby="data-privacy" className="mt-6 rounded-[20px] border border-border bg-card p-5 sm:p-6">
        <h2 id="data-privacy" className="text-xl font-semibold">Your data and privacy</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Read how your account and study progress are used, or request a copy or deletion of your data.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>
          <Link href="/cookies" className="underline underline-offset-2">Cookies and browser storage</Link>
          <a href="mailto:info@h-bridge.jp?subject=H-Bridge%20data%20request" className="underline underline-offset-2">Request your data or deletion</a>
        </div>
      </section>
    </div>
  );
}
