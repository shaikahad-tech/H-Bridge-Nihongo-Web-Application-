import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { description: "See how H-Bridge uses cookies and browser storage for sign-in and study settings, and how to manage stored information on your device.", alternates: { canonical: "/cookies" }, title: "Cookies and browser storage" };

export default function CookiesPage() {
  return <article className="max-w-3xl space-y-8 text-base leading-7">
    <header className="space-y-3 border-b border-[#e3dfda] pb-8">
      <p className="text-sm text-[#625d58]">H-Bridge · Effective 29 November 2026</p>
      <h1 className="text-4xl font-semibold !text-[#252322] sm:text-5xl">Cookies and browser storage</h1>
      <p>H-Bridge uses sign-in cookies and browser storage to keep your session and learning preferences working.</p>
    </header>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Sign-in cookies</h2><p><code>hbridge_id_token</code> and <code>hbridge_refresh_token</code> are secure, HTTP-only session cookies used to keep you signed in. <code>hbridge_legal_version</code> remembers that you completed the current policy acknowledgment; the server also checks the dated account record. These cookies have a maximum age of five days and are cleared when you sign out. Your identity provider, such as Google, may use its own cookies during sign-in; see its policy for those details.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Storage on your device</h2><p>Local storage remembers your selected theme, speech voice, and episode position. IndexedDB stores speaking recordings you choose to make so you can replay them; H-Bridge does not upload these recordings. You can remove them with your browser’s site-data controls. Clearing browser storage can reset preferences and local progress.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Your controls</h2><p>We do not currently set advertising or analytics cookies in the application. Sign-in cookies are needed for an account session. You can sign out to clear them, or block and clear cookies in your browser; blocking them may prevent sign-in. If we introduce optional tracking, we will update this notice and ask for any consent required before using it.</p><p>For personal-data questions, see the <Link className="underline" href="/privacy">Privacy Policy</Link> or email <a className="underline" href="mailto:info@h-bridge.jp">info@h-bridge.jp</a>.</p></section>
  </article>;
}
