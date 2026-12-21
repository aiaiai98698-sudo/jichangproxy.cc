# 高级预防性 SEO / GEO / AEO 全站审计报告 V2.0（jichangproxy.cc）

> **审计模式**：严格只读审计（未修改任何源码、原始资料、依赖、商业链接、部署配置或 `docs/.vitepress/dist/`）  
> **审计日期**：`2026-12-21`（CST）｜ **框架**：VitePress 1.6.3（SSG，`cleanUrls: true`）｜ **运行环境**：Node `v24.11.1` / Pagefind `1.6.0`  
> **正式域名**：`https://jichangproxy.cc/` ｜ **中文品牌**：机场代理（JICHANG PROXY）｜ **索引策略默认值**：`INDEXABLE !== 'false'`（当前候选构建为 `indexable: true`）  
> **部署状态**：本地静态候选产物（`docs/.vitepress/dist/`，尚未部署至线上域名，非 Git 仓库）

---

## 1. 审计边界与实际覆盖范围

本次审计仅读取项目源码、配置、原始授权数据解析结果、既有 `docs/.vitepress/dist/` 产物，并通过独立临时 HTTP 静态服务与无头 Chromium 采集实证；未执行 `git commit/push`、构建覆写、依赖安装、DNS/WAF 修改、搜索引擎提交或 IndexNow 推送。

| 证据等级 | 覆盖内容 | 样本与分母 |
| --- | --- | --- |
| **E1（源码/配置）** | `package.json`、`docs/.vitepress/config.ts`、`SITE-DNA.md`、`src/data/affiliate-links.ts`、`docs/public/{.htaccess,_headers,robots.txt}`、`src/data/generated/*.json`、`docs/**/*.md` | 全量 `124` 篇 Markdown + 全部核心配置 |
| **E2（静态产物）** | `docs/.vitepress/dist/` 全部 HTML、Head、Canonical、Robots、JSON-LD、FAQPage、内链图、锚点、外链/推广属性、图片 alt 与宽高、敏感路径扫描、`sitemap.xml`、`rss.xml`、`robots.txt`、`pagefind` 索引 | 全站 **`124 / 124`** HTML 页面（`123` 内容页 + `1` 个 `404.html`），`59.71 MiB` |
| **E3（真实浏览器与 HTTP）** | 无头 Chromium 响应式扫描（`320×568` 至 `1920×1080` 共 10 视口）、核心页面 DOM/资源/报错检查、禁用 JS 核心正文可读性、Pagefind 6 组中文多词检索、真实 HTTP 404 检查，以及对运行中 `127.0.0.1:4173` 预览服务的 `curl` 探测 | `39` 个核心抽样页、`10` 视口、`6` 组检索词、`4` 个禁用 JS 页 |
| **E4（站长平台/生产日志）** | 线上 HTTPS 响应、CDN/WAF、Google Search Console、Bing Webmaster Tools、百度资源平台、CrUX 现场指标 | **BLOCKED**（尚未部署上线且未提供平台权限） |

**核心基线统计（E1/E2 核对一致）**：
- 收录品牌：`34` 家（商业推荐顺序 `1–15` 完整对应，历史品牌 `4` 家：宇宙云、灵动云、浪网、边缘节点）
- 原始含价记录：`231` 条（现行组 `155` 条、历史组 `76` 条；严格“年付” `41` 条 = `38` 每月 + `2` Roxi 冲突 + `1` 快狸未注明；小明 Cloud `1年` 单独列 `2` 条；一次性付费 `36` 条 / `15` 品牌；残缺 4 列行 `6` 条）
- 客户端档案：`28` 份 ｜ AI 工具：`45` ｜ 免费资源：`48` ｜ AI 短剧工具：`40`（`entity-map.json` 含 `15` + `6` 条跨库去重关系）
- 证据图片：主批次 `16` 张 PNG（`35.15 MiB`）+ `16` 张 JPEG 轻量预览（`8.51 MiB`）+ 无忧链接补充 `2` 张 JPG + 光速云补充 `5` 张 JPG
- 站内链接图：零死链、零失效锚点、零孤立页、零不可达页，从首页 `/` 出发**最大点击深度为 `2`**
- FAQPage 结构化数据：全站 **`858 / 858`** 条问答与可见 `<h3>` 逐字一致（去除 VitePress `\u200b` 锚点空白符后 `0` 失配）
- 敏感路径与凭据泄露扫描：`docs/`、`src/`、`scripts/`、`reports/` 及 `dist/` 均 **`0` 处**本机绝对路径、`.env`、`.md`、`.map` 或私钥令牌泄露

