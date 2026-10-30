import { cpSync, copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const copyStaticFiles = () => ({
  name: 'copy-portfolio-static-files',
  closeBundle() {
    cpSync(resolve('assets'), resolve('dist/assets'), { recursive: true })
    copyFileSync(resolve('Krishna_Kumar_Resume_Placement_2026 NGI.pdf'), resolve('dist/Krishna_Kumar_Resume_Placement_2026 NGI.pdf'))
  },
})

export default defineConfig({ plugins: [react(), copyStaticFiles()] })
