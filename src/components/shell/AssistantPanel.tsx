"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X, CornerDownLeft } from "lucide-react";
import { useUI } from "@/lib/store/ui";
import { cn } from "@/lib/cn";
import { springDrawer } from "@/lib/motion";

interface Msg {
  role: "user" | "assistant";
  text: string;
  grounded?: boolean;
}

const ACTIONS: { kind: string; label: string }[] = [
  { kind: "EXPLAIN", label: "Explain this" },
  { kind: "EXAMPLES", label: "Give examples" },
  { kind: "WHY_USED", label: "Why is this used?" },
  { kind: "SIMPLER", label: "Make it simpler" },
  { kind: "HARDER", label: "Make it harder" },
];

export function AssistantPanel() {
  const open = useUI((s) => s.assistantOpen);
  const ctx = useUI((s) => s.assistantContext);
  const close = useUI((s) => s.closeAssistant);
  const reduced = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(kind: string, text?: string) {
    const userText = text ?? ACTIONS.find((a) => a.kind === kind)?.label ?? kind;
    setMessages((m) => [...m, { role: "user", text: userText }]);
    setLoading(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          message: text,
          itemType: ctx?.itemType,
          itemRef: ctx?.itemRef,
        }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.text ?? "…", grounded: data.grounded },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "The tutor is unavailable right now. Your study data is unaffected.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[color-mix(in_srgb,var(--color-ink)_30%,transparent)] md:hidden"
            onClick={close}
          />
          {/* Enters from the right and exits the same way (spatial consistency, §7). */}
          <motion.aside
            initial={reduced ? { opacity: 0 } : { x: "100%" }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: "100%" }}
            transition={springDrawer}
            className="material-raised fixed inset-y-0 right-0 z-40 flex w-full max-w-[var(--assistant-width)] flex-col border-l"
          >
            <header className="flex h-[var(--header-height)] items-center gap-2 border-b border-border px-4">
              <Sparkles size={17} className="text-accent" />
              <span className="font-semibold">Tutor</span>
              <span className="jp text-[length:var(--text-2xs)] text-muted-foreground">先生</span>
              <button
                onClick={close}
                aria-label="Close tutor"
                className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X size={16} />
              </button>
            </header>

            {ctx ? (
              <div className="border-b border-border px-4 py-2 text-[length:var(--text-2xs)] text-muted-foreground">
                Context: <span className="jp font-semibold text-foreground">{ctx.label}</span>
              </div>
            ) : null}

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 ? (
                <p className="text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">
                  I’m embedded in your study flow — ask about anything on screen. I ground answers
                  in this app’s content and stay at your level.
                </p>
              ) : (
                messages.map((m, i) => (
                  <div
                    key={i}
                    className={cn(
                      "max-w-[92%] rounded-lg px-3 py-2 text-[length:var(--text-sm)] leading-relaxed",
                      m.role === "user" ? "ml-auto bg-accent-soft text-accent" : "surface-sunken",
                    )}
                  >
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    {m.grounded ? (
                      <span className="mt-1 block text-[length:var(--text-2xs)] text-muted-foreground">
                        ✓ grounded in app content
                      </span>
                    ) : null}
                  </div>
                ))
              )}
              {loading ? (
                <div className="surface-sunken max-w-[60%] animate-pulse rounded-lg px-3 py-2 text-[length:var(--text-sm)]">
                  考え中…
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-border px-3 pt-3">
              {ACTIONS.map((a) => (
                <button
                  key={a.kind}
                  onClick={() => send(a.kind)}
                  disabled={loading}
                  className="rounded-full border border-border px-2.5 py-1 text-[length:var(--text-2xs)] text-foreground hover:bg-muted disabled:opacity-50"
                >
                  {a.label}
                </button>
              ))}
            </div>
            <form
              className="flex items-center gap-2 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!input.trim()) return;
                send("EXPLAIN", input.trim());
                setInput("");
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the tutor…"
                className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-[length:var(--text-sm)] outline-none focus-visible:border-accent"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={loading || !input.trim()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-accent shadow-sm text-[color:var(--color-accent-foreground)] disabled:opacity-50"
              >
                <CornerDownLeft size={16} />
              </button>
            </form>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
