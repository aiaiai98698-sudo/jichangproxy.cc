<p align="center">
  <img src="docs/public/brand/logo.svg" alt="机场代理 JICHANG PROXY" width="300" height="68" />
</p>

<h1 align="center">机场代理 · jichangproxy.cc</h1>

<p align="center">
  <strong>从第一次使用，到每一次续订。</strong><br />
  独立中文机场代理使用手册 · 订阅管理中心 · 套餐规则数据库 · 本地交互工具箱
</p>

<p align="center">
  <a href="https://jichangproxy.cc/"><img alt="Site" src="https://img.shields.io/badge/Domain-jichangproxy.cc-125742?style=flat-square" /></a>
  <img alt="VitePress" src="https://img.shields.io/badge/VitePress-1.6-064B38?style=flat-square" />
  <img alt="Vue" src="https://img.shields.io/badge/Vue-3.5-125742?style=flat-square" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-56645D?style=flat-square" />
  <img alt="Pagefind" src="https://img.shields.io/badge/Pagefind-1.6%20zh--CN-F47A24?style=flat-square" />
  <img alt="Node" src="https://img.shields.io/badge/Node-%3E%3D20%20(.node--version%2022)-56645D?style=flat-square" />
  <img alt="Indexable" src="https://img.shields.io/badge/Indexing-indexable%3A%20true%20(default)-125742?style=flat-square" />
</p>

---

## 项目定位

**机场代理（`jichangproxy.cc` / JICHANG PROXY）** 是一本面向中文用户的**可交互机场代理使用手册与订阅管理中心**，围绕「认识 → 选型 → 首次使用 → 订阅更新 → 流量核算 → 异常排查 → 续费决策 → 重新选择」全生命周期构建。

- **独立第三方定位**：不冒充光速云、任何服务商或客户端开发者官方。
- **商业与客观严格分离**：光速云为指定第一商业主推品牌（推广链接完整保留并显式标注 `rel="nofollow sponsored noopener"` 与佣金披露）；关闭 `AFFILIATE_ENABLED=false` 后，全部手册、研究与工具依然完整可用。
- **诚实证据体系**：区分品牌资料、用户提供资料、历史快照、原始截图与未知字段；不静默补齐残缺行，不虚构评分、排名或实测结果。

---

## 站内规模与验证状态

| 维度 | 当前规模 | 说明 |
| --- | ---: | --- |
| 静态生成页面 | **126 页** | `125` 个可索引规范 URL + 独立 `404.html`（`noindex,nofollow`） |
| `sitemap.xml` | **125 URL** | 自动排除 `404.html` 与 `noindex` 页面，读取各页真实 `dateModified` |
| Pagefind 中文索引 | **125 页 / 64,746 词** | 支持中文分词、快捷键与高频快捷检索词（Algolia 为可选云端增强） |
| `FAQPage` 结构化数据 | **858 / 858** | JSON-LD 与正文可见 `<h3>` 逐字同步（`0` 失配） |
| 机场品牌档案 | **34 家** | 15 家指定商业推荐 + 15 家其他收录 + 4 家历史归档 |
| 原始含价套餐记录 | **231 条** | 严格「年付」41 条（38 每月 / 2 Roxi 冲突 / 1 快狸未知）、`1年` 单列 2 条、一次性 36 条、残缺 4 列行 6 条 |
| 客户端归并档案 | **28 份** | 覆盖 Windows / Android / iOS / macOS / Linux / 路由器（OpenWrt） |
| 跨库实体知识库 | **45 / 48 / 40** | AI 工具 / 免费资源 / AI 短剧工具（含跨库去重映射） |
| 浏览器本地工具 | **8 款** | 订阅日历（ICS 导出）、流量账本、6 步故障诊断、周期模拟器、套餐比较器、客户端匹配、预算匹配、脱敏反馈清单 |
| 节点测速证据归档 | **16 张原图 + 16 张轻量预览** | 原图 `35.15 MiB` 只读归档保哈希，页面默认加载 `8.51 MiB` JPEG 预览 |
| 站内链接与响应式 | **0 孤立页 / 0 溢出** | 首页最大点击深度 `2`；`320–1920px` 10 视口零横向溢出 |
| 工程与质量验收 | **`FAIL: 0`** | `tsc` 0 错、单测 `9/9`、SEO `issues=0`、E2E `errorCount=0`、V2.0 预防性审计暂定 `93.1 / 100` |

> **说明**：`93.1 / 100` 仅代表已执行检查的内部完成度（覆盖率 `79.8%`），非 Google/Bing 官方评分；正式上线前仍需人工完成 `needs_review` 终审签核及线上 HTTPS / 站长平台验证。

---

## 目录架构

