import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')

const brands = JSON.parse(fs.readFileSync(path.join(GEN, 'brands.json'), 'utf8'))
const plans = JSON.parse(fs.readFileSync(path.join(GEN, 'raw-plans.json'), 'utf8'))
const evidence = JSON.parse(fs.readFileSync(path.join(GEN, 'speedtest-evidence.json'), 'utf8'))

const needsReviewBrands = brands.filter((b) => b.reviewStatus !== 'approved').length
const conflicts = plans.filter((p) => p.conflictNote).length
const pendingEvidence =
  evidence.speedtestAssets.filter((a) => a.reviewStatus === 'review-required').length +
  evidence.guangsuyunScreenshots.filter((a) => a.reviewStatus === 'review-required').length

console.log('=== jichangproxy.cc 每周维护检查摘要 ===')
console.log(`检查日期: ${new Date().toISOString().slice(0, 10)}`)
console.log(`待人工审核品牌档案: ${needsReviewBrands} / ${brands.length}`)
console.log(`原始套餐口径冲突/残缺行: ${conflicts} / ${plans.length}`)
console.log(`待复核测速/测试截图: ${pendingEvidence}`)
console.log('GSC / Bing 查询数据: 尚未接入授权导出文件（不虚构任何点击或排名数据）')
