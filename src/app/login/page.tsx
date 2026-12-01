import Link from "next/link";
import Image from "next/image";
import { GoogleSignIn } from "./GoogleSignIn";

export const metadata = { title: "Sign in", robots: { index: false, follow: true } };

export default function LoginPage() {
  return (
    <main className="min-h-dvh bg-[#FDFCFC] px-5 py-6 text-black sm:px-10">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <Image src="/brand/h-bridge-logo.png" width={788} height={174} alt="H-Bridge" sizes="145px" className="h-8 w-auto" priority />
        <span className="text-xs tracking-wide text-[#777169]">Your Japanese learning studio</span>
      </header>
      <div className="mx-auto grid max-w-6xl items-center gap-12 py-16 lg:min-h-[calc(100dvh-8rem)] lg:grid-cols-2 lg:gap-24 lg:py-8">
        <div>
          <p className="mb-6 text-sm text-[#777169]">Welcome to H-Bridge</p>
          <h1 className="max-w-lg font-display text-5xl font-light leading-[1.08] tracking-[-.02em] text-black sm:text-6xl">A little closer to Japanese, every day.</h1>
          <p className="mt-7 max-w-md text-base leading-7 text-[#5f5b56]">Pick up where you left off, keep your reviews moving, and study at your own pace.</p>
          <div className="mt-10"><GoogleSignIn /></div>
        </div>
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-[28px] bg-[#F5F3F1] lg:min-h-[34rem]" aria-hidden="true">
          <div className="absolute h-64 w-64 rounded-full border border-[#ddd8d2] sm:h-96 sm:w-96" />
          <div className="orb !m-0 !h-48 !w-48 sm:!h-64 sm:!w-64" data-tone="0" />
        </div>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-2 border-t border-[#e3dfda] py-5 text-xs text-[#5f5b56]" aria-label="Legal information">
        <Link href="/jlpt/n5" className="hover:underline">JLPT study guides</Link>
        <Link href="/terms" className="hover:underline">Terms</Link>
        <Link href="/privacy" className="hover:underline">Privacy</Link>
        <Link href="/cookies" className="hover:underline">Cookies</Link>
      </footer>
    </main>
  );
}
