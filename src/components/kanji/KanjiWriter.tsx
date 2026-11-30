"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play, RotateCcw, PenLine, Eye, Lightbulb, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

const SIZE = 320;

export interface StrokeData {
  /** One SVG path per stroke, in stroke order, in a `viewBox`-sized box. */
  strokes: string[];
  /** Source box edge (KanjiVG is 109). */
  viewBox?: number;
}

type Mode = "watch" | "practice";
type Pt = { x: number; y: number };

/**
 * Kanji writing pad with real stroke order (KanjiVG).
 *
 * Two modes:
 * • Watch — animated playback, stroke by stroke, in the correct order,
 * each stroke drawn along its own path.
 * • Practice — draw each stroke yourself. The pad samples points along the
 * expected path and grades direction and shape, only advancing
 * when the stroke is close enough.
 *
 * Resolution order so every kanji works: the `strokeData` prop (from our DB),
 * then a client-side KanjiVG fetch, then the plain tracing pad.
 */
export function KanjiWriter({
  literal,
  strokeCount,
  strokeData,
}: {
  literal: string;
  strokeCount: number;
  strokeData?: StrokeData | null;
}) {
  const [data, setData] = useState<StrokeData | null>(strokeData ?? null);
  const [loading, setLoading] = useState(!strokeData);
  const [mode, setMode] = useState<Mode>("watch");

  // Fallback: pull the SVG straight from KanjiVG if our DB isn't populated yet.
  useEffect(() => {
    if (strokeData || data) return;
    let cancelled = false;
    (async () => {
      try {
        const code = literal.codePointAt(0)!.toString(16).padStart(5, "0");
        const r = await fetch(`https://cdn.jsdelivr.net/npm/@madcat/kanjivg@5.0.0/dist/main/${code}.svg`);
        if (!r.ok) throw new Error();
        const svg = await r.text();
        const strokes = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]!);
        if (!cancelled && strokes.length) setData({ strokes, viewBox: 109 });
      } catch {
        /* falls through to the tracing pad */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [literal, strokeData, data]);

  if (loading) {
    return (
      <div
        className="flex items-center justify-center rounded-lg border border-border bg-card"
        style={{ width: SIZE, height: SIZE }}
      >
        <Loader2 className="animate-spin text-muted-foreground" size={22} />
      </div>
    );
  }

  if (!data?.strokes.length) return <TracePad literal={literal} strokeCount={strokeCount} />;

  return (
    <div className="w-full max-w-[340px]">
      <div className="mb-3 flex gap-2">
        <ModeTab
          active={mode === "watch"}
          onClick={() => setMode("watch")}
          icon={<Eye size={14} strokeWidth={2.5} />}
        >
          Watch
        </ModeTab>
        <ModeTab
          active={mode === "practice"}
          onClick={() => setMode("practice")}
          icon={<PenLine size={14} strokeWidth={2.5} />}
        >
          Practice
        </ModeTab>
      </div>
      {mode === "watch" ? (
        <WatchMode key={literal} data={data} />
      ) : (
        <PracticeMode key={literal} data={data} />
      )}
    </div>
  );
}

function ModeTab({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 font-display text-[length:var(--text-sm)] font-semibold transition-all duration-base ease-standard",
        active ? "bg-accent text-accent-foreground shadow-sm" : "bg-card hover:bg-surface-1",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ── Shared frame ───────────────────────────────────────────────────────── */

function Grid({ box }: { box: number }) {
  const h = box / 2;
  return (
    <g
      stroke="var(--color-border)"
      strokeWidth={box / 200}
      strokeDasharray={`${box / 60} ${box / 50}`}
      fill="none"
    >
      <line x1={h} y1={0} x2={h} y2={box} />
      <line x1={0} y1={h} x2={box} y2={h} />
      <line x1={0} y1={0} x2={box} y2={box} strokeOpacity={0.45} />
      <line x1={box} y1={0} x2={0} y2={box} strokeOpacity={0.45} />
    </g>
  );
}

/** Sample evenly spaced points along an SVG path — the grading reference. */
function samplePath(d: string, n = 16): Pt[] {
  if (typeof document === "undefined") return [];
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d);
  const len = el.getTotalLength?.() ?? 0;
  if (!len) return [];
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const p = el.getPointAtLength((len * i) / n);
    pts.push({ x: p.x, y: p.y });
  }
  return pts;
}

/* ── Watch: animated stroke-order playback ───────────────────────────────── */

function WatchMode({ data }: { data: StrokeData }) {
  const box = data.viewBox ?? 109;
  const total = data.strokes.length;
  const [shown, setShown] = useState(total);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);

  const play = useCallback(() => {
    stop();
    setPlaying(true);
    setShown(0);
    let i = 0;
    const step = () => {
      i += 1;
      setShown(i);
      if (i < total) timer.current = setTimeout(step, 480);
      else setPlaying(false);
    };
    timer.current = setTimeout(step, 240);
  }, [total]);

  // SVG geometry exists only in the browser. Compute after hydration so the
  // initial server and client markup agree before showing the order marker.
  const [starts, setStarts] = useState<(Pt | null)[]>([]);
  useEffect(() => {
    setStarts(data.strokes.map((d) => samplePath(d, 2)[0] ?? null));
  }, [data.strokes]);

  return (
    <div>
      <svg
        viewBox={`0 0 ${box} ${box}`}
        width="100%"
        className="touch-none rounded-lg border border-border bg-card"
      >
        <Grid box={box} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}>
          {data.strokes.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke={i < shown ? "var(--color-foreground)" : "var(--color-muted)"}
              style={{ transition: "stroke 200ms ease-out" }}
            />
          ))}
        </g>
        {shown > 0 && starts[shown - 1] ? (
          <StrokeNumber n={shown} p={starts[shown - 1]!} box={box} />
        ) : null}
      </svg>

      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={play}
          disabled={playing}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold text-accent-foreground shadow-sm transition-all duration-base ease-standard hover:shadow-md disabled:opacity-50"
        >
          <Play size={14} strokeWidth={3} /> {playing ? "Playing…" : "Animate"}
        </button>
        <input
          type="range"
          min={0}
          max={total}
          value={shown}
          onChange={(e) => {
            stop();
            setPlaying(false);
            setShown(Number(e.target.value));
          }}
          aria-label="Stroke"
          className="h-2 flex-1 cursor-pointer appearance-none rounded-full border border-border bg-muted accent-accent"
        />
        <span className="w-12 text-right font-display text-[length:var(--text-sm)] font-semibold tabular-nums">
          {shown}/{total}
        </span>
      </div>
    </div>
  );
}

