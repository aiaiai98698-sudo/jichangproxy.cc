import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')

const brands = JSON.parse(fs.readFileSync(path.join(GEN, 'brands.json'), 'utf8'))
const plans = JSON.parse(fs.readFileSync(path.join(GEN, 'raw-plans.json'), 'utf8'))
const clients = JSON.parse(fs.readFileSync(path.join(GEN, 'clients.json'), 'utf8'))
const aiTools = JSON.parse(fs.readFileSync(path.join(GEN, 'ai-tools.json'), 'utf8'))
const freeRes = JSON.parse(fs.readFileSync(path.join(GEN, 'free-resources.json'), 'utf8'))
const shortDrama = JSON.parse(fs.readFileSync(path.join(GEN, 'short-drama-tools.json'), 'utf8'))
const entityMap = JSON.parse(fs.readFileSync(path.join(GEN, 'entity-map.json'), 'utf8'))
const evidence = JSON.parse(fs.readFileSync(path.join(GEN, 'speedtest-evidence.json'), 'utf8'))

function ensureWrite(relPath, content) {
  const full = path.join(ROOT, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content, 'utf8')
}

function clean(s) {
  return String(s || '').replace(/\|/g, '｜').replace(/\*\*/g, '').replace(/\r?\n/g, ' ').trim()
}

// 1. /brands/index.md
const commBrands = brands
  .filter((b) => b.isRecommended)
  .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
const otherBrands = brands.filter((b) => !b.isRecommended && !b.isHistorical)
const histBrands = brands.filter((b) => b.isHistorical)

ensureWrite(
  'docs/brands/index.md',
  `---
title: "全部机场品牌档案库（34家）：商业顺序与独立档案"
seoTitle: "机场品牌档案库：34家品牌套餐周期与证据状态"
description: "收录 34 家机场品牌结构化档案，明确区分 15 家指定商业推荐顺序、15 家其他收录品牌与 4 家历史资料品牌。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-02 推广机场品牌清单 V2.2"
schemaType: "CollectionPage"
wide: true
---

# 全部机场品牌档案库（34 家）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">排序与状态说明</div>
  <p>第一组严格保持项目指定的 <strong>15 家商业展示顺序</strong>（光速云第一商业主推），不代表客观测速或稳定性排名。历史档案组（4 家）未核实在售状态，不纳入现行推荐与价格榜。</p>
</div>

## 一、指定商业推荐顺序（15 家）

| 商业序号 | 品牌名称 | 原始套餐行 | 资料定位 | 档案入口 |
| --- | --- | --- | --- | --- |
${commBrands.map((b) => `| ${String(b.commercialRank).padStart(2, '0')} | **${b.name}** | ${b.planCount} | ${clean(b.tierLabel)} | [阅读档案](${b.canonicalUrl}) |`).join('\n')}

## 二、其他收录品牌（${otherBrands.length} 家）

| 档案编号 | 品牌名称 | 原始套餐行 | 资料状态 | 档案入口 |
| --- | --- | --- | --- | --- |
${otherBrands.map((b) => `| ${String(b.archiveIndex).padStart(2, '0')} | **${b.name}** | ${b.planCount} | 用户提供资料（在售未核验） | [阅读档案](${b.canonicalUrl}) |`).join('\n')}

## 三、历史资料归档（${histBrands.length} 家 · 不参与现行排名）

| 档案编号 | 品牌名称 | 原始套餐行 | 说明 | 档案入口 |
| --- | --- | --- | --- | --- |
${histBrands.map((b) => `| ${String(b.archiveIndex).padStart(2, '0')} | **${b.name}** | ${b.planCount} | 历史记录，未核实当前运营 | [查看历史档案](${b.canonicalUrl}) |`).join('\n')}
`
)

