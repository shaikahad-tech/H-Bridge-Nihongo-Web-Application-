import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // Next compiles JSX itself (tsconfig "jsx": "preserve"); tests need it transformed.
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "node", // UI tests opt in with `// @vitest-environment jsdom`
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
  },
});