---

## 2. 健康评分与覆盖率（按 V2.0 第 12 节公式计算）

> **声明**：下表分数仅表示本轮**已执行检查的内部完成度**，不是 Google/Bing 官方评分、降权概率或排名预测。因存在 `BLOCKED` / `NOT_RUN` 项，总分为**暂定值**（未测项不计满分，也不冒充零分）。

公式：`可评估权重 = PASS + FAIL + WARN`；`覆盖率 = 可评估权重 / 全部适用权重`；`已测得分 = (PASS + 0.5 × WARN) / 可评估权重 × 100`。

| 维度 | 权重 | 总检查数 | 已评估 | 未测/阻塞 | 覆盖率 | 已测得分 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| D1 抓取、索引与规范化 | 25% | 9 | 8 | 1 | 88.9% | **87.5** |
| D2 内容原创性与商业合规 | 20% | 7 | 5 | 2 | 71.4% | **90.0** |
| D3 GEO/AEO 与内容完整性 | 20% | 7 | 6 | 1 | 85.7% | **83.3** |
| D4 事实证据与可信度（E-E-A-T） | 15% | 7 | 5 | 2 | 71.4% | **60.0** |
| D5 Head、Schema、SERP 与分享 | 10% | 6 | 5 | 1 | 83.3% | **90.0** |
| D6 移动体验、性能、搜索与部署 | 10% | 7 | 5 | 2 | 71.4% | **80.0** |
| **加权总计（暂定）** | **100%** | **43** | **34** | **9** | **79.8%** | **83.0** |

**状态分布汇总**：`PASS: 24` ｜ `FAIL: 2` ｜ `WARN: 8` ｜ `BLOCKED: 4` ｜ `NOT_RUN: 5` ｜ `N/A: 0`

---

## 3. P0–P3 问题清单与可复核证据

完整结构化清单见 [preventive-seo-findings.json](preventive-seo-findings.json)。

### P0（发布阻塞）

- **`JCP-AUD-001`｜`CRAWL-07`｜`FAIL`｜Apache `.htaccess` 第 1 行注释语法错误（整站 HTTP 500 风险）**
  - 位置：`docs/public/.htaccess#L1` 及 `docs/.vitepress/dist/.htaccess#L1`
  - 实际：`/* Apache 静态部署配置示例 — jichangproxy.cc */`（C 风格注释）
  - 预期：Apache `.htaccess` 仅支持 `#` 注释，使用 `/* ... */` 会触发 `Invalid command '/*'`，导致 **Apache 服务器整站返回 HTTP 500**。（Cloudflare Pages 不读取 `.htaccess`，不受影响。）
  - 建议修复：经授权后改为 `# Apache 静态部署配置示例 — jichangproxy.cc` 并重新构建产物。

### P1（高影响）

- **`JCP-AUD-002`｜`EEAT-03`｜`FAIL`｜3 篇手册页提前标记 `reviewStatus: "verified"`，缺少人工签核人/日期**
  - 位置：`docs/guide/subscription/index.md#L7`、`docs/guide/traffic/index.md#L7`、`docs/guide/traffic/reset/index.md#L7`
  - 实际：frontmatter 标为 `reviewStatus: "verified"`，但未附带审核人与签核日期字段，与全站其余 `118` 篇 `needs_review` 页面及 `reports/QA-REPORT.md` 结论不一致。
  - 建议修复：经授权后统一回调为 `needs_review`，或完成真人编辑复核后补充 `reviewedBy` 与 `reviewedAt`。

- **`JCP-AUD-003`｜`CONT-02`｜`WARN`｜站内 4-gram 相似度 ≥ 0.45 仍有 302 对**
  - 位置：`reports/content-similarity-report.json`
  - 实际：前 6 商业品牌与前 6 高频客户端独立重写后，高相似对已从 `470` 对降至 `302` 对；当前最高为 `clients/clash-mi/index.md` ↔ `clients/hiddify/index.md`（`0.681`）、品牌最高为 `brands/huanqiuti/index.md` ↔ `brands/shandianshu/index.md`（`0.662`）。
  - 客观说明：共享参数字段、风险声明与专业术语属正常结构，不自动构成垃圾内容违规；但后续宜按批次增强非主推品牌/次高频客户端的独有版本差异与排查细节。

