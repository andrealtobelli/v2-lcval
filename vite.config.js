import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function seoFiles(site) {
  return {
    name: 'seo-files',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url><url><loc>${site}/mais-trabalhos</loc><lastmod>${today}</lastmod><priority>0.8</priority></url></urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const site = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://lcval.com.br').replace(/\/$/, '')
  return { plugins: [react(), seoFiles(site)] }
})
