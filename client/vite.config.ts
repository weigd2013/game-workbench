import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import wasm from 'vite-plugin-wasm'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), wasm()],
  assetsInclude: ['**/*.wasm'],
  server: {
    port: 5173,
    fs: {
      allow: ['..'] // 允许访问 sql.js 的 WASM 文件
    }
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          blockly: ['blockly'],
          sql: ['sql.js']
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['sql.js']
  }
})