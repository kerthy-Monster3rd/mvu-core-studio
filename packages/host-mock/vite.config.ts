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
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/valibot")) {
            return "vendor-valibot";
          }
          if (id.includes("/packages/plugins/")) {
            return "mvu-plugins";
          }
          return undefined;
        },
      },
    },
  },
});
