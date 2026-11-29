"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play, RotateCcw, Undo2, Eye, PenLine, Check, Grid3x3 } from "lucide-react";
import { cn } from "@/lib/cn";
import { KANA_STROKES } from "@/lib/content/data/kana-strokes";

const BOX = 109; // KanjiVG coordinate box
const SIZE = 300; // maximum pad width

type Mode = "watch" | "write" | "practice";
type Pt = { x: number; y: number };

/**
 * Kana writing pad with real KanjiVG stroke order and a smooth ink brush.
 *
 *  • Watch    — animated stroke-by-stroke playback in correct order.
 *  • Write    — trace the faint model with a smooth, pressure/velocity brush.
 *  • Practice — draw each stroke; graded against the real path, advancing only
 *               when the stroke is close enough (direction + shape).
 *
 * The ink is drawn on a <canvas> with rounded, pressure-sensitive strokes over an <svg> guide layer (grid + faint glyph +
 * stroke-order hints). Coordinates are kept in the 109-box so grading lines up
 * with KanjiVG and the pad is resolution-independent.
 */
export function KanaWriter({ literal }: { literal: string; romaji?: string }) {
  const data = KANA_STROKES[literal] ?? null;
  const [mode, setMode] = useState<Mode>("watch");

  if (!data) {
    return (
      <div
        className="flex items-center justify-center rounded-lg border border-border bg-card text-muted-foreground"
        style={{ width: SIZE, height: SIZE }}
      >
        No stroke data
      </div>
    );
  }

  return (
    <div className="w-full">
      <div role="group" aria-label="Writing mode" className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-surface-1 p-1">
        <ModeTab active={mode === "watch"} onClick={() => setMode("watch")} icon={<Eye size={14} />}>
          Watch
        </ModeTab>
        <ModeTab active={mode === "write"} onClick={() => setMode("write")} icon={<PenLine size={14} />}>
          Write
        </ModeTab>
        <ModeTab
          active={mode === "practice"}
          onClick={() => setMode("practice")}
          icon={<Grid3x3 size={14} />}
        >
          Practice
        </ModeTab>
      </div>

      {mode === "watch" ? (
        <Watch key={literal} strokes={data.strokes} />
      ) : (
        <Ink key={`${literal}-${mode}`} strokes={data.strokes} graded={mode === "practice"} />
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
        "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-1 text-xs font-semibold transition-colors motion-reduce:transition-none",
        active
          ? "bg-card text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ── Shared: the practice-square grid ──────────────────────────────────────── */
function Grid() {
  const h = BOX / 2;
  return (
    <g
      stroke="var(--color-border)"
      strokeWidth={BOX / 220}
      strokeDasharray={`${BOX / 55} ${BOX / 45}`}
      fill="none"
    >
      <line x1={h} y1={0} x2={h} y2={BOX} />
      <line x1={0} y1={h} x2={BOX} y2={h} />
      <line x1={0} y1={0} x2={BOX} y2={BOX} strokeOpacity={0.4} />
      <line x1={BOX} y1={0} x2={0} y2={BOX} strokeOpacity={0.4} />
    </g>
  );
}

/** Evenly sample points along an SVG path (grading reference / start markers). */
function samplePath(d: string, n = 18): Pt[] {
  if (typeof document === "undefined") return [];
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d);
  const len = el.getTotalLength?.() ?? 0;
  if (!len) return [];
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) out.push(el.getPointAtLength((len * i) / n));
  return out;
}

/* ── Watch: animated stroke-order playback ─────────────────────────────────── */
function Watch({ strokes }: { strokes: string[] }) {
  const total = strokes.length;
  const [shown, setShown] = useState(total);
  const [drawFrac, setDrawFrac] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const raf = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lengths = useMemo(
    () =>
      strokes.map((d) => {
        if (typeof document === "undefined") return 0;
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("d", d);
        return el.getTotalLength?.() ?? 0;
      }),
    [strokes],
  );
  const starts = useMemo(() => strokes.map((d) => samplePath(d, 2)[0] ?? null), [strokes]);

  const stop = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    if (timer.current) clearTimeout(timer.current);
  }, []);
  useEffect(() => stop, [stop]);

  const play = useCallback(() => {
    stop();
    setPlaying(true);
    let i = 0;
    setShown(0);
    setDrawFrac(0);
    const animateStroke = () => {
      setShown(i);
      setDrawFrac(0);
      const dur = Math.min(1000, Math.max(220, (lengths[i] || 50) * 7)) * (slow ? 1.65 : 1);
      const start = performance.now();
      const tick = (now: number) => {
        const f = Math.min(1, (now - start) / dur);
        setDrawFrac(f * f * (3 - 2 * f));
        if (f < 1) raf.current = requestAnimationFrame(tick);
        else {
          i += 1;
          if (i < total) timer.current = setTimeout(animateStroke, 180);
          else {
            setShown(total);
            setDrawFrac(1);
            setPlaying(false);
          }
        }
      };
      raf.current = requestAnimationFrame(tick);
    };
    timer.current = setTimeout(animateStroke, 150);
  }, [total, stop, lengths, slow]);

  return (
    <div>
      <p className="mb-2 text-xs text-muted-foreground">Follow the numbered starting point and watch the direction.</p>
      <svg role="img" aria-label="Kana stroke order" viewBox={`0 0 ${BOX} ${BOX}`} className="mx-auto block w-full max-w-[300px] rounded-xl border border-border bg-card">
        <Grid />
        <g fill="none" stroke="var(--color-foreground)" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, i) => {
            const len = lengths[i] || 1;
            if (i < shown) return <path key={i} d={d} />;
            if (i > shown || drawFrac === 0) return <path key={i} d={d} opacity={0.12} />;
            return <path key={i} d={d} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - drawFrac)} />;
          })}
        </g>
        {shown < total && starts[shown] ? <StrokeNumber n={shown + 1} p={starts[shown]!} /> : null}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={play} disabled={playing}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-50">
          <Play size={14} aria-hidden="true" /> {playing ? "Playing…" : "Play strokes"}
        </button>
        <button type="button" aria-pressed={slow} disabled={playing} onClick={() => setSlow(value => !value)}
          className={cn("min-h-10 rounded-lg border border-border px-2.5 text-xs disabled:opacity-50", slow && "bg-surface-1 font-semibold")}>Slow</button>
        <button type="button" disabled={playing} onClick={() => {
          setShown(value => value >= total ? 1 : value + 1);
          setDrawFrac(0);
        }} className="min-h-10 rounded-lg border border-border px-2.5 text-xs disabled:opacity-50">Step</button>
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {shown < total ? `${shown + Number(playing)}/${total}` : `${total} ${total === 1 ? "stroke" : "strokes"}`}
        </span>
      </div>
    </div>
  );
}

