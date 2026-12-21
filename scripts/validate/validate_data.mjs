import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')

const requiredFiles = [
  'source-manifest.json',
  'guangsuyun.json',
  'brands.json',
  'raw-plans.json',
  'plan-audit.json',
  'clients.json',
  'ai-tools.json',
  'free-resources.json',
  'short-drama-tools.json',
  'entity-map.json',
  'speedtest-evidence.json',
]

const errors = []
for (const f of requiredFiles) {
  const fp = path.join(GEN, f)
  if (!fs.existsSync(fp)) errors.push(`Missing generated data file: ${f}`)
}

if (errors.length) {
  console.error('DATA VALIDATION FAILED:\n' + errors.join('\n'))
  process.exit(1)
}

const brands = JSON.parse(fs.readFileSync(path.join(GEN, 'brands.json'), 'utf8'))
const plans = JSON.parse(fs.readFileSync(path.join(GEN, 'raw-plans.json'), 'utf8'))
const clients = JSON.parse(fs.readFileSync(path.join(GEN, 'clients.json'), 'utf8'))
const gsy = JSON.parse(fs.readFileSync(path.join(GEN, 'guangsuyun.json'), 'utf8'))
const audit = JSON.parse(fs.readFileSync(path.join(GEN, 'plan-audit.json'), 'utf8'))

const brandIds = new Set()
for (const b of brands) {
  if (brandIds.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`)
  brandIds.add(b.brandId)
}

const planIds = new Set()
for (const p of plans) {
  if (planIds.has(p.planId)) errors.push(`Duplicate planId: ${p.planId}`)
  planIds.add(p.planId)
  if (!brandIds.has(p.brandId)) errors.push(`Orphan plan brandId: ${p.brandId} (${p.planId})`)
}

if (brands.length !== 34) errors.push(`Expected 34 brands, got ${brands.length}`)
if (audit.commercialRecommendedCount !== 15) {
  errors.push(`Expected 15 commercial recommended brands, got ${audit.commercialRecommendedCount}`)
}
if (plans.length !== 231) errors.push(`Expected 231 raw price rows, got ${plans.length}`)
if (audit.annualStrictCount !== 41) {
  errors.push(`Expected 41 strict 年付 rows, got ${audit.annualStrictCount}`)
}
if (clients.length !== 28) errors.push(`Expected 28 clients, got ${clients.length}`)
if (gsy.originalAffiliateUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
  errors.push(`Guangsuyun original URL mismatch: ${gsy.originalAffiliateUrl}`)
}

// Ensure no machine-local absolute paths leaked into generated JSONs
const localPathPattern = /\/Users\/[A-Za-z0-9_.-]+/
for (const f of requiredFiles) {
  const txt = fs.readFileSync(path.join(GEN, f), 'utf8')
  if (localPathPattern.test(txt)) {
    errors.push(`Machine-local absolute path found in ${f}`)
  }
}

if (errors.length) {
  console.error('DATA VALIDATION FAILED:\n' + errors.join('\n'))
  process.exit(1)
}

console.log(
  `DATA VALIDATION PASSED: ${brands.length} brands (${audit.commercialRecommendedCount} recommended), ${plans.length} raw plans (${audit.annualStrictCount} strict 年付, ${audit.conflictRowCount} flagged), ${clients.length} clients, Guangsuyun URL intact.`
)