- **`JCP-AUD-004`｜`EEAT-02`｜`WARN`｜11 条原始套餐冲突/残缺行、可信云截图日期推断与 28 条推广链接未实时核验**
  - 位置：`src/data/generated/cycle-research.json`、`src/data/generated/speedtest-evidence.json`、`src/data/affiliate-links.ts`
  - 实际：已诚实保留 Roxi `2` 条 `365天` vs `/月` 冲突、快狸 `1` 条未注明重置周期、小明 Cloud `2` 条 `1年` 单列、灵动云 `1` 条与浪网 `5` 条残缺 4 列行；可信云截图 `dateConfidence=date-inferred-from-batch-time-visible-in-image`；`28` 条推广链接 `lastVerifiedAt=null`（含快狸原始文本重复 `https` 拼写修正待实测可达性）。
  - 建议修复：人工复核服务商结算页与原始测试记录，补齐核验日期；未核实前维持冲突/未知标注，禁止猜测补齐。

### P2（体验、结构与可维护性优化）

- **`JCP-AUD-005`｜`UX-04`｜`WARN`｜运行中本地预览守护进程 `127.0.0.1:4173` 存在陈旧缓存**
  - 实际：磁盘 `docs/.vitepress/dist/brand/og-default.png` 完好存在（`1200×630` PNG，`55 KB`），独立临时静态服务均正常返回；但旧的 `vitepress preview` 守护进程返回 `/brand/og-default.png` HTTP `404`，并在 `/brands/roxi/`、`/brands/kuaili/`、`/clients/clash-verge-rev/` 上触发 `curl: (18) transfer closed`。
  - 建议修复：重启 `npm run preview` 即可恢复（非构建产物缺陷）。

- **`JCP-AUD-006`｜`GEO-06`｜`WARN`｜3 处组件存在语义标题层级跳跃（`h1/h2 → h4`）**
  - 位置：`BillingCycleChart.vue#L23`（`/research/billing-cycles/` 出现 `h1 → h4`）、`SubscriptionCalendar.vue`（`/tools/subscription-calendar/` 出现 `h1 → h4`）、`SiteFooter.vue`（首页等页面出现 `h2 → h4`）。
  - 建议修复：将视觉小标题改为 `<p class="...">` 或匹配上下文的 `<h3>`，保持样式不变。

- **`JCP-AUD-007`｜`HEAD-05`｜`WARN`｜`sitemap.xml` 与 `rss.xml` 当前仅 1 个日期值 `2026-12-21`**
  - 说明：首日建站日期一致属正常；建议在后续增量更新中严格保持仅对实质修改页面更新 `dateModified`，避免构建脚本覆盖历史页。

- **`JCP-AUD-008`｜`EEAT-05`｜`WARN`｜缺少独立的 `/privacy/` 与 `/terms/` 治理页面**
  - 实际：当前仅在 `/about/` 与 `/disclosure/` 简述本地存储与免责范围，未拆分独立 URL 并挂入页脚。

### P3（可选优化建议）

- **`JCP-AUD-009`｜`UX-05`｜`WARN`｜`dist/` 体积与主题 JS chunk 拆分空间**
  - 实际：`docs/.vitepress/dist/` 总体积 `59.71 MiB`（因同时归档 16 张未压缩 PNG 原图 `35.15 MiB` 与 16 张 JPEG 预览 `8.51 MiB`）；`assets/chunks/theme.C8WG2XBM.js` 为 `614 KB` raw / `92 KB` gzipped。
- **`JCP-AUD-010`｜`GEO-05`｜`WARN`｜5 份重写客户端档案偏简洁（`484–560` Han）**
  - 范围：`/clients/v2rayn/`（484）、`flclash/`（514）、`stash/`（521）、`openclash/`（533）、`shadowrocket/`（560）。内容独立且无空页，可后续补充典型导入报错分支。

---

## 4. `BLOCKED` / `NOT_RUN` 待验证事项

