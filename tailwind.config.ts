import type { Config } from "tailwindcss";

/**
 * Tailwind is a thin convenience layer. The real design system lives in
 * `src/styles/tokens.css` as CSS custom properties (the single source of truth);
 * Tailwind maps semantic names onto those variables so utilities and
 * hand-written component CSS never drift apart.
 *
 * Vocabulary follows the Apple/HIG system: background/foreground/card,
 * surface levels 0–3, hairline borders, and a single chromatic accent.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        card: "var(--color-card)",
        input: "var(--color-input)",
        muted: "var(--color-muted)",
        "muted-foreground": "var(--color-muted-foreground)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        ring: "var(--color-ring)",

        /* Surface levels — depth by tone, not shadow. */
        "surface-0": "var(--surface-0)",
        "surface-1": "var(--surface-1)",
        "surface-2": "var(--surface-2)",
        "surface-3": "var(--surface-3)",

        accent: "var(--color-accent)",
        "accent-foreground": "var(--color-accent-foreground)",
        "accent-soft": "var(--color-accent-soft)",
        "accent-hover": "var(--color-accent-hover)",
        /* H-Bridge brand green — progress and attainment. */
        progress: "var(--color-progress)",
        "progress-soft": "var(--color-progress-soft)",
        link: "var(--color-link)",

        secondary: "var(--color-secondary)",
        "secondary-soft": "var(--color-secondary-soft)",
        tertiary: "var(--color-tertiary)",
        "tertiary-soft": "var(--color-tertiary-soft)",
        quaternary: "var(--color-quaternary)",
        "quaternary-soft": "var(--color-quaternary-soft)",

        success: "var(--color-success)",
        "success-soft": "var(--color-success-soft)",
        warning: "var(--color-warning)",
        "warning-soft": "var(--color-warning-soft)",
        danger: "var(--color-danger)",
        "danger-soft": "var(--color-danger-soft)",
        info: "var(--color-info)",
        "info-soft": "var(--color-info-soft)",

        /* JLPT finish swatches */
        n5: "var(--color-n5)",
        "n5-ink": "var(--color-n5-ink)",
        n4: "var(--color-n4)",
        "n4-ink": "var(--color-n4-ink)",
        n3: "var(--color-n3)",
        "n3-ink": "var(--color-n3-ink)",
        n2: "var(--color-n2)",
        "n2-ink": "var(--color-n2-ink)",
        n1: "var(--color-n1)",
        "n1-ink": "var(--color-n1-ink)",

        /* Legacy aliases — being swept out; do not use in new code. */
        paper: "var(--color-background)",
        "paper-raised": "var(--color-card)",
        "paper-sunken": "var(--color-muted)",
        ink: "var(--color-foreground)",
        "ink-soft": "var(--color-ink-soft)",
        "ink-muted": "var(--color-muted-foreground)",
        "ink-faint": "var(--color-ink-faint)",
        line: "var(--color-border)",
        "line-strong": "var(--color-border-strong)",
        indigo: "var(--color-accent)",
        "indigo-soft": "var(--color-accent-soft)",
        vermilion: "var(--color-vermilion)",
        matcha: "var(--color-matcha)",
        gold: "var(--color-gold)",
        sky: "var(--color-sky)",
      },
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-sans)",
        jp: "var(--font-jp-sans)",
        "jp-serif": "var(--font-jp-sans)",
        serif: "var(--font-display)",
        mono: "var(--font-mono)",
      },
      fontSize: {
        "2xs": ["var(--text-2xs)", { lineHeight: "1.33" }],
        xs: ["var(--text-xs)", { lineHeight: "1.33" }],
        sm: ["var(--text-sm)", { lineHeight: "1.43" }],
        base: ["var(--text-base)", { lineHeight: "1.47" }],
        md: ["var(--text-md)", { lineHeight: "1.4" }],
        lg: ["var(--text-lg)", { lineHeight: "1.24" }],
        xl: ["var(--text-xl)", { lineHeight: "1.17" }],
        "2xl": ["var(--text-2xl)", { lineHeight: "1.14" }],
        "3xl": ["var(--text-3xl)", { lineHeight: "1.13" }],
        "4xl": ["var(--text-4xl)", { lineHeight: "1.2" }],
        "5xl": ["var(--text-5xl)", { lineHeight: "1.07" }],
        display: ["var(--text-display)", { lineHeight: "1.05" }],
      },
      letterSpacing: {
        display: "var(--tracking-display)",
        tight: "var(--tracking-tight)",
        normal: "var(--tracking-normal)",
        wide: "var(--tracking-wide)",
      },
      borderRadius: {
        xs: "var(--radius-xs)",
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius-md)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
        full: "var(--radius-full)",
      },
      borderWidth: {
        DEFAULT: "1px",
        hairline: "1px",
        /* Legacy names flattened to hairline so stragglers degrade gracefully. */
        chunky: "1px",
        2: "1px",
        3: "1px",
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        nav: "var(--shadow-nav)",
        focus: "var(--shadow-focus)",
        none: "none",
        /* Legacy — flattened onto the soft scale. */
        pop: "var(--shadow-sm)",
        "pop-hover": "var(--shadow-md)",
        "pop-active": "var(--shadow-xs)",
        "pop-lg": "var(--shadow-lg)",
        sticker: "var(--shadow-sm)",
        "sticker-pink": "var(--shadow-sm)",
        e1: "var(--shadow-sm)",
        e2: "var(--shadow-md)",
        e3: "var(--shadow-lg)",
      },
      spacing: {
        13: "52px",
        19: "76px",
        30: "120px",
        36: "144px",
      },
      maxWidth: {
        prose: "68ch",
        reader: "42rem",
        content: "var(--content-max)",
      },
      transitionTimingFunction: {
        standard: "var(--ease-standard)",
        emphasized: "var(--ease-emphasized)",
        out: "var(--ease-out)",
        /* Legacy — no longer overshoots, by design. */
        bounce: "var(--ease-emphasized)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "250ms",
        slow: "400ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.98)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        /* Legacy names kept so imports don't break — now no-ops. */
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.98)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 400ms var(--ease-out) both",
        "scale-in": "scale-in 300ms var(--ease-out) both",
        marquee: "marquee 30s linear infinite",
        wiggle: "none",
        "pop-in": "scale-in 300ms var(--ease-out) both",
      },
    },
  },
  plugins: [],
};

export default config;
