import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ base: '/LAgora-AI-complete/', plugins: [react()], build:{ rollupOptions:{ output:{ manualChunks:{ 'vendor-react':['react','react-dom'], 'vendor-markdown':['react-markdown','remark-gfm'] }}}} })
