import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Absolute site URL for Open Graph tags (link previews need absolute image URLs).
// Set SITE_URL yourself, or let the host provide it: Netlify sets URL, Vercel sets VERCEL_PROJECT_PRODUCTION_URL.
const siteUrl = (
  process.env.SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) =>
    html
      .replaceAll('%SITE_URL%', siteUrl)
      .replace('<!--og:url-->', siteUrl ? `<meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />` : ''),
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin],
})