function StrokeNumber({ n, p }: { n: number; p: Pt }) {
  const r = BOX / 23;
  return (
    <g>
      <circle cx={p.x} cy={p.y} r={r} fill="var(--color-accent)" />
      <text
        x={p.x}
        y={p.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={r * 1.2}
        fontWeight={700}
        fill="var(--color-accent-foreground)"
      >
        {n}
      </text>
    </g>
  );
}

/* ── Ink: smooth brush over a guide (Write = free, Practice = graded) ───────── */
function dist(a: Pt, b: Pt) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pathLen(pts: Pt[]): number {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += dist(pts[i - 1]!, pts[i]!);
  return l;
}

/** Resample a polyline to n+1 evenly spaced points by arc length. */
function resample(pts: Pt[], n: number): Pt[] {
  if (pts.length < 2) return pts;
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1]! + dist(pts[i - 1]!, pts[i]!));
  const total = cum[cum.length - 1]!;
  if (total === 0) return pts;
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const target = (total * i) / n;
    let j = 1;
    while (j < cum.length && cum[j]! < target) j++;
    const j0 = j - 1;
    const j1 = Math.min(j, pts.length - 1);
    const seg = (cum[j1]! - cum[j0]!) || 1;
    const t = (target - cum[j0]!) / seg;
    out.push({
      x: pts[j0]!.x + (pts[j1]!.x - pts[j0]!.x) * t,
      y: pts[j0]!.y + (pts[j1]!.y - pts[j0]!.y) * t,
    });
  }
  return out;
}

function minDistToSet(p: Pt, set: Pt[]): number {
  let m = Infinity;
  for (const q of set) {
    const d = dist(p, q);
    if (d < m) m = d;
  }
  return m;
}

