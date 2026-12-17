import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["packages/**/*.test.{ts,tsx}"],
    environment: "node",
    globals: false,
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
      include: ["packages/**/src/**/*.{ts,tsx}"],
      exclude: ["**/*.test.{ts,tsx}", "**/types.ts", "**/dist/**"],
      thresholds: {
        lines: 78,
        functions: 76,
        branches: 64,
        statements: 76,
      },
    }
  }
});