// 2. /plans/index.md (all 231 rows transparently preserved!)
ensureWrite(
  'docs/plans/index.md',
  `---
title: "机场套餐规则数据库（231条原始含价记录）"
seoTitle: "机场套餐规则数据库：231条付款与流量周期记录"
description: "完整保留 231 条原始含价格符号（¥/￥）记录，标出严格 41 条年付、2 条 1年单列、36 条一次性包与 6 条残缺行。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-02 推广机场品牌清单 V2.2"
schemaType: "Dataset"
wide: true
---

# 机场套餐规则数据库（231 条原始记录）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">数据完整性原则</div>
  <p>本表直接由统一数据底座导出，逐条保留 231 行原始含价记录与行号。残缺字段（灵动云 1 行、浪网 5 行）与口径冲突（Roxi 年付、快狸年付 30GB）均如实保留并标记，不作静默补齐或删除。</p>
</div>

想快速横向对比 2 至 4 个套餐？打开 [套餐规则比较器](/tools/plan-comparison/)。想按预算筛选现行记录？打开 [预算与套餐匹配](/tools/budget-matcher/)。

| ID | 品牌 | 套餐名 | 计费方式 | 原始价格 | 流量 / 周期原文 | 状态与备注 |
| --- | --- | --- | --- | --- | --- | --- |
${plans
  .map((p) => {
    const q = p.isMalformed ? '缺失（原表仅4列）' : `${clean(p.quotaRaw)} / ${clean(p.quotaPeriodRaw || '未注明')}`
    const st = p.conflictNote ? `冲突/待核：${clean(p.conflictNote)}` : p.isHistorical ? '历史记录' : '用户资料'
    return `| \`${p.planId}\` | ${clean(p.brandName)} | ${clean(p.name)} | ${p.billingRaw} | ${p.priceRaw} | ${q} | ${st} |`
  })
  .join('\n')}
`
)

// 3. /clients/index.md + 6 platform pages
ensureWrite(
  'docs/clients/index.md',
  `---
title: "机场代理客户端知识库（28份档案）"
seoTitle: "机场代理客户端大全：Windows、Android、iOS、macOS、Linux、OpenWrt"
description: "从 50 条平台收录记录归并出 28 份独立客户端档案，重点围绕订阅管理、格式兼容、配置备份与故障定位。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
---

# 机场代理客户端知识库（28 份归并档案）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">阅读边界</div>
  <p>客户端软件（GUI）、代理内核（Mihomo / Xray / sing-box）与机场节点服务属于不同实体。购买机场不必然包含付费客户端授权，安装客户端也不代表已经拥有网络服务。</p>
</div>

快速按平台和内核筛选？使用 [客户端兼容性查询工具](/tools/client-matcher/)。

## 按平台专题进入

- [Windows 客户端](/clients/windows/) · [Android 客户端](/clients/android/) · [iOS / iPadOS 客户端](/clients/ios/) · [macOS 客户端](/clients/macos/) · [Linux 客户端](/clients/linux/) · [路由器 / OpenWrt](/clients/router/)

## 全部 28 份客户端档案总表

| # | 客户端 | 支持平台（资料记录） | 独立研究方向 | 档案入口 |
| --- | --- | --- | --- | --- |
${clients.map((c, idx) => `| ${String(idx + 1).padStart(2, '0')} | **${c.name}** | ${clean(c.platformsRaw)} | ${clean(c.researchFocus)} | [查看档案](${c.canonicalUrl}) |`).join('\n')}
`
)

const platDefs = [
  ['windows', 'Windows', '桌面端常见的 Clash / Mihomo、Xray 与 sing-box 图形客户端。'],
  ['android', 'Android', '移动端代理客户端，重点注意后台保活、分应用代理与订阅更新。'],
  ['ios', 'iOS / iPadOS', 'Apple 移动平台客户端，商店地区资格与收费政策须以 App Store 为准。'],
  ['macos', 'macOS', '区分 Intel 与 Apple Silicon 架构，注意系统代理与增强/TUN 权限差异。'],
  ['linux', 'Linux', '桌面 GUI 与网关型服务，常见权限与环境变量配置差异。'],
  ['router', '路由器 / OpenWrt', '面向固件层透明代理，操作前务必确认固件版本与配置备份。'],
]

for (const [slug, label, lead] of platDefs) {
  const list = clients.filter((c) => c.platformSlugs.includes(slug))
  ensureWrite(
    `docs/clients/${slug}/index.md`,
    `---
