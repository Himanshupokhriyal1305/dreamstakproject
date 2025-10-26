import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: { alias: { "@": "/src" } },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: '_react/main.js',
        assetFileNames: '_react/style.css',
        chunkFileNames: `assets/[name].[ext]`,
      }
    }
  }
})