/**
 * Grade a drawn stroke against the expected one.
 *
 * A stroke is accepted only if it (1) starts and ends near the right ends and
 * runs the right direction, (2) COVERS the expected path — every expected point
 * has a drawn point near it, and (3) STAYS ON the path — every drawn point is
 * near the expected path, which rejects scribbles and stray loops, and (4) has a
 * comparable length. Tolerances are forgiving enough for finger drawing but no
 * longer pass a random scribble. Points are in the 109 box.
 */
function gradeStroke(drawnRaw: Pt[], expectedRaw: Pt[]): string | null {
  if (drawnRaw.length < 2) return "Draw the full stroke in one motion.";
  if (expectedRaw.length < 2) return "This stroke could not be checked. Try it in Write mode.";
  const N = 26;
  const drawn = resample(drawnRaw, N);
  const exp = resample(expectedRaw, N);
  const END = BOX * 0.2; // ~22 in the 109 box
  const ON = BOX * 0.17; // ~18: how far ink may sit from the ideal path

  const ds = drawn[0]!;
  const de = drawn[N]!;
  const es = exp[0]!;
  const ee = exp[N]!;

  // Reject a stroke drawn the wrong way round.
  if (dist(ds, ee) + dist(de, es) < dist(ds, es) + dist(de, ee)) return "Trace in the opposite direction.";
  if (dist(ds, es) > END) return "Start closer to the numbered point.";
  if (dist(de, ee) > END) return "Follow the stroke through to its end.";

  // Coverage: the whole expected path must be traced.
  for (const e of exp) if (minDistToSet(e, drawn) > ON) return "Trace the whole shape of this stroke.";
  // On-path: the ink must not wander off the expected path (rejects scribbles).
  for (const d of drawn) if (minDistToSet(d, exp) > ON) return "Keep the stroke closer to the guide.";

  // Comparable length — a scribble or a stray loop is far longer than the model.
  const ld = pathLen(drawn);
  const le = pathLen(exp);
  if (le > 0 && (ld > le * 1.6 || ld < le * 0.55)) return "Match the length of the model stroke.";

  return null;
}

type BrushPoint = Pt & { width: number; time: number };