```text
jichangproxy.cc/
├── .node-version                  # Cloudflare Pages 自动锁定 Node 22
├── .env.example                   # 索引、推广、Algolia、站长验证与 IndexNow 环境变量模板
├── SITE-DNA.md                    # 品牌定位、视觉系统与跨站意图边界
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts              # 统一 Head / Canonical / robots / BreadcrumbList / FAQPage JSON-LD
│   │   └── theme/                 # 森林绿 (#125742) + 书签橙 (#F47A24) 原创手册主题与 8 款 Vue 工具
│   ├── guide/                     # 使用手册（基础、首次使用、订阅、流量、重置、续费、多设备）
│   ├── troubleshooting/           # 故障排查中心（更新失败、没到期不能用、连接、客户端、DNS）
│   ├── brands/                    # 34 家品牌档案（含光速云深度研究 /brands/guangsuyun/）
│   ├── plans/ compare/ recommendations/
│   ├── clients/                   # 28 份客户端档案与 6 大平台索引
│   ├── tools/                     # 8 款纯本地交互工具
│   ├── research/                  # 周期交叉研究、一次性流量包、测速归档、可用性资料
│   ├── knowledge/ scenarios/ risk/
│   ├── methodology/ evidence/ about/ disclosure/ privacy/ terms/ changelog/ sitemap/
│   └── public/
│       ├── _headers               # Cloudflare Pages 安全与缓存响应头（无 X-Robots-Tag: noindex）
│       ├── .htaccess              # Apache 静态路由、WASM MIME 与真实 404（已修复 # 注释）
│       ├── robots.txt             # Allow: / + Sitemap: https://jichangproxy.cc/sitemap.xml
│       ├── brand/                 # 原创 Logo SVG、favicon 与 1200×630 PNG 分享图
│       └── evidence/              # 只读测速截图与轻量 JPEG 预览
├── src/
│   ├── data/                      # affiliate-links.ts 与 generated/*.json 统一数据底座
│   ├── schemas/                   # TypeScript 数据类型定义
│   └── calculations/              # 纯函数核心计算（订阅日历、流量倍率、套餐折算、诊断树）
├── scripts/                       # ingest / validate / research / content / search / seo / audit / maintain
├── tests/                         # 单元测试（9/9）与 Playwright E2E 验证脚本
└── reports/                       # V2.0/V6.0 审计、URL 清单、内容深度与上线前检查报告（不入 dist）
```

---

## 本地开发与校验命令

```bash
# 安装依赖（Node >= 20，推荐 22）
npm install

# 数据与研究管线
npm run data:validate          # 校验 34 品牌 / 231 套餐 / 28 客户端与光速云链接完整性
npm run research:cycles        # 重算付款周期与流量周期交叉矩阵
npm run content:check          # 扫描全站 Markdown 规范与本机路径泄露

# 质量检查与测试
npm run typecheck              # TypeScript 类型检查
npm run test                   # 9 项核心算术、边界日期与诊断树单元测试
npm run audit:seo              # 检查 robots、canonical、标题唯一、FAQ 同步与未解析 **
npm run audit:duplicates       # 站内 4-gram Jaccard 相似度审计（跨站语料缺失标 NOT_RUN）
npm run test:e2e               # Playwright 无头浏览器多视口与核心流程验证

# 构建与预览
npm run dev                    # 开发模式热更新
npm run build                  # 生产构建（默认 INDEXABLE=true）+ Sitemap/RSS + Pagefind 索引
npm run build:preview          # 临时锁定预览构建（INDEXABLE=false -> noindex & Disallow: /）
npm run build:release          # 正式发布构建 + QA-REPORT.md 生成
npm run preview                # 本地预览 docs/.vitepress/dist（默认端口 4173）
npm run indexnow               # IndexNow 干跑演练（默认 --dry-run，不外发）
```

---

## 生产部署（默认开启公网索引）

### 方式一：Cloudflare Pages（推荐 · 零配置）

仓库已内置 `.node-version`（`22`）、`package.json` 的 `engines.node >= 20` 及 `docs/public/_headers`：

1. 在 Cloudflare Pages 连接本 GitHub 仓库。
2. 构建设置：
   - **Framework preset**：`VitePress`（或 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`docs/.vitepress/dist`
3. 绑定正式域名 `jichangproxy.cc`（默认 `INDEXABLE=true`，无需额外环境变量；如需在预览分支屏蔽抓取，仅对该分支设置 `INDEXABLE=false`）。

### 方式二：Apache 静态托管

将构建产物 `docs/.vitepress/dist/`（**务必包含隐藏文件 `.htaccess`**）上传至站点根目录，确保开启 `mod_rewrite` 与 `mod_headers`：

- 已配置 `application/wasm` MIME 类型以支持 Pagefind 索引。
- 已配置 `ErrorDocument 404 /404.html`，真实返回 HTTP `404` 而非回退首页。
- 已配置规范尾斜杠 `301`、安全响应头与分类缓存策略（不含 `X-Robots-Tag: noindex`）。

### 可选环境变量（见 `.env.example`）

- 站长验证（留空不输出占位符）：`SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA`
- 云端搜索（留空自动回退内置 Pagefind）：`ALGOLIA_APP_ID` / `ALGOLIA_INDEX_NAME` / `ALGOLIA_SEARCH_API_KEY`
- IndexNow：`INDEXNOW_KEY`（默认仅 `--dry-run`）
- 商业链接开关：`AFFILIATE_ENABLED`（设为 `false` 可一键隐藏全部推广入口）

---

## 隐私与联系

- 全站 8 款工具均在浏览器本地运行，不采集订阅链接、节点密码、Token 或订单隐私。
- 站长 Telegram：[@XXFF555333](https://t.me/XXFF555333)
- 内容勘误或反馈请先脱敏处理，切勿提交未打码的订阅地址或账户凭证。
