import { Eye, FileClock } from "lucide-react";
import { readingBannerText } from "@/lib/reading/visibility";
import { cn } from "@/lib/cn";

/** "Draft — not yet reviewed": an AI-drafted passage awaiting an editor's sign-off. */
export function ReadingBanner({ preview, className }: { preview: boolean; className?: string }) {
  const t = readingBannerText(preview);
  const Icon = preview ? Eye : FileClock;
  return (
    <div role="note" className={cn("flex gap-3 rounded-lg border border-border bg-warning-soft px-4 py-3", className)}>
      <Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-foreground" />
      <div>
        <p className="text-[length:var(--text-sm)] font-semibold text-foreground">{t.title}</p>
        <p className="mt-0.5 text-[length:var(--text-sm)] leading-relaxed text-foreground">{t.body}</p>
      </div>
    </div>
  );
}
