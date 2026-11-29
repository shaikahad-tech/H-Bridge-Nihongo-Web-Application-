/**
 * Shared setup for UI tests (files that declare `// @vitest-environment jsdom`).
 * Import it first: `import { axeCheck } from "@/test/ui";`
 */
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, expect } from "vitest";

afterEach(() => cleanup());

// jsdom has no matchMedia; framer-motion and reduced-motion hooks need one.
export function setReducedMotion(reduce: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: reduce && query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
setReducedMotion(false);

/**
 * Run axe on a rendered tree. Layout-dependent rules (colour contrast, target
 * size) can't be computed in jsdom; those are covered by the token contrast
 * audit and verified in a real browser.
 */
export async function axeCheck(container: Element) {
  const results = await axe.run(container, {
    rules: {
      "color-contrast": { enabled: false },
      "target-size": { enabled: false },
      region: { enabled: false },
    },
  });
  const summary = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
  expect(summary).toEqual([]);
}
