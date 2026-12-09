import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// served from the root of https://rohayamnx.github.io/
export default defineConfig({
  base: '/',
  plugins: [react(), viteSingleFile()],
  build: { assetsInlineLimit: 100000000 },
})
