import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const raw = process.env.VITE_BASE_PATH || "./";
const normalizedBase = raw.endsWith("/") ? raw : `${raw}/`;

export default defineConfig({
  base: normalizedBase,
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
