import Image from "next/image";
import Link from "next/link";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#FDFCFC] px-5 text-[#252322] sm:px-10">
    <header className="mx-auto flex max-w-4xl items-center justify-between border-b border-[#e3dfda] py-6">
      <Link href="/login" aria-label="H-Bridge login"><Image src="/brand/h-bridge-logo.png" width={788} height={174} alt="H-Bridge" className="h-7 w-auto" /></Link>
      <Link href="/login" className="text-sm text-[#514d49] hover:underline">Back to sign in</Link>
    </header>
    <main className="mx-auto max-w-4xl py-12 sm:py-16">{children}</main>
    <footer className="mx-auto flex max-w-4xl flex-wrap gap-x-5 gap-y-2 border-t border-[#e3dfda] py-6 text-sm text-[#514d49]">
      <Link href="/terms" className="hover:underline">Terms</Link>
      <Link href="/privacy" className="hover:underline">Privacy</Link>
      <Link href="/cookies" className="hover:underline">Cookies</Link>
      <a href="mailto:info@h-bridge.jp" className="hover:underline">Contact</a>
    </footer>
  </div>;
}
