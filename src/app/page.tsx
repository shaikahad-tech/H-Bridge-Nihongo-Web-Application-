import Link from "next/link";
import { base, levels, pageMeta } from "@/lib/public-study";
export const metadata = pageMeta("JLPT N5–N1 Grammar, Kanji & Vocabulary Study", "Choose a JLPT level and explore Japanese grammar patterns, kanji readings and vocabulary. Open the study studio to practise and revisit what you learn.", "/");
export default function PublicHome() {
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", name: "H-Bridge", url: base, logo: base + "/brand/h-bridge-logo.png" },
    { "@type": "WebSite", name: "H-Bridge", url: base }
  ] };
  return <main className="mx-auto max-w-4xl space-y-8 px-6 py-16">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <h1 className="text-4xl font-semibold">Learn Japanese and Pass the JLPT</h1>
    <p>Choose a level to explore grammar, kanji and vocabulary. Start with N5 for everyday introductions or N1 for advanced reading.</p>
    <nav aria-label="Study guides" className="flex flex-wrap gap-5">{levels.map(level => <Link className="underline" key={level} href={"/jlpt/"+level}>{level.toUpperCase()} study guide</Link>)}</nav>
    <Link href="/dashboard" className="inline-block rounded-full bg-black px-5 py-3 text-white">Open study studio</Link>
    <footer className="flex flex-wrap gap-4 border-t pt-5">{["/guides/reviewing-mistakes","/about","/editorial-policy","/credits","/terms","/privacy","/cookies"].map(path => <Link className="underline" key={path} href={path}>{path.split("/").pop()?.replaceAll("-"," ")}</Link>)}</footer>
  </main>;
}
