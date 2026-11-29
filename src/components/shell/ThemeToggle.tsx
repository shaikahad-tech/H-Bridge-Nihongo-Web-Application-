"use client";

import { useEffect, useState } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark";

function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  function apply(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("nihongo-theme", next);
    } catch {}
  }

  return { theme, apply };
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, apply } = useTheme();

  return (
    <button
      type="button"
      onClick={() => apply(theme === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function ThemePreference() {
  const { theme, apply } = useTheme();
  return (
    <div role="group" aria-label="Theme on this device" className="px-4 py-4 sm:px-5">
      <p className="text-sm font-medium">Theme on this device</p>
      <div className="mt-3 grid max-w-md grid-cols-2 gap-3">
        {(["light", "dark"] as const).map(option => {
          const selected = theme === option;
          const Icon = option === "light" ? Sun : Moon;
          return (
            <button key={option} type="button" aria-pressed={selected} onClick={() => apply(option)}
              className={cn("overflow-hidden rounded-xl border text-left",
                selected ? "border-foreground ring-1 ring-foreground" : "border-border hover:border-border-strong")}>
              <span aria-hidden="true" className={cn("flex h-16 items-center gap-2 px-3",
                option === "light" ? "bg-[#eeebe7]" : "bg-[#232220]")}>
                <span className={cn("h-9 w-3 shrink-0 rounded", option === "light" ? "bg-[#d7d1ca]" : "bg-[#48433f]")} />
                <span className={cn("grid h-9 flex-1 content-center gap-1 rounded px-2", option === "light" ? "bg-[#fcfaf7]" : "bg-[#35312f]")}>
                  <span className={cn("h-1 w-1/2 rounded", option === "light" ? "bg-[#56504a]" : "bg-[#cfcbc3]")} />
                  <span className={cn("h-1 w-3/4 rounded", option === "light" ? "bg-[#d7d1ca]" : "bg-[#77716b]")} />
                </span>
              </span>
              <span className="flex min-h-10 items-center gap-2 px-3 text-sm font-medium">
                <Icon size={15} aria-hidden="true" />
                {option === "light" ? "Light" : "Dark"}
                {selected && <Check size={15} aria-hidden="true" className="ml-auto" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
