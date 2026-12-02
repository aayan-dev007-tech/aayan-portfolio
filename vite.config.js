import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The GitHub repository should be named "aayan-portfolio".
// If you choose a different repository name, update this path.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/aayan-portfolio/' : '/',
})