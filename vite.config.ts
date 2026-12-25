import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'sb-34d2rvpffgg4.vercel.run',
    ],
  },
})
