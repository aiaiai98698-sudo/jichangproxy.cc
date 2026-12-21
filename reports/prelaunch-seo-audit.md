# 上线前 SEO / GEO / AEO 基线与风险继承说明（V6.0）

> 继承来源：[Preventive_SEO_Audit_Report.md](Preventive_SEO_Audit_Report.md)（V2.0 审计）｜ 更新日期：`2026-12-21`

## 1. 基线快照（修复前 → 修复后）

| 指标 | 修复前（V2.0 首轮） | 修复后（V6.0 当前基线） |
| --- | --- | --- |
| 静态 HTML / Markdown 页数 | `124` / `124` | **`126` / `126`**（新增 `/privacy/`、`/terms/`） |
| `sitemap.xml` 收录 URL | `123` | **`125`**（新增 `noindex` 自动排除过滤） |
| `rss.xml` 条目排序 | 文件系统遍历顺序 | **按 `lastmod` 降序 + `loc` 升序确定性输出** |
| Apache `.htaccess` 语法 | **FAIL**（第 1 行 `/* ... */` 致 500） | **`PASS`**（已改为 `#` 注释） |
| `reviewStatus` 一致性 | **FAIL**（3 篇提前标 `verified`） | **`PASS`**（`123` 篇 `needs_review`、`1` 篇 `review_required`） |
| 语义标题层级跳跃 | `3` 处（`h1/h2 → h4`） | **`0` 处** |
| 孤立页 / 最大点击深度 | `0` / `2` | **`0` / `2`** |
| Pagefind 中文检索索引 | `123` 页 / `64,603` 词 | **`125` 页 / `64,746` 词** |
| V2.0 暂定健康分 / 覆盖率 | `83.0` / `79.8%` | **`93.1` / `79.8%`**（`FAIL: 0`） |

## 2. 仍保留的开放风险与非技术阻塞

- **`JCP-AUD-003`（WARN）**：站内 4-gram 相似度 `≥ 0.45` 共 `302` 对（非核心客户端与品牌档案模板字段共享），已列入 [content-repair-queue.json](content-repair-queue.json)。
- **`JCP-AUD-004`（WARN）**：`11` 条原始套餐冲突/残缺行、可信云截图日期推断与 `28` 条未实时核验推广链接。
- **`HUMAN-REVIEW-QUEUE`（上线前人工门槛）**：自动化脚本不替代真人审校。
- **外部平台与现场数据（`BLOCKED` / `NOT_RUN`）**：线上 HTTPS/CDN/WAF 响应、GSC/Bing/百度/神马验证、Algolia 凭证、跨站语料查重、Lighthouse/CrUX 真实指标。
