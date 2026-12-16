import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // the second, build-time-only pass (see scripts/prerender.js) doesn't need the images
  build: { copyPublicDir: !isSsrBuild },
  ssr: { noExternal: ['react-router-hash-link', 'react-responsive'] },
}))
