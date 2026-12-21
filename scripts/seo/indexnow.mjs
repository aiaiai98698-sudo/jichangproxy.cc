import fs from 'node:fs'
import path from 'node:path'

const DRY_RUN = !process.argv.includes('--submit')
const key = process.env.INDEXNOW_KEY?.trim() || ''
const sitemapPath = path.join(process.cwd(), 'docs/.vitepress/dist/sitemap.xml')

if (!fs.existsSync(sitemapPath)) {
  console.error('sitemap.xml not found. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(sitemapPath, 'utf8')
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

if (DRY_RUN || !key) {
  console.log(`[IndexNow dry-run] Would submit ${urls.length} URLs for host jichangproxy.cc (INDEXNOW_KEY ${key ? 'set' : 'not set'}).`)
  console.log(urls.slice(0, 10).map((u) => '  - ' + u).join('\n'))
  process.exit(0)
}

console.log('[IndexNow] Live submission disabled by default pending explicit authorization.')