title: "${label} 代理客户端索引（${list.length}款）"
seoTitle: "${label} 机场代理客户端大全与订阅兼容性索引"
description: "汇总资料中支持 ${label} 平台的 ${list.length} 份客户端档案、官方项目入口与订阅管理注意点。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
---

# ${label} 代理客户端索引（${list.length} 款）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">平台提示</div>
  <p>${lead}</p>
</div>

| 客户端 | 资料平台范围 | 研究方向 | 官方入口 | 详情 |
| --- | --- | --- | --- | --- |
${list.map((c) => `| **${c.name}** | ${clean(c.platformsRaw)} | ${clean(c.researchFocus)} | ${c.officialUrl ? `[项目页](${c.officialUrl})` : '待核实'} | [查看档案](${c.canonicalUrl}) |`).join('\n')}
`
  )
}

// 4. /research/performance/index.md (16 speedtest screenshots from 2026-08-11!)
ensureWrite(
  'docs/research/performance/index.md',
  `---
title: "节点测速证据归档：2026-08-11 批次（16份原始截图）"
seoTitle: "机场节点测速原始截图归档与测试局限说明"
description: "只读归档 16 家机场 2026-08-11 单日测速截图，保留原图时间、协议与工具信息，说明单日快照局限，不作跨品牌严格排名。"
dateModified: "2026-12-21"
dataStatus: "measured"
reviewStatus: "review_required"
sourceRef: "2026-08-11 测速实测资料包 V2"
schemaType: "Dataset"
wide: true
---

# 节点测速证据归档：2026-08-11 批次

<div class="jcp-warning-box">
  <strong>重要局限与发布状态：</strong>本批次 16 张 PNG 为用户提供的原始测速截图（按只读证据归档，未修改原图数值），审核状态仍为 <strong>待人工复核</strong>。不同品牌测试时间与协议/工具不同，<strong>不能据此制作跨品牌速度排行榜，也不能证明长期稳定性或 AI/流媒体解锁能力。</strong>
</div>

## 批次清单与索引（16 家）

| 品牌 | 截图显示时间（CST） | 显示协议 | 工具标注 | 复核备注 |
| --- | --- | --- | --- | --- |
${evidence.speedtestAssets
  .map(
    (a) =>
      `| **${a.brand}** | \`${a.testedAt.slice(0, 19).replace('T', ' ')}\` | ${a.protocolDisplayed} | ${a.toolFamily} | ${a.reviewNote ? '完整日期需核对原记录' : '日期在原图可见'} |`
  )
  .join('\n')}

> 另附：资料包内含无忧链接补充 JPG 两张，未列入 16 家主 manifest，已归档保留并等待人工核对测试日期与环境。

## 原始截图展示

${evidence.speedtestAssets
  .slice(0, 16)
  .map(
    (a) => `<EvidenceFrame
  src="${a.publicUrl}"
  alt="${a.brand} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。"
  title="${a.brand} · 2026-08-11 测速快照"
  caption="测试时间：${a.testedAt.slice(0, 19).replace('T', ' ')}（CST）。本图仅记录当次测试环境下的节点延迟与吞吐结果，不代表长期表现或所有用户体验。"
  :width="${a.width || 1200}"
  :height="${a.height || 800}"
  status="measured"
  tested-at="2026-08-11"
  limitations="单日快照；不含 AI/流媒体解锁；不得用于跨品牌严格排名。"
/>`
  )
  .join('\n\n')}
`
)

// 5. Extension knowledge bases (compact, themed entity catalogs preserving all 45 + 48 + 40 records!)
ensureWrite(
  'docs/knowledge/ai-tools/index.md',
  `---
title: "AI 工具档案库（45款）：网络与账号使用条件整理"
seoTitle: "AI 工具知识库：45款产品入口、分类与使用限制"
description: "统一实体底座收录 45 款 AI 工具档案（含历史档案），标注提供方、入口与实际地区/账户/额度限制，区分网络可达与账号资格。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-05 通用AI工具知识库 V1.0"
schemaType: "CollectionPage"
wide: true
---

