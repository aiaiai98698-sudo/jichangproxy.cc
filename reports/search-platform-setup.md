# 搜索平台接入、验证与 IndexNow 人工操作清单（jichangproxy.cc）

> **重要原则**：以下全部外部操作**默认未执行**，必须先完成正式部署并验证线上 HTTP 状态（首页 200、`robots.txt` 200、`sitemap.xml` 为有效 XML、不存在路径返回真实 404）后再逐项执行。本站**不编造任何验证码或 API 令牌**。

## 1. 环境变量与验证接口（零占位符，留空不输出）

在 `.env` 或托管平台环境变量中配置真实值（参考 `.env.example`）：

| 变量名 | 用途 | 当前状态 |
| --- | --- | --- |
| `INDEXABLE` | 默认 `true` 开启正式索引；临时锁定的预览环境设 `false` | `true`（仓库默认） |
| `SITE_VERIFY_GOOGLE` | 输出 `<meta name="google-site-verification">` | **未配置**（留空不输出） |
| `SITE_VERIFY_BING` | 输出 `<meta name="msvalidate.01">` | **未配置**（留空不输出） |
| `SITE_VERIFY_BAIDU` | 输出 `<meta name="baidu-site-verification">` | **未配置**（留空不输出） |
| `SITE_VERIFY_SHENMA` | 输出 `<meta name="shenma-site-verification">`（仅在平台实际提供该字段时启用） | **未配置**（留空不输出） |
| `INDEXNOW_KEY` | IndexNow 所有权 key（公开协议文件需部署于根目录 `<key>.txt`） | **未配置**（默认 `--dry-run`） |
| `ALGOLIA_APP_ID` / `ALGOLIA_INDEX_NAME` / `ALGOLIA_SEARCH_API_KEY` | 可选线上搜索（只填只读 Search API Key） | **未配置**（Pagefind 自动兜底） |

## 2. 各平台真实提交步骤（待正式上线后人工执行）

### A. Google Search Console（GSC）
- 入口：`https://search.google.com/search-console`
- 添加 **网址前缀资源** `https://jichangproxy.cc/`（或 DNS TXT **域名资源** `jichangproxy.cc`）。
- 若使用 HTML 标签验证：将真实 token 填入 `SITE_VERIFY_GOOGLE` 后重新构建部署。
- 验证成功后，在 **Sitemaps** 菜单提交：`https://jichangproxy.cc/sitemap.xml`。
- 注意：**不要**用 IndexNow 期望通知 Google，也不要对普通教程页滥用 Indexing API。

### B. Bing Webmaster Tools & IndexNow
- 入口：`https://www.bing.com/webmasters`
- 可从 GSC 导入，或填入 `SITE_VERIFY_BING`（`msvalidate.01`）完成验证。
- 提交 Sitemap：`https://jichangproxy.cc/sitemap.xml`。
- IndexNow 本地演练命令（**默认不外发**）：
  ```bash
  npm run indexnow
  ```
  当前演练结果：识别 `125` 条 `https://jichangproxy.cc/` 规范 URL（`INDEXNOW_KEY not set`）。

### C. 百度搜索资源平台
- 入口：`https://ziyuan.baidu.com/`
- 验证方式：按当前平台提供的 HTML 标签填入 `SITE_VERIFY_BAIDU`（或上传真实校验文件到 `docs/public/`）。
- 提交入口：以当前账号实际开放的 Sitemap / 普通收录额度为准（未验证账号权限前不承诺可用功能）。

### D. 神马 / UC / 夸克
- 官方站长入口与验证字段请以平台当时实际公示为准（若支持 `shenma-site-verification` 再填入 `SITE_VERIFY_SHENMA`）；无确认官方入口时不得编造验证码或承诺收录。

## 3. 阶段区分纪律（严禁混为一谈）

`所有权验证` → `Sitemap 提交请求` → `平台接受` → `URL 发现` → `抓取` → `索引` → `排名` → `AI 引用`。  
HTTP 200 与 Sitemap 处理成功**不代表已收录**，每阶段必须依据平台真实回执（E4）登记。
