import { Eye, FileClock, Info } from "lucide-react";
import { bannerText, type GrammarBanner as Banner } from "@/lib/grammar/visibility";
import { cn } from "@/lib/cn";

/** Editorial status notice: draft in review, editor preview, or legacy reference. */
export function GrammarBanner({
  banner,
  preview,
  subject = "point",
  className,
}: {
  banner: Banner;
  preview: boolean;
  subject?: "point" | "track";
  className?: string;
}) {
  if (banner === "none") return null;
  const t = bannerText(banner, preview, subject);
  const Icon = banner === "legacy" ? Info : preview ? Eye : FileClock;
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-lg border border-border px-4 py-3",
        banner === "legacy" ? "bg-surface-1" : "bg-warning-soft",
        className,
      )}
    >
      <Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-foreground" />
      <div>
        <p className="text-[length:var(--text-sm)] font-semibold text-foreground">{t.title}</p>
        <p className="mt-0.5 text-[length:var(--text-sm)] leading-relaxed text-foreground">{t.body}</p>
      </div>
    </div>
  );
}
