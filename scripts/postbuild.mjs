// GitHub Pages has no SPA fallback: serve index.html for unknown paths via 404.html
import { copyFileSync } from 'node:fs'
copyFileSync('dist/index.html', 'dist/404.html')
console.log('Created dist/404.html (SPA fallback)')
