import { cpSync, copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const copyStaticFiles = () => ({
  name: 'copy-portfolio-static-files',
  closeBundle() {
    cpSync(resolve('assets'), resolve('dist/assets'), { recursive: true })
    copyFileSync(resolve('resume.pdf'), resolve('dist/resume.pdf'))
  },
})

export default defineConfig({ plugins: [react(), copyStaticFiles()] })
