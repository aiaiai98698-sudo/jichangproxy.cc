import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')
const OUT = path.join(ROOT, 'docs/brands')

const brands = JSON.parse(fs.readFileSync(path.join(GEN, 'brands.json'), 'utf8'))
const plans = JSON.parse(fs.readFileSync(path.join(GEN, 'raw-plans.json'), 'utf8'))
const evidence = JSON.parse(fs.readFileSync(path.join(GEN, 'speedtest-evidence.json'), 'utf8'))

const BILLING_ORDER = {
  monthly: 1,
  quarterly: 2,
  semi_annual: 3,
  annual: 4,
  one_year_raw: 5,
  biennial: 6,
  triennial: 7,
  one_time: 8,
  unknown: 9,
}

function escapeYaml(s) {
  return String(s || '').replace(/"/g, '\\"').replace(/\r?\n/g, ' ').trim()
}

function sanitizeMdText(s) {
  return String(s || '')
    .replace(/\*\*/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\r?\n/g, '\n')
    .trim()
}

function wrapBareUrls(text) {
  // Replace bare URLs not already inside Markdown links to avoid CJK punctuation linkify traps
  return String(text || '').replace(
    /(?<!\]\()(?<!["'])(https?:\/\/[^\s)），。；;>]+)/g,
    (m) => `\`${m}\``
  )
}

let count = 0
for (const b of brands) {
  // Skip guangsuyun (hand-crafted deep research pillar page!)
  if (b.brandId === 'guangsuyun') continue

  const brandDir = path.join(OUT, b.slug)
  fs.mkdirSync(brandDir, { recursive: true })

  const brandPlans = plans
    .filter((p) => p.brandId === b.brandId)
    .sort((a, c) => {
      const oa = BILLING_ORDER[a.billingPeriod] ?? 99
      const oc = BILLING_ORDER[c.billingPeriod] ?? 99
      if (oa !== oc) return oa - oc
      return (a.billingAmount ?? 99999) - (c.billingAmount ?? 99999)
    })

  const speedAsset = evidence.speedtestAssets.find((a) => a.brand === b.name)

  const faqs = (b.qas || []).slice(0, 6).map((q) => ({
    q: sanitizeMdText(q.question),
    a: sanitizeMdText(q.answer),
  }))

  const planTableRows = brandPlans.length
    ? brandPlans
        .map((p) => {
          const quotaTxt = p.isMalformed
            ? '缺失（原表残缺）'
            : `${p.quotaRaw || '未知'} / ${p.quotaPeriodRaw || '未注明'}`
          const flag = p.conflictNote
            ? '口径待核实'
            : p.isHistorical
            ? '历史记录'
            : '用户资料'
          return `| ${sanitizeMdText(p.name)} | ${p.billingRaw} | ${p.priceRaw} | ${quotaTxt} | ${flag} |`
        })
        .join('\n')
    : '| 暂无结构化价格行 | — | — | — | 待核实 |'

  const factRows = (b.facts || [])
    .filter((f) => !f.factId.endsWith('-entry'))
    .slice(0, 10)
    .map(
      (f) =>
        `| ${sanitizeMdText(f.relation)} | ${wrapBareUrls(sanitizeMdText(f.value)).replace(/\|/g, '｜')} | ${sanitizeMdText(f.status).replace(/\|/g, '｜')} |`
    )
    .join('\n')

  const speedSection = speedAsset
    ? `## 节点测速原始截图归档

<EvidenceFrame
  src="${speedAsset.publicUrl}"
  alt="${b.name} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。"
  title="${b.name} · 2026-08-11 测速快照"
  caption="测试时间：${speedAsset.testedAt.replace('T', ' ').replace('+08:00', '（CST）')}。协议显示：${speedAsset.protocolDisplayed}。工具标注：${speedAsset.toolFamily}。"
  :width="${speedAsset.width || 1200}"
  :height="${speedAsset.height || 800}"
  status="measured"
  tested-at="${speedAsset.testedAt.slice(0, 10)}"
  limitations="单日快照，不同品牌测试时间不同；不可据此作跨品牌严格排名，也不能证明 AI/流媒体解锁或长期稳定性。"
/>
`
    : `## 节点测速与性能证据

当前资料包未收录 ${b.name} 的独立原始测速截图；如有历史文字记录，均按非本站实测处理。${wrapBareUrls(sanitizeMdText(b.performanceSummary || '尚未提供独立原始测速证据。'))}
`

  const affSection = b.isHistorical
    ? `## 商业入口与历史状态说明

本品牌在原始档案中属于**历史资料组**，当前运营状态、现行价格与在售情况均未经独立核验，已排除出现行价格比较与商业推荐入口。`
    : `## 商业入口与核实提醒

以下入口按原始资料完整保留（未经本站实时核验有效性，点击前请确认域名与当前条款）。

<AffiliateLink brand-id="${b.brandId}" label="前往${b.name}查看套餐资料" />

${b.couponCode ? `> 资料记载优惠码：\`${b.couponCode}\`。具体折扣力度、适用套餐及有效期以结算页面为准，切勿默认适用于全部套餐。` : '> 当前资料未记录有效优惠码，请勿轻信第三方虚假折扣承诺。'}
`

  const faqYaml = faqs.length
    ? 'faq:\n' +
      faqs
        .map((f) => `  - q: "${escapeYaml(f.q)}"\n    a: "${escapeYaml(f.a)}"`)
        .join('\n')
    : ''

  const faqMd = faqs.length
    ? `## 常见问题与直接答案\n\n` +
      faqs.map((f) => `### ${f.q}\n\n${f.a}\n`).join('\n')
    : ''

  const titleSafe = `${b.name}机场档案与套餐周期规则`
  const descSafe =
    b.metaDescriptionCandidate ||
    `${b.name}品牌规则档案，整理付款周期、流量额度、客户端资料、已知限制及证据状态。`

  const md = `---
title: "${escapeYaml(titleSafe)}"
seoTitle: "${escapeYaml(titleSafe)}"
description: "${escapeYaml(sanitizeMdText(descSafe))}"
dateModified: "2026-12-21"
dataStatus: "${b.dataStatus}"
reviewStatus: "needs_review"
sourceRef: "${b.sourceFile} (L${b.sourceLines})"
schemaType: "TechArticle"
wide: true
${faqYaml}
---

# ${b.name}：套餐周期、规则核验与品牌档案

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">直接结论（${b.isHistorical ? '历史档案' : b.isRecommended ? `商业推荐第 ${b.commercialRank} 位` : '其他收录档案'}）</div>
  <p>${wrapBareUrls(sanitizeMdText(b.answerFirst.split('\n\n')[0] || ''))}</p>
</div>

${b.isHistorical ? '<div class="jcp-warning-box">提示：本档案归类为历史记录，当前运营及价格未经独立核验，不纳入现行推荐或价格排名。</div>' : ''}

## 套餐价格与流量周期表

下表按固定周期顺序排列（月付 → 季付 → 半年付 → 年付 → 多年付 → 一次性），原始资料中的冲突与缺失字段均保留标注，不作静默补齐。

| 套餐名称 | 计费方式 | 原始价格 | 流量额度 / 周期 | 资料状态 |
| --- | --- | --- | --- | --- |
${planTableRows}

${b.priceExamples?.length ? '### 价格口径复算示例\n\n' + b.priceExamples.map((e) => `- ${sanitizeMdText(e)}`).join('\n') + '\n' : ''}

## 核心实体事实与来源限制

| 事实维度 | 资料记录值与适用范围 | 状态 |
| --- | --- | --- |
${factRows}

## 使用前必须核对的限制

${wrapBareUrls(sanitizeMdText(b.limitsSummary || '购买前请核对付款周期、流量重置锚点、是否结转、设备上限及退款说明。'))}

${speedSection}

${affSection}

${faqMd}

## 相关工具与延伸阅读

<div class="jcp-next-links">
  <a href="/tools/quota-estimator/" class="jcp-next-card"><small>工具</small>年付与周期额度模拟器</a>
  <a href="/tools/plan-comparison/" class="jcp-next-card"><small>对比</small>套餐规则比较器</a>
  <a href="/research/billing-cycles/" class="jcp-next-card"><small>研究</small>231 条原始套餐周期研究</a>
  <a href="/brands/" class="jcp-next-card"><small>返回</small>查看全部 34 家品牌档案</a>
</div>
`

  fs.writeFileSync(path.join(brandDir, 'index.md'), md, 'utf8')
  count += 1
}

console.log(`Generated ${count} brand profile pages (excluding hand-crafted guangsuyun).`)
