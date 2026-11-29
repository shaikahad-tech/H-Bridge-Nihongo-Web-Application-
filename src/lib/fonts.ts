/**
 * Apple / Human Interface type stack.
 *
 * The design system specifies SF Pro Display and SF Pro Text. Those are not
 * licensed as web fonts, so — exactly as apple.com does it — we ride the
 * platform system stack:
 *
 *  • Apple devices  → real SF Pro Display / SF Pro Text via -apple-system
 *  • Windows        → Segoe UI
 *  • Android/Linux  → Roboto, then Helvetica Neue / Arial
 *  • Japanese       → Hiragino Sans (macOS/iOS), Yu Gothic (Windows),
 *                     Noto Sans JP where installed
 *
 * No webfont is downloaded, so there is no FOUT, no layout shift, and no
 * network cost. The actual family lists live in `src/styles/tokens.css` as
 * --font-display / --font-sans / --font-jp-sans / --font-mono.
 *
 * `fontVariables` is kept as an export so the root layout keeps its shape;
 * it is now empty because the stack needs no injected CSS variables.
 */

export const fontVariables = "";