function paintStroke(ctx: CanvasRenderingContext2D, points: BrushPoint[]) {
  const first = points[0];
  if (!first) return;
  if (points.length === 1) {
    ctx.beginPath();
    ctx.arc(first.x, first.y, first.width / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  const midpoint = (a: Pt, b: Pt) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  let start: Pt = first;
  for (let i = 1; i < points.length; i++) {
    const previous = points[i - 1]!;
    const next = points[i]!;
    const end = midpoint(previous, next);
    ctx.beginPath();
    ctx.lineWidth = (previous.width + next.width) / 2;
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(previous.x, previous.y, end.x, end.y);
    ctx.stroke();
    start = end;
  }
  // The final segment reaches the pointer while the main curve stays smooth.
  const tip = points[points.length - 1]!;
  ctx.beginPath();
  ctx.lineWidth = tip.width;
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(tip.x, tip.y);
  ctx.stroke();
}

function Ink({ strokes, graded }: { strokes: string[]; graded: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<number | null>(null);
  const committed = useRef<BrushPoint[][]>([]);
  const pending = useRef<BrushPoint[]>([]);
  const frame = useRef<number | null>(null);
  const [count, setCount] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [feedback, setFeedback] = useState("");
  const samples = useMemo(() => strokes.map(stroke => samplePath(stroke)), [strokes]);
  const done = graded && count === strokes.length;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.setTransform(canvas.width / BOX, 0, 0, canvas.height / BOX, 0, 0);
    ctx.clearRect(0, 0, BOX, BOX);
    const ink = getComputedStyle(canvas).color;
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of committed.current) paintStroke(ctx, stroke);
    paintStroke(ctx, pending.current);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => {
      observer.disconnect();
      theme.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [draw]);

  function redraw() {
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      draw();
    });
  }

  function collect(events: PointerEvent[], canvas: HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    for (const event of events) {
      const point = { x: (event.clientX - rect.left) * BOX / rect.width, y: (event.clientY - rect.top) * BOX / rect.height };
      const last = pending.current.at(-1);
      if (last && dist(point, last) < 0.18) continue;
      const speed = last ? dist(point, last) / Math.max(1, event.timeStamp - last.time) : 0;
      const target = event.pointerType === "pen" && event.pressure > 0
        ? 3.4 * (0.55 + 0.9 * event.pressure)
        : 3.4 - Math.min(speed * 1.35, 1.35);
      pending.current.push({ ...point, time: event.timeStamp, width: last ? 0.55 * last.width + 0.45 * target : target });
    }
  }

  function cancel(event: React.PointerEvent<HTMLCanvasElement>) {
    if (pointer.current !== event.pointerId) return;
    pointer.current = null;
    pending.current = [];
    redraw();
  }

  return (
    <div>
      <p className="mb-2 text-xs text-muted-foreground">
        {graded ? "Draw each stroke in order. Turn off the guide to try from memory." : "Trace the shape or switch off the guide and draw freely."}
      </p>
      <div className={cn("relative mx-auto aspect-square rounded-xl border bg-card", feedback ? "border-danger" : "border-border")} style={{ maxWidth: SIZE }}>
        <svg viewBox={`0 0 ${BOX} ${BOX}`} aria-hidden="true" className="block h-full w-full">
          <Grid />
          {showGuide && <g fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
            {strokes.map((stroke, index) => (!graded || index >= count) &&
              <path key={index} d={stroke} opacity={graded && index === count ? 0.32 : 0.16} />,
            )}
          </g>}
          {graded && showGuide && !done && samples[count]?.[0] && <StrokeNumber n={count + 1} p={samples[count]![0]!} />}
        </svg>
        <canvas
          ref={canvasRef}
          aria-label={graded ? "Stroke practice drawing pad" : "Free writing drawing pad"}
          onPointerDown={event => {
            if (done || pointer.current !== null || event.button !== 0) return;
            pointer.current = event.pointerId;
            event.currentTarget.setPointerCapture(event.pointerId);
            setFeedback("");
            collect([event.nativeEvent], event.currentTarget);
            redraw();
          }}
          onPointerMove={event => {
            if (pointer.current !== event.pointerId) return;
            const events = event.nativeEvent.getCoalescedEvents?.();
            collect(events?.length ? events : [event.nativeEvent], event.currentTarget);
            redraw();
          }}
          onPointerUp={event => {
            if (pointer.current !== event.pointerId) return;
            collect([event.nativeEvent], event.currentTarget);
            pointer.current = null;
            const stroke = pending.current;
            pending.current = [];
            const message = graded ? gradeStroke(stroke, samples[committed.current.length] ?? []) : null;
            if (message) setFeedback(message);
            else if (stroke.length) {
              committed.current.push(stroke);
              setCount(committed.current.length);
            }
            redraw();
          }}
          onPointerCancel={cancel}
          onLostPointerCapture={cancel}
          className={cn("absolute inset-0 h-full w-full touch-none select-none rounded-xl text-foreground", !done && "cursor-crosshair")}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <button type="button" aria-pressed={showGuide} onClick={() => setShowGuide(value => !value)}
          className={cn("inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs", showGuide && "bg-surface-1 font-semibold")}>
          <Eye size={13} aria-hidden="true" /> Guide
        </button>
        <button type="button" disabled={!count} onClick={() => {
          committed.current.pop();
          setCount(committed.current.length);
          setFeedback("");
          redraw();
        }} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs disabled:opacity-40">
          <Undo2 size={13} aria-hidden="true" /> Undo
        </button>
        <button type="button" disabled={!count && !feedback} onClick={() => {
          pointer.current = null;
          pending.current = [];
          committed.current = [];
          setCount(0);
          setFeedback("");
          redraw();
        }} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs disabled:opacity-40">
          <RotateCcw size={13} aria-hidden="true" /> Clear
        </button>
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {done ? <span className="inline-flex items-center gap-1 text-success"><Check size={14} aria-hidden="true" /> Complete</span> : graded ? `${count}/${strokes.length}` : `${count} drawn`}
        </span>
      </div>
      {graded && <p role="status" className={cn("mt-1 min-h-5 text-xs", feedback ? "text-danger" : "text-muted-foreground")}>
        {feedback || (done ? "All strokes accepted." : `Stroke ${count + 1} of ${strokes.length}`)}
      </p>}
    </div>
  );
}
