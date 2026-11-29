import Link from "next/link";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { cn } from "@/lib/cn";

/** Each level carries its product-finish swatch, so the row stays scannable. */
const LEVEL_BG: Record<JlptLevel, string> = {
  N5: "bg-n5 text-n5-ink",
  N4: "bg-n4 text-n4-ink",
  N3: "bg-n3 text-n3-ink",
  N2: "bg-n2 text-n2-ink",
  N1: "bg-n1 text-n1-ink",
};

export function LevelTabs({ basePath, active }: { basePath: string; active?: JlptLevel }) {
  const Tab = ({
    href,
    label,
    on,
    bg,
  }: {
    href: string;
    label: string;
    on: boolean;
    bg?: string;
  }) => (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-4 py-2 text-[length:var(--text-sm)] font-medium transition-colors duration-base ease-standard",
        on
          ? cn("border-transparent", bg ?? "bg-foreground text-background")
          : "border-border bg-card hover:bg-surface-1",
      )}
    >
      {label}
    </Link>
  );
  return (
    <div className="mb-8 flex flex-wrap gap-2.5">
      <Tab href={basePath} label="All" on={!active} />
      {JLPT_LEVELS.map((l) => (
        <Tab key={l} href={`${basePath}?level=${l}`} label={l} on={active === l} bg={LEVEL_BG[l]} />
      ))}
    </div>
  );
}