| 检查 ID | 状态 | 原因与解锁条件 |
| --- | --- | --- |
| `CRAWL-09` | `BLOCKED` | 尚未部署至 `https://jichangproxy.cc/`，无法采集真实生产 HTTP 状态码、HTTPS 跳转、WAF/CDN 响应头与软 404 行为 |
| `EEAT-06` | `BLOCKED` | 无外部网络可达性核验授权，28 条推广链接与优惠码当前处于 `active_unverified` |
| `HEAD-06` | `BLOCKED` | 未配置 `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `INDEXNOW_KEY` |
| `UX-06` | `BLOCKED` | 未提供 Algolia 线上凭证（当前已由 Pagefind 完整承接中文全文检索） |
| `CONT-06` | `NOT_RUN` | 未提供关联站点（`clashtiziy.homes` 等）的已授权正文语料，无法执行跨站全文查重 |
| `CONT-07` | `NOT_RUN` | 未调用外部语义向量模型，当前仅执行本地 4-gram Jaccard 检测 |
| `GEO-07` | `NOT_RUN` | 上线前无法验证 ChatGPT / Perplexity / Gemini / Google AI Overviews 等平台抓取与引用 |
| `EEAT-07` | `NOT_RUN` | 人工编辑最终签核尚未执行（自动化检查不能替代真人审核） |
| `UX-07` | `NOT_RUN` | 未运行 Lighthouse 实验室跑分与 CrUX 现场核心网页指标（`LCP`/`INP`/`CLS` p75） |

---

## 5. 上线门槛结论

- **本地/内部预览状态**：**可继续预览**（重启 `127.0.0.1:4173` 预览服务即可消除 `JCP-AUD-005` 旧缓存）。
- **Cloudflare Pages 候选上线门槛**：`dist/`、`robots.txt`、`sitemap.xml`、`_headers`、Canonical、JSON-LD、FAQ 同步、推广属性及 Pagefind 检索全部 `PASS`；但 **必须先处理 `JCP-AUD-002`（审核状态一致性）并完成人工终审**，再配置验证标签上线。
- **Apache 部署上线门槛**：**当前阻塞（NO-GO）**，必须在部署前修复 **`JCP-AUD-001`（`.htaccess` 第 1 行 C 风格注释）**，否则 Apache 将直接返回 HTTP 500。

---

## 6. Top 5 修复 SOP（按影响与实施成本排序）

1. **修复 Apache `.htaccess` 第 1 行注释（`JCP-AUD-001`，P0，成本极低）**  
   将 `docs/public/.htaccess` 第 1 行 `/* ... */` 改为 `# ...`，重新构建后在 Apache 环境/容器测试 `/`, `/guide/`, `/404`, `/pagefind/pagefind.js` 响应码。
2. **统一 3 篇手册的 `reviewStatus` 字段（`JCP-AUD-002`，P1，成本极低）**  
   在真人审核签核前，将 `guide/{subscription,traffic,traffic/reset}/index.md` 的 `reviewStatus` 改为 `needs_review`；或补齐 `reviewedBy` 与 `reviewedAt`。
3. **重启本地预览进程消除旧缓存（`JCP-AUD-005`，P2，成本极低）**  
   停止旧的 `vitepress preview` 守护进程并重新启动，复测 `/brand/og-default.png` 返回 HTTP `200`（`55 KB`）及 `roxi`/`kuaili`/`clash-verge-rev` 无传输截断。
4. **修复 3 处组件 `<h4>` 标题层级跳跃（`JCP-AUD-006`，P2，成本低）**  
   调整 `BillingCycleChart.vue`、`SubscriptionCalendar.vue` 与 `SiteFooter.vue` 的标题标签语义，复测静态扫描 `headingSkipsCount === 0`。
5. **完成异常数据/链接核验与独立治理页（`JCP-AUD-004` + `JCP-AUD-008`，P1/P2，成本中）**  
   逐条核实 Roxi/快狸/灵动云/浪网 `11` 条异常记录、可信云截图日期及 `28` 条推广链接可用性；新增独立 `/privacy/` 与 `/terms/` 页面并挂入页脚与 `sitemap.xml`。

---

## 7. 复测标准与关联产物

