"use client";

import { Sparkles } from "lucide-react";
import { useUI, type AssistantContext } from "@/lib/store/ui";
import { cn } from "@/lib/cn";

export function AskTutorButton({
  itemType,
  itemRef,
  label,
  children,
  className,
}: AssistantContext & { children?: React.ReactNode; className?: string }) {
  const open = useUI((s) => s.openAssistant);
  return (
    <button
      onClick={() => open({ itemType, itemRef, label })}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[length:var(--text-sm)] font-semibold text-foreground hover:bg-muted",
        className,
      )}
    >
      <Sparkles size={15} className="text-accent" />
      {children ?? "Ask the tutor"}
    </button>
  );
}
