import type { Metadata } from "next";
import { KanaChart } from "@/components/writing/KanaChart";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <div>
      <header className="mb-5">
        <p lang="ja" className="jp text-xs text-muted-foreground">かな</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Writing</h1>
        <p className="mt-2 text-sm text-muted-foreground">Watch the strokes, trace a guide, then try each kana on your own.</p>
      </header>
      <KanaChart />
    </div>
  );
}
