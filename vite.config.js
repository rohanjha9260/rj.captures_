import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

function swPrecachePlugin() {
  return {
    name: 'sw-precache-assets',
    closeBundle() {
      const distDir = path.resolve('dist')
      const swPath = path.join(distDir, 'sw.js')
      const assetsDir = path.join(distDir, 'assets')
      if (!fs.existsSync(swPath) || !fs.existsSync(assetsDir)) return

      const emittedAssets = fs
        .readdirSync(assetsDir)
        .filter((file) => file.endsWith('.js') || file.endsWith('.css'))
        .sort()
        .map((file) => `/assets/${file}`)

      const shellAssets = [
        '/',
        '/index.html',
        '/manifest.webmanifest',
        '/images/logo.webp?v=3',
        '/favicon.png?v=3',
        ...emittedAssets,
      ]

      const hash = crypto.createHash('sha256')
      for (const assetUrl of shellAssets) {
        const cleanRel = (assetUrl === '/' ? 'index.html' : assetUrl.split('?')[0].replace(/^\/+/, ''))
        const filePath = path.join(distDir, cleanRel)
        if (fs.existsSync(filePath)) {
          hash.update(cleanRel)
          hash.update(fs.readFileSync(filePath))
        }
      }
      const cacheName = `rj-captures-${hash.digest('hex').slice(0, 12)}`

      const swContent = fs.readFileSync(swPath, 'utf8')
      const updated = swContent
        .replace(/const CACHE_NAME = ['"][^'"]+['"]/, `const CACHE_NAME = '${cacheName}'`)
        .replace(
          /const SHELL_ASSETS = \[[\s\S]*?\]/,
          `const SHELL_ASSETS = ${JSON.stringify(shellAssets, null, 2)}`
        )
      fs.writeFileSync(swPath, updated, 'utf8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), swPrecachePlugin()],
})
