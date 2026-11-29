import { AccountActions } from "@/components/settings/AccountActions";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FieldValue } from "firebase-admin/firestore";
import { currentFirebaseSession, SESSION_MAX_AGE } from "@/lib/firebase/session";
import { hasLegalAcceptance, legalAcceptanceRef } from "@/lib/firebase/legal-acceptance";
import { LEGAL_COOKIE, LEGAL_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: "Confirm your privacy choices" };
export const dynamic = "force-dynamic";

async function acceptPolicies(formData: FormData) {
  "use server";
  if (formData.get("terms") !== "yes" || formData.get("privacy") !== "yes") redirect("/consent");
  const session = await currentFirebaseSession(true, false);
  if (!session) redirect("/login");
  try {
    await legalAcceptanceRef(session.identity.sub).create({ version: LEGAL_VERSION, acceptedAt: FieldValue.serverTimestamp() });
  } catch (error) {
    if ((error as { code?: unknown }).code !== 6) throw error;
  }
  (await cookies()).set(LEGAL_COOKIE, LEGAL_VERSION, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE,
  });
  redirect("/");
}

export default async function ConsentPage() {
  const session = await currentFirebaseSession(true, false);
  if (!session) redirect("/login");
  if ((await cookies()).get(LEGAL_COOKIE)?.value === LEGAL_VERSION && await hasLegalAcceptance(session.identity.sub)) redirect("/");
  return <div className="mx-auto max-w-xl space-y-7">
    <header className="space-y-3">
      <p className="text-sm text-[#625d58]">One more step before studying</p>
      <h1 className="text-4xl !text-[#252322]">Review your privacy choices</h1>
      <p className="leading-7">Your sign-in is complete. Please confirm the current Terms, Privacy Policy, and Cookie Policy before your study account opens.</p>
      <p className="text-sm leading-6 text-[#625d58]">H-Bridge saves account details and study progress in Firebase. Speaking recordings stay in your browser. If the hosted AI tutor is enabled, tutor messages are sent to Anthropic.</p>
    </header>
    <form action={acceptPolicies} className="space-y-5 rounded-3xl border border-[#e3dfda] bg-white p-6 sm:p-8">
      <label className="flex items-start gap-3 leading-6"><input type="checkbox" name="terms" value="yes" required className="mt-1 size-5 shrink-0 accent-black" /><span>I agree to the <Link href="/terms" target="_blank" className="font-medium underline underline-offset-2">Terms of use</Link>.</span></label>
      <label className="flex items-start gap-3 leading-6"><input type="checkbox" name="privacy" value="yes" required className="mt-1 size-5 shrink-0 accent-black" /><span>I have read the <Link href="/privacy" target="_blank" className="font-medium underline underline-offset-2">Privacy Policy</Link> and <Link href="/cookies" target="_blank" className="font-medium underline underline-offset-2">Cookie Policy</Link>.</span></label>
      <button type="submit" className="min-h-12 w-full rounded-full bg-black px-6 font-medium text-white hover:bg-[#333]">Continue to H-Bridge</button>
    </form>
    <AccountActions />
    <p className="text-sm text-[#625d58]">These acknowledgments are stored with your account and dated for this policy version.</p>
  </div>;
}
