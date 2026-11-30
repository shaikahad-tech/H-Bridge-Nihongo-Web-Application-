import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { description: "Read the terms for using H-Bridge’s Japanese learning studio, including account responsibilities, acceptable use and how to contact the operators.", alternates: { canonical: "/terms" }, title: "Terms of use" };

export default function TermsPage() {
  return <article className="max-w-3xl space-y-8 text-base leading-7">
    <header className="space-y-3 border-b border-[#e3dfda] pb-8">
      <p className="text-sm text-[#625d58]">H-Bridge · Effective 29 November 2026</p>
      <h1 className="text-4xl font-semibold !text-[#252322] sm:text-5xl">Terms of use</h1>
      <p>These terms govern your use of the H-Bridge Japanese learning application. Questions can be sent to <a className="underline" href="mailto:info@h-bridge.jp">info@h-bridge.jp</a>.</p>
    </header>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Using H-Bridge</h2><p>You may use H-Bridge to study Japanese wherever the service is available to you. You are responsible for your account, your device, and using the service lawfully. Do not try to access another learner’s account or data, interfere with the service, or misuse its content or automated features.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Learning content</h2><p>Lessons, practice scores, mock sections, and tutor responses are study aids. They may contain mistakes and do not guarantee a JLPT result, certification, or professional advice. Check important information against authoritative sources.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Accounts and availability</h2><p>Sign-in uses an external identity provider. We may suspend accounts used to harm the service or other people. Features may change or be unavailable during maintenance or provider outages. We will not intentionally remove your learning data without a valid reason, and applicable consumer rights remain in force.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Your content and privacy</h2><p>You keep ownership of text or answers you submit. You permit H-Bridge to process them to provide learning features and protect the service. See the <Link className="underline" href="/privacy">Privacy Policy</Link> for the data we keep and the <Link className="underline" href="/cookies">Cookie Policy</Link> for browser storage.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Children</h2><p>H-Bridge is a general-audience learning service and is not designed for children under 13. If you are a minor, use it with a parent or guardian’s involvement where required by your local law.</p></section>
    <section className="space-y-2"><h2 className="text-xl !text-[#252322]">Changes and contact</h2><p>We may update these terms as the service changes. We will publish the new effective date and give notice of material changes when appropriate. Nothing here limits rights you cannot waive under applicable law. Contact <a className="underline" href="mailto:info@h-bridge.jp">info@h-bridge.jp</a> with questions.</p></section>
  </article>;
}
