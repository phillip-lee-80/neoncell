import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => ({
  plugins: [vue()],
  base: command === 'build' ? '/neoncell/' : '/',
  server: {
    port: 5173,
    open: true
  }
}))
