import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs/.vitepress/dist')
const SHOTS = path.join(ROOT, 'reports/screenshots')
fs.mkdirSync(SHOTS, { recursive: true })

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0]
      let target = path.join(DIST, decodeURIComponent(reqPath))
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
        target = path.join(target, 'index.html')
      } else if (!fs.existsSync(target) && fs.existsSync(target + '.html')) {
        target = target + '.html'
      } else if (!fs.existsSync(target) && fs.existsSync(path.join(target, 'index.html'))) {
        target = path.join(target, 'index.html')
      }

      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        const nf = path.join(DIST, '404.html')
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : '404')
        return
      }
      const ext = path.extname(target).toLowerCase()
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
      fs.createReadStream(target).pipe(res)
    })
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` })
    })
  })
}

async function main() {
  if (!fs.existsSync(DIST)) throw new Error('dist not found, run npm run build first')
  const { server, baseUrl } = await startStaticServer()
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const browser = await chromium.launch({
    executablePath: fs.existsSync(chromePath) ? chromePath : undefined,
    headless: true,
  })

  const errors = []
  const results = []

  try {
    const viewports = [
      { name: 'desktop-1440', w: 1440, h: 900 },
      { name: 'laptop-1024', w: 1024, h: 768 },
      { name: 'tablet-768', w: 768, h: 1024 },
      { name: 'mobile-390', w: 390, h: 844 },
      { name: 'mobile-360', w: 360, h: 740 },
    ]

    for (const vp of viewports) {
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } })
      const page = await ctx.newPage()
      page.on('pageerror', (e) => errors.push(`[${vp.name}] pageerror: ${e.message}`))
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`[${vp.name}] console.error: ${msg.text()}`)
      })

      await page.goto(baseUrl + '/', { waitUntil: 'networkidle' })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
      const h1 = await page.locator('h1').first().textContent()
      results.push({ check: `viewport:${vp.name}`, overflow, h1: h1?.trim() })
      if (overflow) errors.push(`[${vp.name}] horizontal overflow on /`)

      if (vp.name === 'desktop-1440') {
        await page.screenshot({ path: path.join(SHOTS, 'home-desktop-1440.png'), fullPage: false })
        await page.screenshot({ path: path.join(SHOTS, 'home-desktop-full.png'), fullPage: true })
      }
      if (vp.name === 'mobile-390') {
        await page.screenshot({ path: path.join(SHOTS, 'home-mobile-390.png'), fullPage: false })
      }
      await ctx.close()
    }

    // Functional flow checks on Desktop
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => errors.push(`[functional] pageerror: ${e.message}`))

    // 1. Pagefind Search Modal
    await page.goto(baseUrl + '/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: /打开全站搜索/ }).click()
    await page.getByLabel('搜索关键词').fill('流量重置')
    await page.waitForTimeout(800)
    const searchHits = await page.locator('.jcp-search-item').count()
    results.push({ check: 'pagefind-search', query: '流量重置', hits: searchHits })
    if (searchHits < 1) errors.push('Pagefind search returned 0 hits for 流量重置')
    await page.screenshot({ path: path.join(SHOTS, 'search-modal.png') })
    await page.keyboard.press('Escape')

    // 2. Guangsuyun archive + affiliate link check
    await page.goto(baseUrl + '/brands/guangsuyun/', { waitUntil: 'networkidle' })
    const aff = page.locator('a[data-affiliate-link="true"]').first()
    const affHref = await aff.getAttribute('href')
    const affRel = await aff.getAttribute('rel')
    results.push({ check: 'guangsuyun-affiliate', href: affHref, rel: affRel })
    if (affHref !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
      errors.push(`Unexpected affiliate href: ${affHref}`)
    }
    if (!affRel?.includes('nofollow') || !affRel?.includes('sponsored')) {
      errors.push(`Missing sponsored rel on affiliate link: ${affRel}`)
    }
    await page.screenshot({ path: path.join(SHOTS, 'guangsuyun-desktop.png') })

    // 3. Subscription Calendar
    await page.goto(baseUrl + '/tools/subscription-calendar/', { waitUntil: 'networkidle' })
    const calText = await page.locator('.jcp-tool-box').textContent()
    results.push({ check: 'calendar-unknown-rule', hasUnknown: calText?.includes('未确定') })
    if (!calText?.includes('未确定')) errors.push('Calendar unknown rule did not show 未确定')
    await page.screenshot({ path: path.join(SHOTS, 'tool-calendar.png') })

    // 4. Fault Diagnosis Tree
    await page.goto(baseUrl + '/tools/diagnosis/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: '已过期' }).click()
    const diagText = await page.locator('.jcp-diag-result').textContent()
    results.push({ check: 'diagnosis-tree', categoryFound: diagText?.includes('服务已到期') })
    if (!diagText?.includes('服务已到期')) errors.push('Diagnosis tree did not locate 服务已到期')
    await page.screenshot({ path: path.join(SHOTS, 'tool-diagnosis.png') })

    // 5. Real 404 response
    const resp404 = await page.goto(baseUrl + '/definitely-not-a-page/', { waitUntil: 'networkidle' })
    const robots404 = await page.locator('meta[name="robots"]').getAttribute('content')
    results.push({ check: 'http-404', status: resp404?.status(), robots: robots404 })
    if (resp404?.status() !== 404) errors.push(`Expected HTTP 404, got ${resp404?.status()}`)

    await ctx.close()
  } finally {
    await browser.close()
    server.close()
  }

  const report = {
    verifiedAt: new Date().toISOString().slice(0, 10),
    results,
    errorCount: errors.length,
    errors,
  }
  fs.writeFileSync(path.join(ROOT, 'reports/e2e-verification.json'), JSON.stringify(report, null, 2), 'utf8')
  console.log(JSON.stringify(report, null, 2))
  if (errors.length) process.exit(1)
}

main()
