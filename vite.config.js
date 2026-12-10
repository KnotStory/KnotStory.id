import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages.
//  - Project site for the repo named "knotstory":  https://<user>.github.io/knotstory/  -> base '/knotstory/' (default)
//  - Custom domain knotstory.id (site served from the domain root):                     -> VITE_BASE_PATH=/
//  - Different repo name:                                                              -> VITE_BASE_PATH=/other-name/
const trimmed = (process.env.VITE_BASE_PATH ?? '/knotstory/').replace(/^\/+|\/+$/g, '')
const base = trimmed ? `/${trimmed}/` : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