function StrokeNumber({ n, p, box }: { n: number; p: Pt; box: number }) {
  const r = box / 12;
  return (
    <g>
      <circle
        cx={p.x}
        cy={p.y}
        r={r}
        fill="var(--color-tertiary)"
        stroke="var(--color-border-strong)"
        strokeWidth={box / 90}
      />
      <text
        x={p.x}
        y={p.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={r * 1.25}
        fontWeight={800}
        fill="var(--color-foreground)"
      >
        {n}
      </text>
    </g>
  );
}

/* ── Practice: draw each stroke, graded against the real path ────────────── */

function dist(a: Pt, b: Pt) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Grade a drawn stroke against the expected one. Checks that it starts and ends
 * near the right ends (so backwards strokes are rejected) and that it follows
 * roughly the same course. Tolerances are scaled to the box and deliberately
 * generous — this is a learning aid, not a handwriting exam.
 */
function gradeStroke(drawn: Pt[], expected: Pt[], box: number): boolean {
  if (drawn.length < 2 || expected.length < 2) return false;
  const END_TOL = box * 0.26;
  const SHAPE_TOL = box * 0.24;

  const ds = drawn[0]!;
  const de = drawn[drawn.length - 1]!;
  const es = expected[0]!;
  const ee = expected[expected.length - 1]!;

  if (dist(ds, es) > END_TOL || dist(de, ee) > END_TOL) return false;
  // Reject a stroke drawn the wrong way round.
  if (dist(ds, ee) + dist(de, es) < dist(ds, es) + dist(de, ee)) return false;
  // Every expected point should have a drawn point near it.
  return expected.every((e) => drawn.some((d) => dist(d, e) < SHAPE_TOL));
}

function PracticeMode({ data }: { data: StrokeData }) {
  const box = data.viewBox ?? 109;
  const total = data.strokes.length;
  const svgRef = useRef<SVGSVGElement>(null);
  const [step, setStep] = useState(0);
  const [path, setPath] = useState<Pt[]>([]);
  const [wrong, setWrong] = useState(false);
  const [hint, setHint] = useState(false);
  const drawing = useRef(false);

  const samples = useMemo(() => data.strokes.map((d) => samplePath(d, 16)), [data.strokes]);
  const done = step >= total;

  const point = (e: React.PointerEvent): Pt => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * box, y: ((e.clientY - r.top) / r.height) * box };
  };

  const onDown = (e: React.PointerEvent) => {
    if (done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    setWrong(false);
    setPath([point(e)]);
  };
  const onMove = (e: React.PointerEvent) => {
    if (drawing.current) setPath((p) => [...p, point(e)]);
  };
  const onUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    const expected = samples[step] ?? [];
    if (gradeStroke(path, expected, box)) {
      setStep((s) => s + 1);
      setHint(false);
      setPath([]);
    } else {
      setWrong(true);
      setTimeout(() => {
        setPath([]);
        setWrong(false);
      }, 520);
    }
  };

  return (
    <div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${box} ${box}`}
        width="100%"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className={cn(
          "touch-none rounded-lg border bg-card",
          done ? "border-border" : wrong ? "border-accent" : "border-border",
          !done && "cursor-crosshair",
        )}
      >
        <Grid box={box} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}>
          {data.strokes.slice(0, step).map((d, i) => (
            <path key={i} d={d} stroke="var(--color-foreground)" />
          ))}
          {hint && !done && data.strokes[step] ? (
            <path d={data.strokes[step]!} stroke="var(--color-accent)" strokeOpacity={0.45} />
          ) : null}
        </g>

        {!done && samples[step]?.[0] ? (
          <StrokeNumber n={step + 1} p={samples[step]![0]!} box={box} />
        ) : null}

        {path.length > 1 ? (
          <polyline
            points={path.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke={wrong ? "var(--color-secondary)" : "var(--color-accent)"}
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
      </svg>

      <div className="mt-3 flex items-center gap-2">
        {done ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-4 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm">
            <Check size={15} strokeWidth={3} /> All {total} strokes
          </span>
        ) : (
          <span className="font-display text-[length:var(--text-sm)] font-semibold">
            Stroke {step + 1} of {total}
            {wrong ? <span className="ml-2 text-muted-foreground">try again</span> : null}
          </span>
        )}
        <button
          onClick={() => setHint((h) => !h)}
          disabled={done}
          aria-pressed={hint}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm transition-all duration-base ease-standard hover:bg-surface-1 disabled:opacity-50"
        >
          <Lightbulb size={14} strokeWidth={2.5} /> Hint
        </button>
        <button
          onClick={() => {
            setStep(0);
            setPath([]);
            setWrong(false);
            setHint(false);
          }}
          aria-label="Start over"
          className="inline-flex items-center justify-center rounded-full border border-border bg-card p-2.5 shadow-sm transition-all duration-base ease-standard hover:bg-surface-1"
        >
          <RotateCcw size={15} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

/* ── Fallback: plain tracing pad ─────────────────────────────────────────── */

function TracePad({ literal, strokeCount }: { literal: string; strokeCount: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<Pt[][]>([]);
  const [cur, setCur] = useState<Pt[]>([]);
  const [guide, setGuide] = useState(true);
  const drawing = useRef(false);

  const point = (e: React.PointerEvent): Pt => {
    const r = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * SIZE,
      y: ((e.clientY - r.top) / r.height) * SIZE,
    };
  };

  return (
    <div className="w-full max-w-[340px]">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          setCur([point(e)]);
        }}
        onPointerMove={(e) => drawing.current && setCur((p) => [...p, point(e)])}
        onPointerUp={() => {
          if (!drawing.current) return;
          drawing.current = false;
          if (cur.length > 1) setPaths((p) => [...p, cur]);
          setCur([]);
        }}
        className="touch-none cursor-crosshair rounded-lg border border-border bg-card"
      >
        <Grid box={SIZE} />
        {guide ? (
          <text
            x={SIZE / 2}
            y={SIZE / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={SIZE * 0.68}
            fontWeight={900}
            fill="var(--color-muted)"
            style={{ fontFamily: "var(--font-jp-sans)" }}
          >
            {literal}
          </text>
        ) : null}
        {[...paths, cur].map((p, i) =>
          p.length > 1 ? (
            <polyline
              key={i}
              points={p.map((q) => `${q.x},${q.y}`).join(" ")}
              fill="none"
              stroke="var(--color-foreground)"
              strokeWidth={14}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null,
        )}
      </svg>
      <div className="mt-3 flex items-center gap-2">
        <span className="font-display text-[length:var(--text-sm)] font-semibold text-muted-foreground">
          {strokeCount} strokes · tracing only
        </span>
        <button
          onClick={() => setGuide((g) => !g)}
          aria-pressed={guide}
          className="ml-auto rounded-full border border-border bg-card px-3 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm hover:bg-surface-1"
        >
          Guide
        </button>
        <button
          onClick={() => setPaths([])}
          className="rounded-full border border-border bg-card px-3 py-2 font-display text-[length:var(--text-sm)] font-semibold shadow-sm hover:bg-surface-1"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
