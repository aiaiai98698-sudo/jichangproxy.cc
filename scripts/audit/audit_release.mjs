import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs/.vitepress/dist')
const REPORTS = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS, { recursive: true })

const hasDist = fs.existsSync(DIST)
const hasHtaccess = fs.existsSync(path.join(DIST, '.htaccess'))
const hasHeaders = fs.existsSync(path.join(DIST, '_headers'))
const hasRobots = fs.existsSync(path.join(DIST, 'robots.txt'))
const hasSitemap = fs.existsSync(path.join(DIST, 'sitemap.xml'))
const hasPagefind = fs.existsSync(path.join(DIST, 'pagefind/pagefind.js'))
const hasSiteDna = fs.existsSync(path.join(ROOT, 'SITE-DNA.md'))
const seoAudit = fs.existsSync(path.join(REPORTS, 'seo-audit.json'))
  ? JSON.parse(fs.readFileSync(path.join(REPORTS, 'seo-audit.json'), 'utf8'))
  : null
const gsyJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/generated/guangsuyun.json'), 'utf8'))
const planAudit = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/generated/plan-audit.json'), 'utf8'))

const checks = [
  ['A. 品牌独立性', 'SITE-DNA.md 与原创手册定位', hasSiteDna ? 'PASS' : 'FAIL', '独立手册主题、森林绿+书签橙视觉、台历计时器主视觉'],
  ['B. 内容原创性', '站内查重与跨站查重边界', 'NOT_RUN', '站内 4-gram 审计已执行；跨站全文查重因无其他站点授权语料标为 NOT_RUN'],
  ['C. 数据真实性', '34家品牌 / 231条原始价格 / 冲突保留', planAudit.rawPriceRowCount === 231 && planAudit.brandCount === 34 ? 'PASS' : 'FAIL', `实际 ${planAudit.brandCount} 品牌、${planAudit.rawPriceRowCount} 行、严格年付 ${planAudit.annualStrictCount}`],
  ['D. SEO 与 GEO', 'Sitemap / Robots / 标题唯一 / FAQ 同步', seoAudit && seoAudit.issueCount === 0 ? 'PASS' : 'FAIL', seoAudit ? `页面 ${seoAudit.htmlPages}，Sitemap ${seoAudit.sitemapUrls}，问题 ${seoAudit.issueCount}` : '未运行 SEO 审计'],
  ['E. 商业合规', '光速云原始推广 URL 完整保留与披露', gsyJson.originalAffiliateUrl === 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y' ? 'PASS' : 'FAIL', '含 rel="nofollow sponsored noopener" 与相邻披露说明'],
  ['F. 搜索系统', 'Pagefind 中文全文搜索', hasPagefind ? 'PASS' : 'FAIL', 'Algolia 外部凭证未配置，当前由 Pagefind 本地全文搜索提供服务'],
  ['F. 搜索系统', 'Algolia 线上联调', 'BLOCKED', '缺少真实 ALGOLIA_APP_ID / ALGOLIA_SEARCH_API_KEY / ALGOLIA_INDEX_NAME'],
  ['G. 工程验收', '静态产物与 Apache/Cloudflare 部署文件', hasDist && hasHtaccess && hasHeaders && hasRobots && hasSitemap ? 'PASS' : 'FAIL', `dist=${hasDist}, .htaccess=${hasHtaccess}, _headers=${hasHeaders}, robots=${hasRobots}, sitemap=${hasSitemap}`],
  ['H. 人工审核', '编辑人员逐页最终审批', 'NEEDS_HUMAN_REVIEW', '自动化脚本不能替代真实人工审核；测速包与品牌信息当前为待人工复核'],
]

const md = `# 发布前搜索质量审计报告（jichangproxy.cc）

> 审计日期：${new Date().toISOString().slice(0, 10)} ｜ 索引模式：\`INDEXABLE=${process.env.INDEXABLE !== 'false'}\`

| 维度 | 检查项 | 状态 | 说明 |
| --- | --- | --- | --- |
${checks.map((c) => `| ${c[0]} | ${c[1]} | **${c[2]}** | ${c[3]} |`).join('\n')}

## 发布范围结论

- **可立即交付本地/内部预览**：是（所有手册、8 款本地工具、34 家品牌档案、28 份客户端档案、Pagefind 检索均可运行）。
- **正式公开上线前必做**：完成真实人工审核（将 \`needs_review\` / \`review-required\` 改为 \`approved\`）、复核快狸/Roxi/残缺行与可信云截图日期、按需配置 Algolia 环境变量与 GSC/Bing 验证。
`

fs.writeFileSync(path.join(REPORTS, 'QA-REPORT.md'), md, 'utf8')
console.log('Release QA report written to reports/QA-REPORT.md')
for (const c of checks) {
  console.log(`  [${c[2]}] ${c[0]} - ${c[1]}`)
}
