import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS = path.join(ROOT, 'docs')
const DIST = path.join(ROOT, 'docs/.vitepress/dist')
const REPORTS = path.join(ROOT, 'reports')
const SITE_URL = 'https://jichangproxy.cc'
const INDEXABLE = process.env.INDEXABLE !== 'false'
const CHECK_ONLY = process.argv.includes('--check-only')

fs.mkdirSync(REPORTS, { recursive: true })

function walk(dir, ext) {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.vitepress' || ent.name === 'public' || ent.name === 'pagefind' || ent.name === 'assets') {
      continue
    }
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walk(full, ext))
    else if (ent.name.endsWith(ext)) out.push(full)
  }
  return out
}

function readFrontmatterDate(mdPath) {
  if (!fs.existsSync(mdPath)) return '2026-12-21'
  const raw = fs.readFileSync(mdPath, 'utf8')
  const m = raw.match(/dateModified:\s*["']?(\d{4}-\d{2}-\d{2})["']?/)
  return m ? m[1] : '2026-12-21'
}

// 1. Write dynamic robots.txt in dist (and verify robots)
const robotsTxt = INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`

if (!CHECK_ONLY && fs.existsSync(DIST)) {
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8')
}

// 2. Scan built HTML files
const htmlFiles = walk(DIST, '.html')
const urlEntries = []
const issues = []
const titlesSeen = new Map()

for (const hf of htmlFiles) {
  const rel = path.relative(DIST, hf).replace(/\\/g, '/')
  const is404 = rel === '404.html'
  const html = fs.readFileSync(hf, 'utf8')

  let urlPath = '/' + rel
  if (urlPath.endsWith('/index.html')) urlPath = urlPath.slice(0, -10)
  else if (urlPath.endsWith('.html') && !is404) urlPath = urlPath.slice(0, -5) + '/'

  // Check robots meta tag
  const robotsMatch = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i)
  const expectedRobots = is404 || !INDEXABLE ? 'noindex,nofollow' : 'index,follow'
  if (!robotsMatch || robotsMatch[1].replace(/\s+/g, '') !== expectedRobots) {
    issues.push(`[robots] ${rel}: expected "${expectedRobots}", got "${robotsMatch?.[1] || 'MISSING'}"`)
  }

  // Check unique <title>
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  const title = titleMatch ? titleMatch[1].trim() : ''
  if (!is404) {
    if (!title) issues.push(`[title] ${rel}: missing <title>`)
    else if (titlesSeen.has(title)) {
      issues.push(`[dup-title] ${rel} duplicates "${title}" (also on ${titlesSeen.get(title)})`)
    } else {
      titlesSeen.set(title, rel)
    }
  }

  // Check FAQPage JSON-LD verbatim match against visible <h3>
  const ldMatches = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  for (const m of ldMatches) {
    try {
      const json = JSON.parse(m[1])
      const graph = json['@graph'] || [json]
      for (const node of graph) {
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((h) =>
            h[1]
              .replace(/<a[^>]+header-anchor[^>]*>[\s\S]*?<\/a>/gi, '')
              .replace(/<[^>]+>/g, '')
              .replace(/&ZeroWidthSpace;|\u200B/gi, '')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&#39;/g, "'")
              .trim()
          )
          for (const qa of node.mainEntity) {
            if (!h3Texts.includes(qa.name.trim())) {
              issues.push(`[faq-sync] ${rel}: JSON-LD question not found verbatim in <h3>: "${qa.name}"`)
            }
          }
        }
      }
    } catch {
      issues.push(`[jsonld] ${rel}: invalid JSON-LD`)
    }
  }

  // Check duplicate <h2> inside main article
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
  if (mainMatch && !is404) {
    const h2s = [...mainMatch[1].matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((h) =>
      h[1].replace(/<[^>]+>/g, '').trim()
    )
    const seenH2 = new Set()
    for (const h of h2s) {
      if (seenH2.has(h)) issues.push(`[dup-h2] ${rel}: duplicate <h2> "${h}"`)
      seenH2.add(h)
    }
    // Check unparsed ** inside visible text (strip scripts/styles/code/pre)
    const stripped = mainMatch[1]
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, '')
      .replace(/<code[\s\S]*?<\/code>/gi, '')
      .replace(/<[^>]+>/g, '')
    if (stripped.includes('**')) {
      issues.push(`[unparsed-bold] ${rel}: contains literal "**" in visible text`)
    }
  }

  const isNoindexPage = !is404 && robotsMatch && /noindex/i.test(robotsMatch[1])
  if (!is404 && !isNoindexPage) {
    const mdCandidate =
      rel === 'index.html'
        ? path.join(DOCS, 'index.md')
        : path.join(DOCS, rel.replace(/index\.html$/, 'index.md'))
    const lastmod = readFrontmatterDate(mdCandidate)
    urlEntries.push({
      loc: `${SITE_URL}${urlPath}`,
      lastmod,
      title,
    })
  }
}

// 3. Emit sitemap.xml & rss.xml
if (!CHECK_ONLY && fs.existsSync(DIST)) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    INDEXABLE
      ? urlEntries
          .sort((a, b) => a.loc.localeCompare(b.loc))
          .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`)
          .join('\n')
      : ''
  }\n</urlset>\n`
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml, 'utf8')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>机场代理｜中文使用手册与订阅管理中心</title>\n    <link>${SITE_URL}/</link>\n    <description>机场代理使用教程、订阅管理、流量周期研究与故障排查。</description>\n    <language>zh-CN</language>\n${urlEntries
    .slice()
    .sort((a, b) => b.lastmod.localeCompare(a.lastmod) || a.loc.localeCompare(b.loc))
    .slice(0, 20)
    .map(
      (u) =>
        `    <item>\n      <title><![CDATA[${u.title}]]></title>\n      <link>${u.loc}</link>\n      <guid>${u.loc}</guid>\n      <pubDate>${new Date(u.lastmod + 'T00:00:00Z').toUTCString()}</pubDate>\n    </item>`
    )
    .join('\n')}\n  </channel>\n</rss>\n`
  fs.writeFileSync(path.join(DIST, 'rss.xml'), rss, 'utf8')
}

const report = {
  checkedAt: new Date().toISOString().slice(0, 10),
  indexable: INDEXABLE,
  htmlPages: htmlFiles.length,
  sitemapUrls: INDEXABLE ? urlEntries.length : 0,
  issueCount: issues.length,
  issues,
}
fs.writeFileSync(path.join(REPORTS, 'seo-audit.json'), JSON.stringify(report, null, 2), 'utf8')

console.log(
  `SEO postbuild ${CHECK_ONLY ? 'check' : 'complete'}: indexable=${INDEXABLE}, pages=${htmlFiles.length}, sitemapUrls=${report.sitemapUrls}, issues=${issues.length}`
)
if (issues.length) {
  console.warn(issues.slice(0, 30).join('\n'))
  if (CHECK_ONLY) process.exit(1)
}
