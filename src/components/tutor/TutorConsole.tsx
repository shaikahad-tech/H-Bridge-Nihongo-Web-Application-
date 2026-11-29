"use client";

import { useRef, useState } from "react";
import { Sparkles, CornerDownLeft, BookOpen, Languages, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";

export interface TutorTopic {
  itemType: "KANJI" | "GRAMMAR";
  itemRef: string;
  label: string;
  sub: string;
}

interface Msg {
  role: "user" | "assistant";
  text: string;
  grounded?: boolean;
  provider?: string;
}

const ACTIONS: { kind: string; label: string }[] = [
  { kind: "EXPLAIN", label: "Explain this" },
  { kind: "EXAMPLES", label: "Give examples" },
  { kind: "WHY_USED", label: "Why is it used?" },
  { kind: "SIMPLER", label: "Make it simpler" },
  { kind: "HARDER", label: "Go deeper" },
];

/**
 * The full-page tutor. The panel (✦ in the top bar) is for asking about the
 * thing you're already looking at; this is for sitting down with a topic on
 * purpose. Both post to the same grounded endpoint, so answers are identical —
 * only the entry point differs.
 */
export function TutorConsole({ topics, level }: { topics: TutorTopic[]; level: string }) {
  const [topic, setTopic] = useState<TutorTopic | undefined>(topics[0]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function send(kind: string, text?: string) {
    const shown = text ?? ACTIONS.find((a) => a.kind === kind)?.label ?? kind;
    setMessages((m) => [...m, { role: "user", text: shown }]);
    setLoading(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          message: text,
          itemType: topic?.itemType,
          itemRef: topic?.itemRef,
          level,
        }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: data.text ?? "…",
          grounded: data.grounded,
          provider: data.provider,
        },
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
      requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 9e6, behavior: "smooth" }));
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Topic picker */}
      <aside className="lg:col-span-4">
        <div className="surface p-4">
          <div className="eyebrow mb-3">Choose a topic</div>
          <ul className="max-h-[460px] space-y-1.5 overflow-y-auto">
            {topics.map((t) => (
              <li key={`${t.itemType}:${t.itemRef}`}>
                <button
                  onClick={() => {
                    setTopic(t);
                    setMessages([]);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors",
                    topic?.itemRef === t.itemRef && topic?.itemType === t.itemType
                      ? "border-accent bg-accent-soft"
                      : "border-border hover:bg-muted",
                  )}
                >
                  {t.itemType === "KANJI" ? (
                    <span className="jp-serif text-[length:var(--text-xl)] leading-none">
                      {t.label}
                    </span>
                  ) : (
                    <Languages size={16} className="shrink-0 text-muted-foreground" />
                  )}
                  <span className="min-w-0">
                    {t.itemType === "GRAMMAR" ? (
                      <span className="jp block truncate text-[length:var(--text-sm)] font-semibold">
                        {t.label}
                      </span>
                    ) : null}
                    <span className="block truncate text-[length:var(--text-xs)] text-muted-foreground">
                      {t.sub}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Conversation */}
      <section className="lg:col-span-8">
        <div className="surface flex h-[560px] flex-col">
          <header className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Sparkles size={16} className="text-accent" />
            <span className="text-[length:var(--text-sm)] font-semibold">Tutor</span>
            {topic ? (
              <span className="jp truncate text-[length:var(--text-xs)] text-muted-foreground">
                · {topic.label}
              </span>
            ) : null}
            {messages.length ? (
              <button
                onClick={() => setMessages([])}
                className="ml-auto inline-flex items-center gap-1 text-[length:var(--text-xs)] text-muted-foreground hover:text-foreground"
              >
                <Trash2 size={12} /> Clear
              </button>
            ) : null}
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <BookOpen size={26} className="mb-3 text-muted-foreground" />
                <p className="max-w-xs text-[length:var(--text-sm)] text-muted-foreground">
                  Pick a topic, then use a quick action or ask anything. Answers are grounded in
                  this app&apos;s content graph, not invented.
                </p>
              </div>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[85%] rounded-lg px-3.5 py-2.5 text-[length:var(--text-sm)] leading-relaxed",
                    m.role === "user"
                      ? "ml-auto bg-accent text-[color:var(--color-accent-foreground)]"
                      : "bg-muted text-foreground",
                  )}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  {m.role === "assistant" && m.provider ? (
                    <p className="mt-2 text-[length:var(--text-2xs)] text-muted-foreground">
                      {m.grounded ? "grounded in the content graph" : "ungrounded"} · {m.provider}
                    </p>
                  ) : null}
                </div>
              ))
            )}
            {loading ? (
              <div className="max-w-[85%] rounded-lg bg-muted px-3.5 py-2.5">
                <Sparkles size={14} className="animate-pulse text-accent" />
              </div>
            ) : null}
          </div>

          <div className="border-t border-border p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {ACTIONS.map((a) => (
                <button
                  key={a.kind}
                  disabled={loading || !topic}
                  onClick={() => send(a.kind)}
                  className="rounded-full border border-border px-3 py-1 text-[length:var(--text-xs)] hover:bg-muted disabled:opacity-50"
                >
                  {a.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!input.trim() || loading) return;
                const t = input.trim();
                setInput("");
                send("EXPLAIN", t);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about this topic…"
                className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-[length:var(--text-sm)] outline-none placeholder:text-muted-foreground focus:border-border"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent shadow-sm px-3.5 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] hover:shadow-md disabled:opacity-50"
              >
                <CornerDownLeft size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
