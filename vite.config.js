import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A relative base makes the built files point at ./assets/... instead of an
// absolute path, so the same build works at wedding.jxy0313.com/ and at
// jslim0112.github.io/wedding/ alike. Safe because this is a single page with no
// routes; if the site ever grows sub-pages (/rsvp, /gallery), switch this to an
// absolute path matching where it is served, or those pages load blank.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
