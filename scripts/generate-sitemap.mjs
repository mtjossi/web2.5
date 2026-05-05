import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const BASE = 'https://stablecoinregs.com'
const now = new Date().toISOString()

const blogDir = path.join(root, 'content', 'blog')
const slugs = fs.existsSync(blogDir)
  ? fs.readdirSync(blogDir).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''))
  : []

const staticPages = [
  { loc: BASE, priority: '1.0', changefreq: 'daily' },
  { loc: `${BASE}/blog`, priority: '0.9', changefreq: 'daily' },
  { loc: `${BASE}/tracker`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${BASE}/resources`, priority: '0.7', changefreq: 'weekly' },
  { loc: `${BASE}/about`, priority: '0.5', changefreq: 'monthly' },
]

const blogPages = slugs.map(slug => ({
  loc: `${BASE}/blog/${slug}`,
  priority: '0.8',
  changefreq: 'weekly',
}))

const urls = [...staticPages, ...blogPages]
  .map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`

const outDir = path.join(root, 'out')
if (fs.existsSync(outDir)) {
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), xml)
  console.log(`Sitemap written with ${urls.length} URLs`)
} else {
  console.log('out/ not found — run next build first')
}
