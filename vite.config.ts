import { defineConfig } from "vite";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import compression from "vite-plugin-compression";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    // gzip only
    compression({
      algorithm: "gzip",
      ext: ".gz",
      threshold: 10240,
    }),
  ],
  build: {
    target: "es2018",
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        mac: resolve(__dirname, "src/mac/index.ts"),
        win: resolve(__dirname, "src/win/index.ts"),
      },
      name: "appi",
      formats: ["es"],
    },
    rollupOptions: {
      external: ["child_process", "fs", "path", "regedit"],
      output: {
        format: "es",
        entryFileNames: "[name].js",
      },
    },
    sourcemap: false,
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      format: {
        comments: false,
      },
    },
    // 调整打包提示阈值
    chunkSizeWarningLimit: 1000,
  },
});
