import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/a4threecycle/',
  build: {
    outDir: 'docs', // 出力先を 'docs' に変更
  },
})