# AI 工具档案库（45 款）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">边界说明</div>
  <p>AI 工具的账户资格、地区政策、订阅额度与 API 余额均由对应平台独立决定，<strong>机场节点可用不等于一定满足 AI 工具的账户或地区条件</strong>。本表作为统一实体库入库展示，避免挤占机场代理使用手册核心定位。</p>
</div>

| 编号 | 名称 | 分类 | 提供方 | 入口 | 限制提醒 |
| --- | --- | --- | --- | --- | --- |
${aiTools.map((t) => `| \`${t.code}\` | **${clean(t.name)}** | ${clean(t.category)} | ${clean(t.provider)} | ${t.officialUrl ? `[官方入口](${t.officialUrl})` : '待核实'} | ${clean(t.limits || t.statusNote)} |`).join('\n')}
`
)

ensureWrite(
  'docs/knowledge/free-resources/index.md',
  `---
title: "免费资源与网络检测工具库（48项）"
seoTitle: "免费网络检测、开发建站与学习资源库（48项）"
description: "整理 48 项公开免费资源档案（含网络测速、DNS、建站、设计素材与开放学习），明确区分免费类型与使用许可限制。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-06 通用免费资源知识库 V1.0"
schemaType: "CollectionPage"
wide: true
---

# 免费资源与网络检测工具库（48 项）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">许可提醒</div>
  <p>“免费使用”不等于“可商用”“免水印”或“永久免费”。涉及测速与网络诊断时，参考本表中的 Cloudflare Speed Test、FAST.com、Google Public DNS 与 RIPEstat。</p>
</div>

| 编号 | 名称 | 分类 | 免费类型 | 官方入口 | 使用限制 |
| --- | --- | --- | --- | --- | --- |
${freeRes.map((r) => `| \`${r.code}\` | **${clean(r.name)}** | ${clean(r.category)} | ${clean(r.freeType)} | ${r.officialUrl ? `[官方入口](${r.officialUrl})` : '待核实'} | ${clean(r.limits)} |`).join('\n')}
`
)

ensureWrite(
  'docs/knowledge/short-drama/index.md',
  `---
title: "AI 短剧与漫剧制作专题档案（40款工具与去重映射）"
seoTitle: "AI 短剧与 AI 漫剧工具档案、工作流与流量预算参考"
description: "完整入库 40 款 AI 短剧/漫剧制作工具（6大分类），提供跨库实体去重说明、九步制作流程、版权治理及大文件传输流量预算视角。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-07 AI短剧与AI漫剧知识库 V1.0"
schemaType: "CollectionPage"
wide: true
---

# AI 短剧与 AI 漫剧制作专题（40 款工具档案）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">与本站定位的关系</div>
  <p>本专题作为扩展知识底座入库，重点服务需要大文件上传下载、云端视频生成与流量预算评估的创作用户。与主 AI 库重合的 ${entityMap.aiToShortDramaOverlaps.length} 个产品（如 ChatGPT、Claude、Gemini、Runway 等）已通过实体映射去重，<strong>产品、模型、工作室、API 与软件版本严格分开建模</strong>（如即梦≠Seedance、Flow≠Veo）。</p>
</div>

## 九步制作工作流与版权底线

1. 选题策划 → 2. 原创剧本 → 3. 角色设定与一致性锚点 → 4. 分镜图像 → 5. 视频片段生成 → 6. 配音/音效/配乐 → 7. 剪辑字幕与画质交付 → 8. AI 内容标识与版权复核 → 9. 大文件传输与备份归档（注意上传下载双向消耗代理流量）。

## 全部 40 款工具档案（6 大分类）

| 编号 | 工具名称 | 分类 | 产品类型 | 资料状态 | 官方/候选入口 |
| --- | --- | --- | --- | --- | --- |
${shortDrama.map((t) => `| \`${t.code}\` | **${clean(t.name)}** | ${clean(t.category)} | ${clean(t.productType)} | ${clean(t.sourceStatus)} | ${t.officialUrl ? `[入口线索](${t.officialUrl})` : '待核实'} |`).join('\n')}
`
)

console.log('Generated index & database catalog pages cleanly.')
