import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')
const REPORTS = path.join(ROOT, 'reports')

fs.mkdirSync(REPORTS, { recursive: true })

const plans = JSON.parse(fs.readFileSync(path.join(GEN, 'raw-plans.json'), 'utf8'))
const brands = JSON.parse(fs.readFileSync(path.join(GEN, 'brands.json'), 'utf8'))

const byBilling = {}
const matrix = {}

for (const p of plans) {
  byBilling[p.billingRaw] = (byBilling[p.billingRaw] || 0) + 1
  const qKey = p.quotaPeriodRaw || '缺失'
  matrix[p.billingRaw] = matrix[p.billingRaw] || {}
  matrix[p.billingRaw][qKey] = (matrix[p.billingRaw][qKey] || 0) + 1
}

const annualStrict = plans.filter((p) => p.billingRaw === '年付')
const oneYearRaw = plans.filter((p) => p.billingRaw === '1年')
const oneTimeRows = plans.filter((p) => p.isOneTime)
const malformedRows = plans.filter((p) => p.isMalformed)
const roxiConflicts = plans.filter((p) => p.brandName === 'Roxi' && p.billingRaw === '年付')
const kuailiUnknown = plans.filter((p) => p.brandName === '快狸' && p.billingRaw === '年付')

const currentPlans = plans.filter((p) => !p.isHistorical)
const historicalPlans = plans.filter((p) => p.isHistorical)

const research = {
  generatedAt: new Date().toISOString().slice(0, 10),
  sampleScope: 'SRC-02 推广机场品牌清单 V2.2 原始含价格符号（¥/￥）表格记录',
  totalBrands: brands.length,
  totalRawRows: plans.length,
  currentGroupRows: currentPlans.length,
  historicalGroupRows: historicalPlans.length,
  malformedRows: malformedRows.length,
  byBillingRaw: byBilling,
  crossMatrix: matrix,
  annualStrictSummary: {
    total: annualStrict.length,
    monthlyQuota: annualStrict.filter((p) => p.quotaPeriodRaw === '每月').length,
    labeled365d: annualStrict.filter((p) => p.quotaPeriodRaw === '365天').length,
    unspecified: annualStrict.filter((p) => p.quotaPeriodNormalized === 'unspecified').length,
    note: '原始计费方式严格等于“年付”的记录共 41 条；另有 2 条写作“1年”（小明 Cloud），单独归类，不得混入 41 条统计。',
  },
  oneYearSeparate: oneYearRaw.map((p) => ({
    planId: p.planId,
    brandName: p.brandName,
    name: p.name,
    priceRaw: p.priceRaw,
    quotaRaw: p.quotaRaw,
    quotaPeriodRaw: p.quotaPeriodRaw,
    sourceLine: p.sourceLine,
  })),
  oneTimeSummary: {
    total: oneTimeRows.length,
    brandsCovered: new Set(oneTimeRows.map((p) => p.brandName)).size,
  },
  flaggedAnomalies: {
    roxiAnnual365dVsMonthly: roxiConflicts.map((p) => ({
      planId: p.planId,
      name: p.name,
      quotaRaw: p.quotaRaw,
      quotaPeriodRaw: p.quotaPeriodRaw,
      sourceLine: p.sourceLine,
      reason: p.conflictNote,
    })),
    kuailiAnnualUnspecified: kuailiUnknown.map((p) => ({
      planId: p.planId,
      name: p.name,
      quotaRaw: p.quotaRaw,
      quotaPeriodRaw: p.quotaPeriodRaw,
      sourceLine: p.sourceLine,
      reason: p.conflictNote,
    })),
    malformedMissingQuota: malformedRows.map((p) => ({
      planId: p.planId,
      brandName: p.brandName,
      name: p.name,
      rawRow: p.rawRow,
      sourceLine: p.sourceLine,
      reason: p.conflictNote,
    })),
  },
  limitations: [
    '本统计仅反映授权原始资料包的记录分布，不代表当前机场市场整体占比。',
    '资料整理日期不是实时价格核验或实际测速日期。',
    '未注明重置周期或存在字段冲突的记录已保留并标注，不作静默补齐。',
  ],
}

fs.writeFileSync(
  path.join(GEN, 'cycle-research.json'),
  JSON.stringify(research, null, 2),
  'utf8'
)

const md = `# 机场付款周期与流量周期交叉研究报告

> 生成日期：${research.generatedAt} ｜ 样本范围：${research.sampleScope}

## 核心统计口径

- 原始含价格符号记录：**${research.totalRawRows} 条**（覆盖 ${research.totalBrands} 家品牌）
- 非历史档案组：${research.currentGroupRows} 条 ｜ 历史档案组（宇宙云、灵动云、浪网、边缘节点）：${research.historicalGroupRows} 条
- 原始计费方式严格等于「年付」：**${research.annualStrictSummary.total} 条**
  - 标为「每月」重置：**${research.annualStrictSummary.monthlyQuota} 条**
  - 标为「365天」：**${research.annualStrictSummary.labeled365d} 条**（Roxi VIP/SVIP 年付，存在 \`300GB/月\` / \`800GB/月\` 与 \`365天\` 字段并存冲突）
  - 未注明重置周期：**${research.annualStrictSummary.unspecified} 条**（快狸 年付30GB档，禁止推断为每月30GB）
- 计费方式写作「1年」单列：**${research.oneYearSeparate.length} 条**（小明 Cloud：365天-600G、365天-2000G，为全年总量）
- 一次性付费套餐：**${research.oneTimeSummary.total} 条**（涉及 ${research.oneTimeSummary.brandsCovered} 个品牌）
- 表格列数不齐 / 缺失流量字段：**${research.malformedRows} 条**（灵动云 1 条、浪网 5 条）

## 异常与待人工复核清单

${research.flaggedAnomalies.roxiAnnual365dVsMonthly.map((r) => `- [冲突] Roxi ${r.name} (L${r.sourceLine})：流量 \`${r.quotaRaw}\` 与周期 \`${r.quotaPeriodRaw}\` 并存`).join('\n')}
${research.flaggedAnomalies.kuailiAnnualUnspecified.map((r) => `- [缺失] 快狸 ${r.name} (L${r.sourceLine})：\`${r.quotaPeriodRaw}\``).join('\n')}
${research.flaggedAnomalies.malformedMissingQuota.map((r) => `- [残缺行] ${r.brandName} ${r.name} (L${r.sourceLine})：\`${r.rawRow}\``).join('\n')}

## 统计局限

${research.limitations.map((l) => `- ${l}`).join('\n')}
`

fs.writeFileSync(path.join(REPORTS, 'cycle-research-report.md'), md, 'utf8')
console.log(
  `Cycle research generated: ${research.totalRawRows} rows | strict 年付 ${research.annualStrictSummary.total} (${research.annualStrictSummary.monthlyQuota} monthly / ${research.annualStrictSummary.labeled365d} 365d / ${research.annualStrictSummary.unspecified} unspecified) | 1年 ${research.oneYearSeparate.length} | malformed ${research.malformedRows}`
)
