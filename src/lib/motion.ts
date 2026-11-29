import type { Transition } from "framer-motion";

/**
 * Motion presets — Playful Geometric.
 *
 * The feel is bouncy, elastic, fun: things *pop* in rather than fade, and
 * interactive elements overshoot slightly on arrival. framer-motion's
 * `bounce` maps directly onto that overshoot (0 = none, higher = springier).
 *
 * Gestures still hand off real velocity — a flick should throw the card — but
 * where the previous system deliberately avoided overshoot, this one leans in.
 */

/** Default entrance/reposition — noticeable bounce. */
export const springDefault: Transition = { type: "spring", bounce: 0.35, duration: 0.5 };

/** Small, frequent UI (press, toggle) — quick with a little kick. */
export const springSnappy: Transition = { type: "spring", bounce: 0.3, duration: 0.32 };

/** After a flick or throw — the springiest of the set. */
export const springMomentum: Transition = { type: "spring", bounce: 0.45, duration: 0.55 };

/** Panels and sheets. */
export const springDrawer: Transition = { type: "spring", bounce: 0.28, duration: 0.42 };

/** The signature entrance: scale up from small with overshoot. */
export const popIn = {
  initial: { scale: 0.85, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: springDefault,
} as const;

/** Icon wiggle on hover — 0° → 3° → -3° → 0°. */
export const wiggle = {
  rotate: [0, 3, -3, 0],
  transition: { duration: 0.4, ease: "easeInOut" },
} as const;

/**
 * Project a flick's resting point from its release velocity (exponential decay,
 * not the v²/2a textbook form). Used to decide which snap target a throw is
 * heading toward.
 */
export function project(initialVelocity: number, decelerationRate = 0.998): number {
  return ((initialVelocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Rubber-band resistance past a boundary — resist progressively, never hard-stop. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/** Press feedback — the candy-button press. */
export const pressable = {
  whileTap: { scale: 0.96 },
  transition: springSnappy,
} as const;
