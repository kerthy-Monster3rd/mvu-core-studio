import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin, transformWithEsbuild } from "vite";

const currentDir = dirname(fileURLToPath(import.meta.url));

function minifyEsLibPlugin(): Plugin {
  return {
    name: "mvu-minify-es-lib",
    enforce: "post",
    async generateBundle(_options, bundle) {
      for (const [fileName, output] of Object.entries(bundle)) {
        if (output.type === "chunk" && fileName.endsWith(".js")) {
          const result = await transformWithEsbuild(output.code, fileName, {
            loader: "js",
            minify: true,
            target: "es2022",
          });
          output.code = result.code;
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), minifyEsLibPlugin()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: false,
    lib: {
      entry: resolve(currentDir, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      output: {
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});
