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
        lines: 60,
        functions: 72,
        branches: 55,
        statements: 60
      }
    }
  }
});