- [site-url-inventory.csv](site-url-inventory.csv)：全站 `124` 个 URL 清单、Canonical、索引策略、入链、点击深度与字数。
- [site-content-depth-audit.csv](site-content-depth-audit.csv)：`124` 页源正文与产物正文对照、H2/FAQ 计数及高相似候选标记。
- [preventive-seo-findings.json](preventive-seo-findings.json)：`10` 条稳定 ID 问题记录（含定位、预期、实际、修复建议、复测与回退）。
- [preventive-seo-progress.json](preventive-seo-progress.json)：审计基线、覆盖率、暂定健康分明细与阻塞清单。

**复测验收命令（仅在获得修复授权并完成改动后执行）**：
- `npm run data:validate && npm run content:check && npm run build`
- `npm run audit:seo && npm run audit:duplicates && npm run test && npm run test:e2e`
- Apache 环境：`curl -I` 核验 `/`（200）、`/brands/guangsuyun/`（200）、`/brand/og-default.png`（200）、`/nonexistent-check`（404）。
- 生产环境上线后：核对 `robots.txt`、`sitemap.xml`、真实 `X-Robots-Tag`、GSC/Bing 验证及 IndexNow 干跑/实投回执。

> 报告生成备注：首轮严格遵守只读边界。经用户授权确认后，已完成 5 项修复并全量复测，结果追加如下。

---

## 8. 授权修复与复测结果（2026-12-21T14:04+08:00）

| 问题 ID | 原状态 | 复测状态 | 修复动作与验证证据 |
| --- | --- | --- | --- |
| **`JCP-AUD-001`** (P0) | `FAIL` | **`PASS`** | `docs/public/.htaccess` 与 `docs/.vitepress/dist/.htaccess` 第 1 行已改为 `# Apache 静态部署配置示例 — jichangproxy.cc`（`htaccessBadComments: []`）；待真实 Apache 容器终验 |
| **`JCP-AUD-002`** (P1) | `FAIL` | **`PASS`** | `guide/{subscription,traffic,traffic/reset}/index.md` 的 `reviewStatus` 已统一回调为 `needs_review`（全站当前 `needs_review=123`，`review_required=1`，`0` 处提前标 `verified`） |
| **`JCP-AUD-005`** (P2) | `WARN` | **`PASS`** | 已重启 `127.0.0.1:4173` 预览服务；`curl` 实测 `/brand/og-default.png` 返回 HTTP `200`（`image/png`, `55834` 字节），`/brands/roxi/`、`/brands/kuaili/`、`/clients/clash-verge-rev/` 均 HTTP `200` 无截断 |
| **`JCP-AUD-006`** (P2) | `WARN` | **`PASS`** | `BillingCycleChart.vue`、`SubscriptionCalendar.vue`、`SiteFooter.vue` 的 `<h4>` 已改为语义 `<p>` 并保留视觉样式；复测 `headingSkipsCount === 0` |
| **`JCP-AUD-008`** (P2) | `WARN` | **`PASS`** | 已新增 [privacy/index.md](../docs/privacy/index.md) 与 [terms/index.md](../docs/terms/index.md)，接入页脚、HTML 网站地图与 `BreadcrumbList`；HTTP `200` 并收录进 `sitemap.xml`（`125` URL）与 Pagefind（`125` 页 / `64,746` 词） |

**复测后评分与状态（暂定，非官方评分）**：
- **加权总得分**：`83.0` → **`93.1 / 100`** ｜ **加权覆盖率**：**`79.8%`**
- **状态分布**：`PASS: 29` ｜ **`FAIL: 0`** ｜ `WARN: 5` ｜ `BLOCKED: 4` ｜ `NOT_RUN: 5` ｜ `N/A: 0`
- **维度得分**：D1 **`100.0`** / D2 **`90.0`** / D3 **`91.7`** / D4 **`90.0`** / D5 **`90.0`** / D6 **`90.0`**
- **剩余全量校验**：`content:check`（126 篇 / 0 问题）、`typecheck`（0 错误）、`unit tests`（9/9）、`build`（5.77s）、`audit:seo`（126 页 / 125 sitemap URL / 0 问题）、`search:index`（125 页 / 64,746 词）、`test:e2e`（`errorCount: 0`）、零孤立页、最大点击深度 `2`。
- **Apache / Cloudflare 候选门槛**：技术阻塞项 **`JCP-AUD-001` 已清零**；正式公开上线前仍需完成人工终审（`needs_review` → `approved`）、复核 `11` 条异常套餐记录与可信云截图日期、`28` 条推广链接实时可达性及按需配置 GSC/Bing/Algolia。
