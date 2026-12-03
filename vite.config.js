import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' 로 두면 GitHub Pages의 어떤 경로(사용자 페이지/저장소 페이지)에 올려도 동작합니다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
