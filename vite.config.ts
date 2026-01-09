import { defineConfig } from 'vite';
import { resolve } from 'path';
import compression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    // gzip only
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 10240,
    }),
  ],
  build: {
    target: 'es2018',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'appi',
      fileName: 'index',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['child_process', 'fs', 'path'],
      output: {
        format: 'es',
        entryFileNames: 'index.js',
        inlineDynamicImports: true,
      },
    },
    sourcemap: false,
    minify: 'terser',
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

