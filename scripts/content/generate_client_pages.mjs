import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GEN = path.join(ROOT, 'src/data/generated')
const OUT = path.join(ROOT, 'docs/clients')

const clients = JSON.parse(fs.readFileSync(path.join(GEN, 'clients.json'), 'utf8'))

function escapeYaml(s) {
  return String(s || '').replace(/"/g, '\\"').replace(/\r?\n/g, ' ').trim()
}

function sanitize(s) {
  return String(s || '').replace(/\*\*/g, '').trim()
}

let count = 0
for (const c of clients) {
  const dir = path.join(OUT, c.clientId)
  fs.mkdirSync(dir, { recursive: true })

  const faqs = (c.qas || []).map((q) => ({
    q: sanitize(q.question),
    a: sanitize(q.answer).replace(/(?<!\]\()(?<!["'])(https?:\/\/[^\s)），。；;>]+)/g, (m) => `\`${m}\``),
  }))

  const faqYaml = faqs.length
    ? 'faq:\n' +
      faqs
        .map((f) => `  - q: "${escapeYaml(f.q)}"\n    a: "${escapeYaml(f.a)}"`)
        .join('\n')
    : ''

  const faqMd = faqs.length
    ? '## 常见问题与直接答案\n\n' + faqs.map((f) => `### ${f.q}\n\n${f.a}\n`).join('\n')
    : ''

  const platLinks = (c.platformSlugs || [])
    .map((p) => {
      const label = {
        windows: 'Windows',
        android: 'Android',
        ios: 'iOS / iPadOS',
        macos: 'macOS',
        linux: 'Linux',
        router: '路由器 / OpenWrt',
      }[p] || p
      return `[${label} 客户端索引](/clients/${p}/)`
    })
    .join(' · ')

  const md = `---
title: "${escapeYaml(c.name)}客户端档案与订阅兼容说明"
seoTitle: "${escapeYaml(c.name)}使用指南：平台支持、订阅管理与常见问题"
description: "${escapeYaml(sanitize(c.answerFirst))}"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "${c.sourceFile} (L${c.sourceLines})"
schemaType: "TechArticle"
${faqYaml}
---

# ${c.name}：订阅管理、平台支持与兼容性档案

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">直接结论</div>
  <p>${sanitize(c.answerFirst)}</p>
</div>

## 基础信息与官方入口

| 属性 | 资料记录 |
| --- | --- |
| 实体 ID | \`${c.clientId}\` |
| 平台范围 | ${sanitize(c.platformsRaw)} |
| 独立研究方向 | ${sanitize(c.researchFocus)} |
| 核心特征 | ${sanitize(c.features)} |
| 官方项目入口 | ${c.officialUrl ? `[访问官方项目页](${c.officialUrl})` : '待核实'} |
| 资料检查说明 | ${sanitize(c.checkNote)} |

> 重要区分：第三方通用客户端是本地配置与连接管理软件，与机场服务本身互相独立。安装客户端不代表已获得网络服务，购买机场也不必然包含收费客户端授权。

## 订阅导入与维护建议

1. 导入订阅前先核对机场服务商是否明确提供该客户端或内核兼容的订阅格式。
2. 每次手动更新订阅或更换核心版本前，建议先在本地备份现有配置文件与自定义分流规则。
3. 切勿将包含令牌的订阅链接粘贴到来源不明的“在线订阅转换”网站或公开群聊。
4. 遇到单应用无法连接时，优先区分系统代理、TUN 模式和规则分流日志，不要直接重装软件。

所属平台专题：${platLinks || '[客户端总索引](/clients/)'}

${faqMd}

## 相关工具与文档

<div class="jcp-next-links">
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>工具</small>客户端兼容性筛选器</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>手册</small>订阅地址与更新机制</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排查</small>客户端与系统代理异常</a>
  <a href="/clients/" class="jcp-next-card"><small>返回</small>全部 28 份客户端档案</a>
</div>
`

  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8')
  count += 1
}

console.log(`Generated ${count} client profile pages.`)
